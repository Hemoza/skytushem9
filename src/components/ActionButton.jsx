export default function ActionButton({
  children,
  className = "",
  icon,
  type = "button",
  variant = "primary",
  ...props
}) {
  return (
    <button className={`action-button ${variant} ${className}`} type={type} {...props}>
      {icon ? <span className="button-icon" aria-hidden="true">{icon}</span> : null}
      <span>{children}</span>
    </button>
  );
}
