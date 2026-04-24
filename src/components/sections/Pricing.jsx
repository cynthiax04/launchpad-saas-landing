import { motion } from 'framer-motion';

export default function Pricing() {
  const handleSelect = (plan) => {
    console.log('Clicked: Select ' + plan);
  };

  return (
    <section className="py-24 bg-[var(--color-surface-container-lowest)] relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--color-primary)]/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="font-heading font-bold text-white text-[64px] mb-4">FLEET SCALING</h2>
          <p className="font-sans text-[18px] text-zinc-500">Tiered access for every stage of celestial expansion.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Tier 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-panel rounded-xl flex flex-col border border-white/5"
          >
            <div className="p-10 border-b border-white/5">
              <span className="font-heading font-bold text-[12px] text-zinc-500 uppercase tracking-widest block mb-4">Stage I</span>
              <h3 className="font-heading font-semibold text-[32px] text-white mb-2">Orbital</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-heading font-semibold text-white">$4,200</span>
                <span className="text-zinc-500 font-heading font-medium text-[14px]">/SOL</span>
              </div>
            </div>
            <div className="p-10 flex-grow space-y-4">
              <div className="flex items-center gap-3 text-[var(--color-on-surface)]">
                <span className="material-symbols-outlined text-[var(--color-primary)] text-sm">check_circle</span>
                <span className="font-sans text-[16px]">3 Satellite Units</span>
              </div>
              <div className="flex items-center gap-3 text-[var(--color-on-surface)]">
                <span className="material-symbols-outlined text-[var(--color-primary)] text-sm">check_circle</span>
                <span className="font-sans text-[16px]">LEO Access Only</span>
              </div>
              <div className="flex items-center gap-3 text-[var(--color-on-surface)]">
                <span className="material-symbols-outlined text-[var(--color-primary)] text-sm">check_circle</span>
                <span className="font-sans text-[16px]">Standard Telemetry</span>
              </div>
            </div>
            <div className="p-10 pt-0">
              <button 
                onClick={() => handleSelect('Orbital')}
                className="w-full border border-white/30 hover:bg-white/10 text-white font-heading font-semibold text-[24px] py-4 rounded-lg transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
              >
                Select Tier
              </button>
            </div>
          </motion.div>

          {/* Tier 2 - Featured */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1.05, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-panel rounded-xl flex flex-col border-[var(--color-primary)]/50 relative z-20 shadow-[0_0_40px_rgba(255,83,87,0.1)]"
          >
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[var(--color-primary-container)] text-[var(--color-on-primary-container)] font-heading font-bold px-4 py-1 rounded-full uppercase text-[10px] tracking-widest">Recommended</div>
            <div className="p-10 border-b border-[var(--color-primary)]/20 bg-[var(--color-primary-container)]/5">
              <span className="font-heading font-bold text-[12px] text-[var(--color-primary)] uppercase tracking-widest block mb-4">Stage II</span>
              <h3 className="font-heading font-semibold text-[32px] text-white mb-2">Lunar</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-heading font-semibold text-white">$12,800</span>
                <span className="text-zinc-500 font-heading font-medium text-[14px]">/SOL</span>
              </div>
            </div>
            <div className="p-10 flex-grow space-y-4">
              <div className="flex items-center gap-3 text-[var(--color-on-surface)]">
                <span className="material-symbols-outlined text-[var(--color-primary)] text-sm" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
                <span className="font-sans text-[16px]">Unlimited LEO Units</span>
              </div>
              <div className="flex items-center gap-3 text-[var(--color-on-surface)]">
                <span className="material-symbols-outlined text-[var(--color-primary)] text-sm" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
                <span className="font-sans text-[16px]">Lunar Transfer Window</span>
              </div>
              <div className="flex items-center gap-3 text-[var(--color-on-surface)]">
                <span className="material-symbols-outlined text-[var(--color-primary)] text-sm" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
                <span className="font-sans text-[16px]">Priority Command Uplink</span>
              </div>
              <div className="flex items-center gap-3 text-[var(--color-on-surface)]">
                <span className="material-symbols-outlined text-[var(--color-primary)] text-sm" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
                <span className="font-sans text-[16px]">24/7 Ground Control</span>
              </div>
            </div>
            <div className="p-10 pt-0">
              <button 
                onClick={() => handleSelect('Lunar')}
                className="w-full bg-red-700 hover:bg-red-800 text-white font-heading font-semibold text-[24px] py-4 rounded-lg shadow-[0_0_15px_rgba(220,38,38,0.5)] hover:shadow-[0_0_25px_rgba(185,28,28,0.8)] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
              >
                Ignite Growth
              </button>
            </div>
          </motion.div>

          {/* Tier 3 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass-panel rounded-xl flex flex-col border border-white/5"
          >
            <div className="p-10 border-b border-white/5">
              <span className="font-heading font-bold text-[12px] text-zinc-500 uppercase tracking-widest block mb-4">Stage III</span>
              <h3 className="font-heading font-semibold text-[32px] text-white mb-2">Interstellar</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-heading font-semibold text-white">Custom</span>
              </div>
            </div>
            <div className="p-10 flex-grow space-y-4">
              <div className="flex items-center gap-3 text-[var(--color-on-surface)]">
                <span className="material-symbols-outlined text-[var(--color-primary)] text-sm">check_circle</span>
                <span className="font-sans text-[16px]">Deep Space Network</span>
              </div>
              <div className="flex items-center gap-3 text-[var(--color-on-surface)]">
                <span className="material-symbols-outlined text-[var(--color-primary)] text-sm">check_circle</span>
                <span className="font-sans text-[16px]">Mars & Beyond Support</span>
              </div>
              <div className="flex items-center gap-3 text-[var(--color-on-surface)]">
                <span className="material-symbols-outlined text-[var(--color-primary)] text-sm">check_circle</span>
                <span className="font-sans text-[16px]">White Glove Ops</span>
              </div>
            </div>
            <div className="p-10 pt-0">
              <button 
                onClick={() => handleSelect('Interstellar')}
                className="w-full border border-white/30 hover:bg-white/10 text-white font-heading font-semibold text-[24px] py-4 rounded-lg transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
              >
                Contact Ops
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
