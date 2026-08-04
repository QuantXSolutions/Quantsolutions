const variantStyles = {
  success: 'bg-green-500/10 text-green-400 border-green-500/30',
  error: 'bg-red-500/10 text-red-400 border-red-500/30',
  warning: 'bg-gold/10 text-gold border-gold/30',
  info: 'bg-white/5 text-white border-white/10'
};

function Alert({ variant = 'info', children, onClose }) {
  return (
    <div
      className={`flex items-start justify-between rounded-lg border px-4 py-3 text-sm ${variantStyles[variant]}`}
      role="alert"
    >
      <span>{children}</span>
      {onClose && (
        <button
          onClick={onClose}
          className="ml-3 font-bold leading-none opacity-60 hover:opacity-100"
          aria-label="Dismiss"
        >
          &times;
        </button>
      )}
    </div>
  );
}

export default Alert;
