function Button({
  children,
  type = 'button',
  onClick,
  disabled = false,
  className = '',
  variant = 'primary'
}) {
  const variantClass =
    variant === 'secondary'
      ? 'button-secondary'
      : variant === 'danger'
      ? 'button-danger'
      : '';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`button ${variantClass} ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;