/**
 * Create (or promote) an admin account.
 *
 * There is no API endpoint for this on purpose — granting admin access
 * should never be reachable from the public internet. Run this directly
 * against the database instead, either locally against DATABASE_URL in
 * your .env, or against Render's "External Database URL" if targeting
 * a deployed instance.
 *
 * Usage:
 *   node scripts/createAdmin.js
 *
 * You'll be prompted for the account's details. If the email already
 * exists, you'll be offered the option to promote that account to admin
 * instead of creating a duplicate.
 */
require('dotenv').config();
const readline = require('readline');
const { pool } = require('../src/config/db');
const { hashPassword } = require('../src/utils/hashPassword');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function ask(question, { hidden = false } = {}) {
  return new Promise((resolve) => {
    if (!hidden) {
      rl.question(question, resolve);
      return;
    }
    // Basic masking for the password prompt.
    const stdin = process.stdin;
    process.stdout.write(question);
    let value = '';
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding('utf8');
    const onData = (char) => {
      if (char === '\n' || char === '\r' || char === '\u0004') {
        stdin.setRawMode(false);
        stdin.pause();
        stdin.removeListener('data', onData);
        process.stdout.write('\n');
        resolve(value);
        return;
      }
      if (char === '\u0003') process.exit(1); // Ctrl+C
      if (char === '\u007f') {
        value = value.slice(0, -1);
      } else {
        value += char;
      }
    };
    stdin.on('data', onData);
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function main() {
  console.log('--- Create admin account ---\n');

  let email = '';
  while (!isValidEmail(email)) {
    email = (await ask('Email: ')).trim().toLowerCase();
    if (!isValidEmail(email)) console.log('That doesn\'t look like a valid email, try again.');
  }

  const existing = await pool.query('SELECT id, role FROM users WHERE email = $1', [email]);

  if (existing.rows[0]) {
    if (existing.rows[0].role === 'admin') {
      console.log(`\n${email} is already an admin. Nothing to do.`);
      await pool.end();
      rl.close();
      return;
    }
    const confirm = (
      await ask(`\nA user with this email already exists. Promote to admin instead? (y/n): `)
    ).trim().toLowerCase();
    if (confirm !== 'y') {
      console.log('Cancelled.');
      await pool.end();
      rl.close();
      return;
    }
    await pool.query("UPDATE users SET role = 'admin', updated_at = NOW() WHERE id = $1", [
      existing.rows[0].id
    ]);
    console.log(`\n${email} has been promoted to admin.`);
    await pool.end();
    rl.close();
    return;
  }

  const firstName = (await ask('First name: ')).trim();
  const lastName = (await ask('Last name: ')).trim();
  const phone = (await ask('Phone (optional, press enter to skip): ')).trim() || null;

  let password = '';
  while (password.length < 8) {
    password = await ask('Password (min 8 characters, hidden): ', { hidden: true });
    if (password.length < 8) console.log('Too short, try again.');
  }

  const passwordHash = await hashPassword(password);

  const result = await pool.query(
    `INSERT INTO users (first_name, last_name, email, phone, password_hash, role)
     VALUES ($1, $2, $3, $4, $5, 'admin')
     RETURNING id, email`,
    [firstName, lastName, email, phone, passwordHash]
  );

  console.log(`\nAdmin account created: ${result.rows[0].email} (id: ${result.rows[0].id})`);
  await pool.end();
  rl.close();
}

main().catch(async (error) => {
  console.error('\nFailed to create admin account:', error.message);
  await pool.end();
  process.exit(1);
});
