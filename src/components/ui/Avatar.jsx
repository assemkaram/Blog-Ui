function Avatar({ initials = "?", size = "md" }) {
  // L4 => View
  return (
    <span
      aria-hidden="true"
      className={
        size === "sm"
          ? "flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-bold text-primary"
          : size === "lg"
            ? "flex size-20 shrink-0 items-center justify-center rounded-full bg-primary-soft text-2xl font-bold text-primary"
            : "flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-soft text-sm font-bold text-primary"
      }
    >
      {initials}
    </span>
  );
}

export default Avatar;
