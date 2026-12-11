function EmptyState({ title, text, children }) {
  // L4 => View
  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-line bg-surface px-5 py-10 text-center">
      {children}
      <h3 className="text-lg font-bold text-ink">{title}</h3>
      <p className="max-w-md text-sm text-muted">{text}</p>
    </div>
  );
}

export default EmptyState;
