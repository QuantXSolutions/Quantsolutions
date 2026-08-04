const variantStyles = {
  success: 'bg-green-50 text-green-800 border-green-200',
  error: 'bg-red-50 text-red-800 border-red-200',
  warning: 'bg-gold/10 text-black border-gold/30',
  info: 'bg-black/5 text-black border-black/10'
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
