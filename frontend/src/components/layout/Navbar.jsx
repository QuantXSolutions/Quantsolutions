import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useAuth } from '../../hooks/useAuth.js';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/investment-solutions', label: 'Investment Solutions' },
  { to: '/our-approach', label: 'Our Approach' },
  { to: '/faq', label: 'FAQ' }
];

function SignalMark() {
  // Small sparkline mark — the same signature motif used in the Hero,
  // scaled down as the brand mark instead of a decorative icon.
  return (
    <svg width="26" height="18" viewBox="0 0 26 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M1 13L6 8L10 11L15 4L19 9L25 2"
        stroke="#F2B705"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HamburgerIcon({ isOpen }) {
  return (
    <div className="relative flex h-4 w-6 flex-col justify-between">
      <motion.span
        className="block h-[1.5px] w-full bg-ink"
        animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      />
      <motion.span
        className="block h-[1.5px] w-full bg-ink"
        animate={{ opacity: isOpen ? 0 : 1 }}
        transition={{ duration: 0.15 }}
      />
      <motion.span
        className="block h-[1.5px] w-full bg-ink"
        animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      />
    </div>
  );
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/');
  };

  const primaryAction = isAuthenticated
    ? { to: '/dashboard', label: user?.firstName || 'Dashboard' }
    : { to: '/register', label: 'Get Started' };

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-ink/[0.08] bg-paper/95">
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setIsOpen(false)}>
          <SignalMark />
          <span className="font-display text-lg font-medium tracking-tight text-ink">
            Quant<span className="text-gold">X</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `font-mono text-[12px] uppercase tracking-wide text-slate transition-colors hover:text-ink ${
                  isActive ? 'text-ink' : ''
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            to={primaryAction.to}
            className="hidden items-center rounded-sm bg-ink px-5 py-2.5 text-[13px] font-medium text-paper transition-opacity hover:opacity-85 md:inline-flex"
          >
            {primaryAction.label}
          </Link>
          <button
            className="inline-flex h-9 w-9 items-center justify-center md:hidden"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <HamburgerIcon isOpen={isOpen} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden border-t border-ink/[0.08] bg-paper md:hidden"
          >
            <div className="flex flex-col px-6 py-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `border-b border-ink/[0.06] py-3 text-sm text-ink ${isActive ? 'font-medium' : ''}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="mt-4 flex flex-col gap-2">
                {isAuthenticated ? (
                  <button
                    onClick={handleLogout}
                    className="w-full rounded-sm bg-ink px-4 py-2.5 text-sm text-paper"
                  >
                    Log out
                  </button>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setIsOpen(false)}
                      className="w-full rounded-sm border border-ink/15 px-4 py-2.5 text-center text-sm text-ink"
                    >
                      Log in
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setIsOpen(false)}
                      className="w-full rounded-sm bg-ink px-4 py-2.5 text-center text-sm text-paper"
                    >
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
