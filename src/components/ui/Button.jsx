function Button({ variant = "primary", size = "md", type = "button", block = false, disabled = false, onClick, children }) {
  // L4 => View
  const variantClass =
    variant === "secondary"
      ? "border border-line bg-surface text-ink hover:border-primary hover:text-primary"
      : variant === "danger"
        ? "bg-danger text-white hover:bg-danger-strong"
        : variant === "danger-ghost"
          ? "border border-danger-soft bg-transparent text-danger hover:bg-danger-soft"
          : "bg-primary text-white hover:bg-primary-strong";
  const sizeClass = size === "sm" ? "px-3 py-1.5 text-xs" : "px-4 py-2.5 text-sm";
  const blockClass = block ? "w-full" : "";
  const disabledClass = disabled ? "cursor-not-allowed opacity-60" : "";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={["inline-flex items-center justify-center gap-2 rounded-lg font-bold", variantClass, sizeClass, blockClass, disabledClass].join(" ")}
    >
      {children}
    </button>
  );
}

export default Button;
