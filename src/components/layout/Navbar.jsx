import { motion } from 'framer-motion';

export default function Navbar() {
  const handleNavClick = (section) => {
    console.log('Clicked Nav: ' + section);
  };

  const handleCTA = () => {
    console.log('Clicked: Get Started (Navbar)');
  };

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 w-full z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur-xl shadow-[0_4px_30px_rgba(255,0,51,0.1)]"
    >
      <div className="flex justify-between items-center px-10 py-4 max-w-[1440px] mx-auto">
        <div className="text-2xl font-black italic tracking-tighter text-red-600 font-heading">
          LaunchPad
        </div>
        <nav className="hidden md:flex gap-8 items-center">
          <a onClick={() => handleNavClick('Solutions')} className="font-heading text-zinc-400 hover:text-white transition-colors duration-300 tracking-tight cursor-pointer">Solutions</a>
          <a onClick={() => handleNavClick('Technology')} className="font-heading text-zinc-400 hover:text-white transition-colors duration-300 tracking-tight cursor-pointer">Technology</a>
          <a onClick={() => handleNavClick('Pricing')} className="font-heading text-zinc-400 hover:text-white transition-colors duration-300 tracking-tight cursor-pointer">Pricing</a>
          <a onClick={() => handleNavClick('About')} className="font-heading text-zinc-400 hover:text-white transition-colors duration-300 tracking-tight cursor-pointer">About</a>
        </nav>
        <button 
          onClick={handleCTA}
          className="bg-red-700 hover:bg-red-800 text-white font-heading px-6 py-2 rounded-lg shadow-[0_0_15px_rgba(220,38,38,0.5)] hover:shadow-[0_0_25px_rgba(185,28,28,0.8)] transition-all duration-300 hover:scale-105 active:scale-95 text-sm font-bold uppercase tracking-widest cursor-pointer"
        >
          Get Started
        </button>
      </div>
    </motion.header>
  );
}
