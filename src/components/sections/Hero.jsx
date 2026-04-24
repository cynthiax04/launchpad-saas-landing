import { motion } from 'framer-motion';

export default function Hero() {
  const handleInitiate = () => console.log('Clicked: Initiate Sequence');
  const handleSpecs = () => console.log('Clicked: View Tech Specs');

  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          className="w-full h-full object-cover" 
          alt="Cinematic wide shot of a futuristic spacecraft orbiting a glowing red planet with detailed atmospheric textures and distant stars" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1HDQ0acHJKZlBsl0dEkkR69r0E4Svy1mYyz05Te0NgCb3oOJ5ibuAjGX7IZDTUuI8_DTPUYP6w6yFZPhWbd0HBD4aB6im_dEpIusMEAY-TUSZlKFkE4c3q-WFdP1E3DNPYXCcQOj9FyGXhxd-NBUSkv5ehHuh8bCGcJl2TmsvJijWrfGv7LsSrq6hK-M30kmumyoV5IT5K1hEc3VY7zYsaMvB_e1uV143v_kJAiLGfzSumWviNSow7eHFWLd7Cc2zSZw_BIul66lt" 
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent"></div>
        <div className="absolute inset-0 scanline opacity-20"></div>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-10 grid grid-cols-1 md:grid-cols-2 gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-[var(--spacing-stack-lg)] drop-shadow-xl"
        >
          <div className="inline-flex items-center gap-[var(--spacing-stack-sm)] bg-[var(--color-secondary-container)]/30 px-3 py-1 border border-[var(--color-primary)]/20 rounded-full mb-8 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-[var(--color-primary)] animate-pulse shadow-[0_0_8px_#ffb3af]"></span>
            <span className="font-heading text-[var(--color-primary)] text-[10px] uppercase font-bold tracking-widest drop-shadow-md">Mission Status: Ready for Ignition</span>
          </div>

          <h1 className="font-heading font-bold text-[64px] leading-[1.1] tracking-[-0.04em] text-white drop-shadow-lg mb-8">
            THE FUTURE OF <span className="text-[var(--color-primary-container)]">ORBITAL</span> LOGISTICS
          </h1>
          
          <p className="font-sans text-[18px] leading-[1.6] text-gray-200 drop-shadow-md max-w-xl mb-8 font-medium">
            Deploy satellite constellations, manage lunar cargo, and orchestrate interstellar data streams with our military-grade aerospace OS. Precision control from the edge of the void.
          </p>

          <div className="flex items-center gap-6 pt-4">
            <button 
              onClick={handleInitiate}
              className="bg-red-700 hover:bg-red-800 text-white font-heading text-[24px] font-semibold px-10 py-5 rounded-lg shadow-[0_0_15px_rgba(220,38,38,0.5)] hover:shadow-[0_0_25px_rgba(185,28,28,0.8)] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
            >
              Initiate Sequence
            </button>
            <button 
              onClick={handleSpecs}
              className="border border-white/30 hover:bg-white/10 text-white font-heading text-[24px] font-semibold px-10 py-5 rounded-lg transition-all duration-300 hover:scale-105 active:scale-95 backdrop-blur-md cursor-pointer"
            >
              View Tech Specs
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
