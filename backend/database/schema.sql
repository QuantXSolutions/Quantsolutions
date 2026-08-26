-- =========================================================
-- QuantSolutions Database Schema
-- PostgreSQL 14+
-- =========================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =========================================================
-- Shared trigger function: keep updated_at current on UPDATE
-- =========================================================
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- =========================================================
-- USERS
-- =========================================================
CREATE TABLE IF NOT EXISTS users (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name     VARCHAR(100) NOT NULL,
  last_name      VARCHAR(100) NOT NULL,
  email          VARCHAR(255) UNIQUE NOT NULL,
  phone          VARCHAR(30)  NOT NULL,
  address        VARCHAR(255),
  password_hash  VARCHAR(255) NOT NULL,
  role           VARCHAR(20)  NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  is_active      BOOLEAN      NOT NULL DEFAULT true,
  created_at     TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users (email);

DROP TRIGGER IF EXISTS trg_users_updated_at ON users;
CREATE TRIGGER trg_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION set_updated_at();

-- =========================================================
-- INVESTMENTS (static plan catalog)
-- =========================================================
CREATE TABLE IF NOT EXISTS investments (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name             VARCHAR(150) NOT NULL,
  category         VARCHAR(100) NOT NULL,
  description      TEXT NOT NULL,
  minimum_amount   NUMERIC(14,2),
  performance_fee_percent NUMERIC(5,2) NOT NULL DEFAULT 0,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS user_investments (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id        UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  investment_id  UUID NOT NULL REFERENCES investments(id) ON DELETE CASCADE,
  status         VARCHAR(20) NOT NULL DEFAULT 'active',
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =========================================================
-- DEPOSITS
-- =========================================================
CREATE TABLE IF NOT EXISTS deposits (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  amount       NUMERIC(14,2) NOT NULL CHECK (amount > 0),
  method       VARCHAR(50) NOT NULL CHECK (method IN ('bank_transfer', 'wire_transfer', 'check')),
  status       VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  reference    VARCHAR(20) UNIQUE NOT NULL,
  notes        TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_deposits_user_id ON deposits (user_id);
CREATE INDEX IF NOT EXISTS idx_deposits_status ON deposits (status);
CREATE INDEX IF NOT EXISTS idx_deposits_created_at ON deposits (created_at DESC);

DROP TRIGGER IF EXISTS trg_deposits_updated_at ON deposits;
CREATE TRIGGER trg_deposits_updated_at
  BEFORE UPDATE ON deposits
  FOR EACH ROW
  EXECUTE FUNCTION set_updated_at();

-- =========================================================
-- WITHDRAWALS
-- =========================================================
CREATE TABLE IF NOT EXISTS withdrawals (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  amount          NUMERIC(14,2) NOT NULL CHECK (amount > 0),
  bank_name       VARCHAR(150) NOT NULL,
  account_name    VARCHAR(150) NOT NULL,
  account_number  VARCHAR(60) NOT NULL,
  status          VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  reference       VARCHAR(20) UNIQUE NOT NULL,
  notes           TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_withdrawals_user_id ON withdrawals (user_id);
CREATE INDEX IF NOT EXISTS idx_withdrawals_status ON withdrawals (status);
CREATE INDEX IF NOT EXISTS idx_withdrawals_created_at ON withdrawals (created_at DESC);

DROP TRIGGER IF EXISTS trg_withdrawals_updated_at ON withdrawals;
CREATE TRIGGER trg_withdrawals_updated_at
  BEFORE UPDATE ON withdrawals
  FOR EACH ROW
  EXECUTE FUNCTION set_updated_at();

-- =========================================================
-- TRANSACTIONS (unified ledger, populated by triggers below)
-- =========================================================
CREATE TABLE IF NOT EXISTS transactions (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type         VARCHAR(20) NOT NULL CHECK (type IN ('deposit', 'withdrawal')),
  source_id    UUID NOT NULL,
  amount       NUMERIC(14,2) NOT NULL CHECK (amount > 0),
  status       VARCHAR(20) NOT NULL CHECK (status IN ('pending', 'approved', 'rejected')),
  reference    VARCHAR(20) UNIQUE NOT NULL,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (type, source_id)
);

CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON transactions (user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_created_at ON transactions (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_transactions_status ON transactions (status);

DROP TRIGGER IF EXISTS trg_transactions_updated_at ON transactions;
CREATE TRIGGER trg_transactions_updated_at
  BEFORE UPDATE ON transactions
  FOR EACH ROW
  EXECUTE FUNCTION set_updated_at();

-- =========================================================
-- Ledger sync triggers: deposits/withdrawals -> transactions
-- =========================================================

CREATE OR REPLACE FUNCTION sync_deposit_insert()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO transactions (user_id, type, source_id, amount, status, reference, created_at, updated_at)
  VALUES (NEW.user_id, 'deposit', NEW.id, NEW.amount, NEW.status, NEW.reference, NEW.created_at, NEW.updated_at);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_deposit_insert_sync ON deposits;
CREATE TRIGGER trg_deposit_insert_sync
  AFTER INSERT ON deposits
  FOR EACH ROW
  EXECUTE FUNCTION sync_deposit_insert();

CREATE OR REPLACE FUNCTION sync_deposit_update()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status IS DISTINCT FROM OLD.status THEN
    UPDATE transactions
    SET status = NEW.status, updated_at = NOW()
    WHERE type = 'deposit' AND source_id = NEW.id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_deposit_update_sync ON deposits;
CREATE TRIGGER trg_deposit_update_sync
  AFTER UPDATE ON deposits
  FOR EACH ROW
  EXECUTE FUNCTION sync_deposit_update();

CREATE OR REPLACE FUNCTION sync_withdrawal_insert()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO transactions (user_id, type, source_id, amount, status, reference, created_at, updated_at)
  VALUES (NEW.user_id, 'withdrawal', NEW.id, NEW.amount, NEW.status, NEW.reference, NEW.created_at, NEW.updated_at);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_withdrawal_insert_sync ON withdrawals;
CREATE TRIGGER trg_withdrawal_insert_sync
  AFTER INSERT ON withdrawals
  FOR EACH ROW
  EXECUTE FUNCTION sync_withdrawal_insert();

CREATE OR REPLACE FUNCTION sync_withdrawal_update()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status IS DISTINCT FROM OLD.status THEN
    UPDATE transactions
    SET status = NEW.status, updated_at = NOW()
    WHERE type = 'withdrawal' AND source_id = NEW.id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_withdrawal_update_sync ON withdrawals;
CREATE TRIGGER trg_withdrawal_update_sync
  AFTER UPDATE ON withdrawals
  FOR EACH ROW
  EXECUTE FUNCTION sync_withdrawal_update();

-- =========================================================
-- Investment plan catalog: tiered Basic/Standard/Advanced/Premium/
-- Institutional structure. Performance fee only — no ROI/return
-- promises are stored or displayed anywhere in this schema.
-- Safe to re-run: replaces the old default catalog exactly once.
-- =========================================================
ALTER TABLE investments
  ADD COLUMN IF NOT EXISTS performance_fee_percent NUMERIC(5,2) NOT NULL DEFAULT 0;

ALTER TABLE investments ALTER COLUMN minimum_amount DROP NOT NULL;

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM investments WHERE name = 'Managed Portfolio Advisory') THEN
    DELETE FROM investments WHERE name IN (
      'Managed Portfolio Advisory', 'Retirement Planning', 'Fixed Income Strategy',
      'Equity Growth Strategy', 'Institutional Advisory', 'Financial Planning'
    );
  END IF;

  IF NOT EXISTS (SELECT 1 FROM investments WHERE name = 'Basic') THEN
    INSERT INTO investments (name, category, description, minimum_amount, performance_fee_percent) VALUES
    ('Basic', 'Retail', 'An entry-level managed plan for clients starting their investment journey.', 100, 2.00),
    ('Standard', 'Retail', 'A step up in capital allocation with broader strategy access.', 10000, 3.50),
    ('Advanced', 'Growth', 'For clients ready to commit larger capital to more active strategies.', 50000, 5.00),
    ('Premium', 'Growth', 'Our highest retail tier, with priority access and dedicated support.', 250000, 6.50),
    ('Institutional', 'Institutional', 'Custom mandates for institutions, trusts, and endowments. Contact us to discuss terms.', NULL, 7.00);
  END IF;
END $$;

-- =========================================================
-- Crypto deposit/withdrawal method support
-- Safe to re-run: guarded with IF NOT EXISTS / IF EXISTS throughout.
-- =========================================================
ALTER TABLE deposits DROP CONSTRAINT IF EXISTS deposits_method_check;
ALTER TABLE deposits ADD CONSTRAINT deposits_method_check
  CHECK (method IN ('bank_transfer', 'wire_transfer', 'check', 'bitcoin', 'ethereum', 'usdt'));

ALTER TABLE withdrawals
  ADD COLUMN IF NOT EXISTS method VARCHAR(20) NOT NULL DEFAULT 'bank_transfer',
  ADD COLUMN IF NOT EXISTS wallet_address VARCHAR(255);

ALTER TABLE withdrawals DROP CONSTRAINT IF EXISTS withdrawals_method_check;
ALTER TABLE withdrawals ADD CONSTRAINT withdrawals_method_check
  CHECK (method IN ('bank_transfer', 'bitcoin', 'ethereum', 'usdt'));

ALTER TABLE withdrawals ALTER COLUMN bank_name DROP NOT NULL;
ALTER TABLE withdrawals ALTER COLUMN account_name DROP NOT NULL;
ALTER TABLE withdrawals ALTER COLUMN account_number DROP NOT NULL;

-- =========================================================
-- Client plan selection + admin-managed portfolio value
-- Safe to re-run: guarded with IF NOT EXISTS / IF EXISTS throughout.
-- =========================================================
ALTER TABLE user_investments
  ADD COLUMN IF NOT EXISTS invested_amount NUMERIC(14,2) NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS current_value NUMERIC(14,2) NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS notes TEXT,
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

ALTER TABLE user_investments ALTER COLUMN status SET DEFAULT 'pending';

ALTER TABLE user_investments DROP CONSTRAINT IF EXISTS user_investments_status_check;
ALTER TABLE user_investments ADD CONSTRAINT user_investments_status_check
  CHECK (status IN ('pending', 'active', 'rejected', 'closed'));

-- =========================================================
-- Plan performance entries: real, admin-reported period returns
-- applied in bulk to every active client in a plan tier. Each entry
-- is a record of an actual reported result — not a standing rate.
-- =========================================================
CREATE TABLE IF NOT EXISTS plan_performance_entries (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  investment_id    UUID NOT NULL REFERENCES investments(id) ON DELETE CASCADE,
  period_label     VARCHAR(50) NOT NULL,
  return_percent   NUMERIC(6,2) NOT NULL,
  accounts_applied INTEGER NOT NULL DEFAULT 0,
  notes            TEXT,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_plan_performance_investment_id
  ON plan_performance_entries (investment_id);

-- =========================================================
-- Live chat: one support conversation per client, with an
-- admin-side inbox across every conversation.
-- Safe to re-run: guarded with IF NOT EXISTS throughout.
-- =========================================================
CREATE TABLE IF NOT EXISTS chat_conversations (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id        UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status         VARCHAR(20) NOT NULL DEFAULT 'open',
  last_message_at TIMESTAMPTZ,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id)
);

ALTER TABLE chat_conversations DROP CONSTRAINT IF EXISTS chat_conversations_status_check;
ALTER TABLE chat_conversations ADD CONSTRAINT chat_conversations_status_check
  CHECK (status IN ('open', 'closed'));

CREATE TABLE IF NOT EXISTS chat_messages (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID NOT NULL REFERENCES chat_conversations(id) ON DELETE CASCADE,
  sender_id       UUID REFERENCES users(id) ON DELETE SET NULL,
  sender_role     VARCHAR(10) NOT NULL,
  body            TEXT NOT NULL,
  read_by_user_at  TIMESTAMPTZ,
  read_by_admin_at TIMESTAMPTZ,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE chat_messages DROP CONSTRAINT IF EXISTS chat_messages_sender_role_check;
ALTER TABLE chat_messages ADD CONSTRAINT chat_messages_sender_role_check
  CHECK (sender_role IN ('user', 'admin'));

CREATE INDEX IF NOT EXISTS idx_chat_messages_conversation_id
  ON chat_messages (conversation_id);

CREATE INDEX IF NOT EXISTS idx_chat_conversations_status
  ON chat_conversations (status);

-- Admin-editable AI briefing text shown on a client's dashboard. NULL means
-- the frontend falls back to its own computed sentence from real ROI data.
ALTER TABLE users ADD COLUMN IF NOT EXISTS ai_briefing TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS ai_briefing_updated_at TIMESTAMPTZ;

-- Admin-editable asset allocation override per client. When rows exist for
-- a user, the dashboard shows these exact percentages instead of the
-- computed (real investment category) breakdown.
CREATE TABLE IF NOT EXISTS client_allocations (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  category   VARCHAR(50) NOT NULL,
  percentage NUMERIC(5,2) NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, category)
);

-- =========================================================
-- Crypto deposits: add USDC alongside existing BTC/ETH/USDT support,
-- and add wallet_address/tx_hash so admins can verify on a block
-- explorer before approving. Safe to re-run.
-- =========================================================
ALTER TABLE deposits DROP CONSTRAINT IF EXISTS deposits_method_check;
ALTER TABLE deposits ADD CONSTRAINT deposits_method_check
  CHECK (method IN ('bank_transfer', 'wire_transfer', 'check', 'bitcoin', 'ethereum', 'usdt', 'usdc'));

ALTER TABLE deposits ADD COLUMN IF NOT EXISTS wallet_address VARCHAR(255);
ALTER TABLE deposits ADD COLUMN IF NOT EXISTS tx_hash VARCHAR(255);

ALTER TABLE withdrawals DROP CONSTRAINT IF EXISTS withdrawals_method_check;
ALTER TABLE withdrawals ADD CONSTRAINT withdrawals_method_check
  CHECK (method IN ('bank_transfer', 'bitcoin', 'ethereum', 'usdt', 'usdc'));

-- =========================================================
-- Tokenized assets: fractional purchase into real estate, AI mining
-- facilities, and data centers. Admin-managed listings; client purchases
-- go through the same manual-approval pattern as deposits/withdrawals.
-- =========================================================
CREATE TABLE IF NOT EXISTS tokenized_assets (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name               VARCHAR(200) NOT NULL,
  slug               VARCHAR(220) NOT NULL UNIQUE,
  category           VARCHAR(30) NOT NULL,
  location           VARCHAR(200),
  tagline            VARCHAR(300),
  description        TEXT,
  highlights         JSONB NOT NULL DEFAULT '[]',
  image_url          TEXT,
  pdf_storage_path   TEXT,
  token_price        NUMERIC(14,2) NOT NULL,
  min_investment     NUMERIC(14,2) NOT NULL DEFAULT 0,
  total_raise_target NUMERIC(14,2) NOT NULL DEFAULT 0,
  amount_raised      NUMERIC(14,2) NOT NULL DEFAULT 0,
  expected_roi       NUMERIC(6,2),
  project_launched   DATE,
  development_status VARCHAR(20) NOT NULL DEFAULT 'open',
  created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE tokenized_assets DROP CONSTRAINT IF EXISTS tokenized_assets_category_check;
ALTER TABLE tokenized_assets ADD CONSTRAINT tokenized_assets_category_check
  CHECK (category IN ('real_estate', 'ai_mining', 'data_center'));

ALTER TABLE tokenized_assets DROP CONSTRAINT IF EXISTS tokenized_assets_status_check;
ALTER TABLE tokenized_assets ADD CONSTRAINT tokenized_assets_status_check
  CHECK (development_status IN ('open', 'funded', 'closed'));

CREATE TABLE IF NOT EXISTS tokenized_asset_purchases (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id           UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  asset_id          UUID NOT NULL REFERENCES tokenized_assets(id) ON DELETE CASCADE,
  amount_invested   NUMERIC(14,2) NOT NULL,
  tokens_purchased  NUMERIC(14,4) NOT NULL,
  funding_source    VARCHAR(20) NOT NULL,
  linked_deposit_id UUID REFERENCES deposits(id) ON DELETE SET NULL,
  status            VARCHAR(20) NOT NULL DEFAULT 'pending',
  requested_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  approved_at       TIMESTAMPTZ
);

ALTER TABLE tokenized_asset_purchases DROP CONSTRAINT IF EXISTS tap_funding_source_check;
ALTER TABLE tokenized_asset_purchases ADD CONSTRAINT tap_funding_source_check
  CHECK (funding_source IN ('balance', 'new_deposit'));

ALTER TABLE tokenized_asset_purchases DROP CONSTRAINT IF EXISTS tap_status_check;
ALTER TABLE tokenized_asset_purchases ADD CONSTRAINT tap_status_check
  CHECK (status IN ('pending', 'approved', 'rejected'));

CREATE INDEX IF NOT EXISTS idx_tap_user_id ON tokenized_asset_purchases (user_id);
CREATE INDEX IF NOT EXISTS idx_tap_asset_id ON tokenized_asset_purchases (asset_id);

-- =========================================================
-- Email verification (OTP) and KYC document review, gating
-- investment actions (plan selection, tokenized asset purchase).
-- =========================================================
ALTER TABLE users ADD COLUMN IF NOT EXISTS email_verified BOOLEAN NOT NULL DEFAULT false;

CREATE TABLE IF NOT EXISTS otp_codes (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  code_hash  VARCHAR(255) NOT NULL,
  purpose    VARCHAR(50) NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  attempts   INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_otp_codes_user_purpose ON otp_codes (user_id, purpose);

-- Accounts that predate this feature were never sent a verification code
-- in the first place, so it would be wrong to lock them out retroactively.
-- Only accounts that actually went through the real OTP flow (and either
-- verified successfully or still have a pending/expired code) are held
-- to the requirement. Safe to re-run: only ever flips false -> true.
UPDATE users SET email_verified = true
WHERE email_verified = false
  AND id NOT IN (SELECT DISTINCT user_id FROM otp_codes);

CREATE TABLE IF NOT EXISTS kyc_submissions (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id               UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  id_type               VARCHAR(30) NOT NULL,
  id_number             VARCHAR(100) NOT NULL,
  document_front_path   TEXT NOT NULL,
  document_back_path    TEXT,
  selfie_path           TEXT,
  status                VARCHAR(20) NOT NULL DEFAULT 'pending',
  admin_notes           TEXT,
  reviewed_at           TIMESTAMPTZ,
  created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at            TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE kyc_submissions DROP CONSTRAINT IF EXISTS kyc_submissions_status_check;
ALTER TABLE kyc_submissions ADD CONSTRAINT kyc_submissions_status_check
  CHECK (status IN ('pending', 'approved', 'rejected'));

ALTER TABLE kyc_submissions DROP CONSTRAINT IF EXISTS kyc_submissions_id_type_check;
ALTER TABLE kyc_submissions ADD CONSTRAINT kyc_submissions_id_type_check
  CHECK (id_type IN ('passport', 'national_id', 'drivers_license'));
