export default function IconButton({ label, className = '', children, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`icon-btn ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
