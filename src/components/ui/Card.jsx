export default function Card({ children, className = '', highlight = false }) {
  return (
    <div className={`glass-card rounded-xl p-8 relative overflow-hidden ${highlight ? 'border-[var(--color-ignition-red)]' : ''} ${className}`}>
      {highlight && (
        <div className="absolute top-0 left-0 w-full h-1 bg-[var(--color-ignition-red)] glow-ignition"></div>
      )}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
