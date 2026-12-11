function Alert({ variant = "danger", children }) {
  // L4 => View
  return (
    <div
      role="alert"
      className={
        variant === "success"
          ? "rounded-lg bg-success-soft px-4 py-3 text-sm font-bold text-success"
          : variant === "info"
            ? "rounded-lg bg-primary-soft px-4 py-3 text-sm font-bold text-primary"
            : "rounded-lg bg-danger-soft px-4 py-3 text-sm font-bold text-danger"
      }
    >
      {children}
    </div>
  );
}

export default Alert;
