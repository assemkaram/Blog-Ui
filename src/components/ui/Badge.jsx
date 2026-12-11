function Badge({ variant = "primary", children }) {
  // L4 => View
  return (
    <span
      className={
        variant === "success"
          ? "inline-flex items-center rounded-full bg-success-soft px-2 py-0.5 text-xs font-bold text-success"
          : variant === "danger"
            ? "inline-flex items-center rounded-full bg-danger-soft px-2 py-0.5 text-xs font-bold text-danger"
            : variant === "muted"
              ? "inline-flex items-center rounded-full border border-line bg-canvas px-2 py-0.5 text-xs font-bold text-muted"
              : "inline-flex items-center rounded-full bg-primary-soft px-2 py-0.5 text-xs font-bold text-primary"
      }
    >
      {children}
    </span>
  );
}

export default Badge;
