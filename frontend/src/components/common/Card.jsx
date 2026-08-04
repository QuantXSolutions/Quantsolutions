function Card({ children, className = '', title, subtitle }) {
  return (
    <div className={`rounded-2xl border border-white/10 bg-app-surface p-6 ${className}`}>
      {title && (
        <h3 className="text-lg font-medium text-white">{title}</h3>
      )}
      {subtitle && <p className="mt-1 text-sm text-white/50">{subtitle}</p>}
      <div className={title || subtitle ? 'mt-4' : ''}>{children}</div>
    </div>
  );
}

export default Card;
