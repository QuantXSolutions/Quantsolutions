import { Link } from 'react-router-dom';
import LogoIcon from '../ui/LogoIcon.jsx';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-black text-white">
      <div className="container-page grid grid-cols-1 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 text-xl font-medium tracking-tight">
            <LogoIcon className="h-6 w-6 text-white" />
            <span>
              Quant<span className="text-gold">X</span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
            AI-powered portfolio management and disciplined, rules-based risk controls for digital
            asset investing.
          </p>
        </div>

        <div>
          <h4 className="font-mono text-[12px] uppercase tracking-[0.15em] text-gold">Company</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-white/50">
            <li><Link to="/about" className="transition-colors hover:text-white">About Us</Link></li>
            <li><Link to="/investment-solutions" className="transition-colors hover:text-white">Investment Solutions</Link></li>
            <li><Link to="/about/technology" className="transition-colors hover:text-white">Technology</Link></li>
            <li><Link to="/about/investor-relations" className="transition-colors hover:text-white">Investor Relations</Link></li>
            <li><Link to="/legal" className="transition-colors hover:text-white">Legal &amp; Compliance</Link></li>
            <li><Link to="/faq" className="transition-colors hover:text-white">FAQ</Link></li>
            <li><Link to="/contact" className="transition-colors hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-[12px] uppercase tracking-[0.15em] text-gold">Account</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-white/50">
            <li><Link to="/login" className="transition-colors hover:text-white">Login</Link></li>
            <li><Link to="/register" className="transition-colors hover:text-white">Open an Account</Link></li>
            <li><Link to="/dashboard" className="transition-colors hover:text-white">Dashboard</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-[12px] uppercase tracking-[0.15em] text-gold">Contact</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-white/50">
            <li>Strickstrasse 65</li>
            <li>8002 Zürich, Switzerland</li>
            <li>support@quantsolutions.xyz</li>
            <li>+1 (508) 964-3322</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <div className="container-page flex flex-col items-center justify-between gap-3 text-xs text-white/40 sm:flex-row">
          <p>&copy; {year} QuantX. All rights reserved.</p>
          <p>Investing involves risk, including possible loss of principal.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
