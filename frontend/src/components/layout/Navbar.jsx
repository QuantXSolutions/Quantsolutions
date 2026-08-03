import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useAuth } from '../../hooks/useAuth.js';

const navLinks = [
  { to: '/', label: 'home' },
  { to: '/about', label: 'about us' },
  { to: '/investment-solutions', label: 'investment solutions' },
  { to: '/our-approach', label: 'our approach' },
  { to: '/faq', label: 'faq' }
];

function CloverMark() {
  // Simple geometric flower/clover mark, four overlapping petals.
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="13" cy="7" r="5.2" fill="#1a1a1a" />
      <circle cx="19" cy="13" r="5.2" fill="#1a1a1a" />
      <circle cx="13" cy="19" r="5.2" fill="#1a1a1a" />
      <circle cx="7" cy="13" r="5.2" fill="#1a1a1a" />
      <circle cx="13" cy="13" r="3.2" fill="#9fff00" />
    </svg>
  );
}

function HamburgerIcon({ isOpen }) {
  return (
    <div className="relative flex h-4 w-6 flex-col justify-between">
      <motion.span
        className="block h-[2px] w-full rounded-full bg-[#1a1a1a]"
        animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      />
      <motion.span
        className="block h-[2px] w-full rounded-full bg-[#1a1a1a]"
        animate={{ opacity: isOpen ? 0 : 1 }}
        transition={{ duration: 0.15 }}
      />
      <motion.span
        className="block h-[2px] w-full rounded-full bg-[#1a1a1a]"
        animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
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
    ? { to: '/dashboard', label: user?.firstName ? `${user.firstName} →` : 'dashboard →' }
    : { to: '/register', label: 'get started →' };

  return (
    <header className="fixed left-0 top-0 z-50 w-full bg-gradient-to-b from-[#f1f1f1]/80 to-transparent py-6 backdrop-blur-[2px] md:py-10">
      <nav className="mx-auto grid w-full max-w-7xl grid-cols-12 items-center px-4 sm:px-6 lg:px-8">
        {/* Left: mark + brand (cols 1-3) */}
        <div className="col-span-6 flex items-center gap-2 md:col-span-3">
          <Link to="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
            <CloverMark />
            <span className="font-display text-lg font-medium tracking-tight text-[#1a1a1a]">
              <span className="text-brand-green">Quant</span>Solutions
            </span>
          </Link>
        </div>

        {/* Center: desktop-only nav links (cols 4-9) */}
        <div className="col-span-6 hidden items-center justify-center gap-6 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-[13px] lowercase tracking-tight text-[#1a1a1a]/70 transition-colors hover:text-[#1a1a1a] ${
                  isActive ? 'text-[#1a1a1a]' : ''
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Right: help link, CTA, hamburger (cols 10-12) */}
        <div className="col-span-6 flex items-center justify-end gap-4 md:col-span-3">
          <Link
            to="/contact"
            className="hidden text-[13px] lowercase tracking-tight text-[#1a1a1a]/70 transition-colors hover:text-[#1a1a1a] lg:inline"
          >
            need help
          </Link>
          <Link
            to={primaryAction.to}
            className="hidden items-center rounded-full bg-[#1a1a1a] px-4 py-2 text-[13px] lowercase text-white transition-opacity hover:opacity-85 md:inline-flex"
          >
            {primaryAction.label}
          </Link>
          <button
            className="inline-flex h-9 w-9 items-center justify-center rounded-full md:hidden"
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
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="mx-4 mt-4 rounded-2xl border border-black/[0.05] bg-white/90 p-4 shadow-lg backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 text-sm lowercase text-[#1a1a1a] ${
                      isActive ? 'bg-black/5 font-medium' : ''
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-3 py-2 text-sm lowercase text-[#1a1a1a]"
              >
                need help
              </Link>
            </div>
            <div className="mt-3 flex flex-col gap-2 border-t border-black/[0.06] pt-3">
              {isAuthenticated ? (
                <button
                  onClick={handleLogout}
                  className="w-full rounded-full bg-[#1a1a1a] px-4 py-2.5 text-sm lowercase text-white"
                >
                  logout
                </button>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="w-full rounded-full border border-black/10 px-4 py-2.5 text-center text-sm lowercase text-[#1a1a1a]"
                  >
                    login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setIsOpen(false)}
                    className="w-full rounded-full bg-[#1a1a1a] px-4 py-2.5 text-center text-sm lowercase text-white"
                  >
                    get started →
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
