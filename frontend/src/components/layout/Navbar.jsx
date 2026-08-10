import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth.js';
import LogoIcon from '../ui/LogoIcon.jsx';
import PillButton from '../ui/PillButton.jsx';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/investment-solutions', label: 'Solutions' },
  { to: '/tokenized-assets', label: 'Tokenized Assets' },
  { to: '/our-approach', label: 'Approach' },
  { to: '/faq', label: 'FAQ' }
];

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
    ? user?.role === 'admin'
      ? { to: '/admin', label: 'Admin' }
      : { to: '/dashboard', label: user?.firstName || 'Dashboard' }
    : { to: '/register', label: 'Get Started' };

  return (
    <header className="fixed left-0 top-0 z-50 w-full bg-app-bg px-6 py-5">
      <nav className="mx-auto flex max-w-[88rem] items-center justify-between">
        <Link to="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
          <LogoIcon className="h-7 w-7 text-white" />
          <span className="text-2xl font-medium tracking-tight text-white">
            Quant<span className="text-gold">X</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-base font-medium text-white/60 transition-colors duration-200 hover:text-white ${
                  isActive ? 'text-white' : ''
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:inline-flex">
            <Link
              to={primaryAction.to}
              className="rounded-full bg-gold px-7 py-2.5 text-base font-medium text-black transition-colors duration-200 hover:brightness-110"
            >
              {primaryAction.label}
            </Link>
          </div>
          <button
            className="inline-flex h-9 w-9 items-center justify-center md:hidden"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-5 w-5 text-white" /> : <Menu className="h-5 w-5 text-white" />}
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
            className="overflow-hidden md:hidden"
          >
            <div className="flex flex-col gap-1 pt-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `border-b border-white/10 py-3 text-base text-white ${isActive ? 'font-medium' : ''}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="mt-4 flex flex-col gap-2 pb-2">
                {isAuthenticated ? (
                  <PillButton onClick={handleLogout} arrow={false}>
                    Log out
                  </PillButton>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setIsOpen(false)}
                      className="w-full rounded-full border border-white/15 px-4 py-2.5 text-center text-sm text-white"
                    >
                      Log in
                    </Link>
                    <PillButton to="/register" onClick={() => setIsOpen(false)} arrow={false}>
                      Get Started
                    </PillButton>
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
