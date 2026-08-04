import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * variant: 'black' (default) | 'white'
 * arrow: whether to render the trailing arrow-in-circle
 */
function PillButton({ to, href, onClick, variant = 'black', arrow = true, size = 'base', children, className = '' }) {
  const base =
    variant === 'black'
      ? 'bg-black text-white hover:bg-gray-800'
      : 'bg-white text-black hover:bg-gray-100';

  const sizing = size === 'lg' ? 'text-base md:text-lg py-2' : 'text-base py-2.5';
  const padding = arrow ? 'pl-7 pr-2' : 'px-7';

  const content = (
    <>
      {children}
      {arrow && (
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white p-2">
          <ArrowRight className="h-5 w-5 text-black" />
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
