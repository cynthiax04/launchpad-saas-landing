import { motion } from 'framer-motion';

export default function Features() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="py-24 bg-[var(--color-background)] relative">
      <div className="max-w-[1440px] mx-auto px-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h2 className="font-heading font-bold text-white text-5xl mb-4 uppercase tracking-tight">
              Technical <span className="text-[var(--color-primary-container)]">Command</span>
            </h2>
            <p className="font-sans text-[18px] text-zinc-500">
              Engineered for sub-millisecond latency and mission-critical reliability across the solar system.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading font-medium text-[14px] text-[var(--color-primary)] uppercase tracking-[0.2em] border-b border-[var(--color-primary)]/50 pb-2"
          >
            Modules.v4.02
          </motion.div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Feature Card 1 */}
          <motion.div variants={itemVariants} className="glass-panel p-10 rounded-xl relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <span className="material-symbols-outlined text-9xl text-[var(--color-primary)]">satellite_alt</span>
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 flex items-center justify-center bg-[var(--color-secondary-container)]/40 rounded-lg mb-6 border border-[var(--color-primary)]/20">
                <span className="material-symbols-outlined text-[var(--color-primary)]" style={{fontVariationSettings: "'FILL' 1"}}>rocket_launch</span>
              </div>
              <h3 className="font-heading font-semibold text-[24px] text-white mb-4">Precision Launch</h3>
              <p className="font-sans text-[16px] text-zinc-400 leading-[1.5]">Automated trajectory optimization using real-time gravitational wave telemetry and atmospheric density mapping.</p>
            </div>
          </motion.div>

          {/* Feature Card 2 */}
          <motion.div variants={itemVariants} className="glass-panel p-10 rounded-xl relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300 border-[var(--color-primary)]/40 bg-zinc-900/50">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <span className="material-symbols-outlined text-9xl text-[var(--color-primary)]">radar</span>
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 flex items-center justify-center bg-[var(--color-primary-container)] rounded-lg mb-6 shadow-[0_0_15px_rgba(255,83,87,0.5)]">
                <span className="material-symbols-outlined text-[var(--color-on-primary-container)]" style={{fontVariationSettings: "'FILL' 1"}}>monitoring</span>
              </div>
              <h3 className="font-heading font-semibold text-[24px] text-white mb-4">Neural Telemetry</h3>
              <p className="font-sans text-[16px] text-zinc-400 leading-[1.5]">Harness distributed edge computing for instant satellite health diagnostics and collision avoidance protocol.</p>
            </div>
          </motion.div>

          {/* Feature Card 3 */}
          <motion.div variants={itemVariants} className="glass-panel p-10 rounded-xl relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <span className="material-symbols-outlined text-9xl text-[var(--color-primary)]">public</span>
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 flex items-center justify-center bg-[var(--color-secondary-container)]/40 rounded-lg mb-6 border border-[var(--color-primary)]/20">
                <span className="material-symbols-outlined text-[var(--color-primary)]" style={{fontVariationSettings: "'FILL' 1"}}>security</span>
              </div>
              <h3 className="font-heading font-semibold text-[24px] text-white mb-4">Encrypted Uplink</h3>
              <p className="font-sans text-[16px] text-zinc-400 leading-[1.5]">Quantum-resistant command sequences ensure your constellation remains secured against state-level interference.</p>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
