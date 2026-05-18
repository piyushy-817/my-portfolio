export default function Badge({ children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center rounded-md border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-zinc-300 ${className}`}
    >
      {children}
    </span>
  );
}
