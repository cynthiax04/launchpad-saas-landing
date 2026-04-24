export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const baseClasses = "inline-flex items-center justify-center font-bold font-sans rounded uppercase tracking-wider transition-all duration-300";
  const variants = {
    primary: "bg-[var(--color-ignition-red)] text-white glow-ignition glow-ignition-hover px-6 py-3",
    secondary: "bg-transparent text-[var(--color-ignition-red)] border border-[var(--color-ignition-red)] hover:bg-[var(--color-ignition-red)] hover:text-white px-6 py-3",
    ghost: "bg-transparent text-white hover:text-[var(--color-ignition-red)] px-4 py-2"
  };

  return (
    <button className={`${baseClasses} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
