import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * variant: 'gold' (default, primary) | 'white' (secondary)
 * arrow: whether to render the trailing arrow-in-circle
 */
function PillButton({ to, href, onClick, variant = 'gold', arrow = true, size = 'base', children, className = '' }) {
  const base =
    variant === 'gold'
      ? 'bg-gold text-black hover:brightness-110'
      : 'bg-white text-black hover:bg-gray-100';

  const sizing = size === 'lg' ? 'text-base md:text-lg py-2' : 'text-base py-2.5';
  const padding = arrow ? 'pl-7 pr-2' : 'px-7';

  const arrowCircle =
    variant === 'gold'
      ? 'bg-black text-white'
      : 'bg-black text-white';

  const content = (
    <>
      {children}
      {arrow && (
        <span className={`flex h-8 w-8 items-center justify-center rounded-full p-2 ${arrowCircle}`}>
          <ArrowRight className="h-5 w-5" />
        </span>
      )}
    </>
  );

  const classes = `inline-flex items-center gap-3 rounded-full font-medium transition-colors duration-200 ${base} ${sizing} ${padding} ${className}`;

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={classes}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} onClick={onClick} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {content}
    </button>
  );
}

export default PillButton;
