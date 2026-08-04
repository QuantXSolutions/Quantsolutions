function Card({ children, className = '', title, subtitle }) {
  return (
    <div className={`rounded-2xl border border-black/10 bg-white p-6 ${className}`}>
      {title && (
        <h3 className="text-lg font-medium text-black">{title}</h3>
      )}
      {subtitle && <p className="mt-1 text-sm text-black/50">{subtitle}</p>}
      <div className={title || subtitle ? 'mt-4' : ''}>{children}</div>
    </div>
  );
}

export default Card;
