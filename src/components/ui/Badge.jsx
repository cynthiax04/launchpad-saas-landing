export default function Badge({ children, type = 'default', className = '' }) {
  const types = {
    default: "bg-[var(--color-surface-variant)] text-[var(--color-on-surface)]",
    primary: "bg-[var(--color-ignition-red)] text-white glow-ignition",
    success: "bg-green-900 text-green-300 border border-green-700",
    error: "bg-[var(--color-midnight-red)] text-[var(--color-error)] border border-[var(--color-ignition-red)]"
  };

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest ${types[type]} ${className}`}>
      {children}
    </span>
  );
}
