import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/5 bg-zinc-950">
      <div className="flex flex-col md:flex-row justify-between items-center px-10 py-12 max-w-[1440px] mx-auto">
        <div className="text-lg font-bold text-red-600 font-heading mb-6 md:mb-0">
          LaunchPad
        </div>
        <div className="text-zinc-500 font-heading text-xs uppercase tracking-widest text-center md:text-left mb-6 md:mb-0">
          © 2024 LaunchPad Aerospace. Mission Control Secured.
        </div>
        <div className="flex gap-8">
          <a className="text-zinc-500 hover:text-red-500 transition-colors font-heading text-xs uppercase tracking-widest cursor-pointer" onClick={() => console.log('Clicked Privacy')}>Privacy Policy</a>
          <a className="text-zinc-500 hover:text-red-500 transition-colors font-heading text-xs uppercase tracking-widest cursor-pointer" onClick={() => console.log('Clicked Terms')}>Terms of Service</a>
          <a className="text-zinc-500 hover:text-red-500 transition-colors font-heading text-xs uppercase tracking-widest cursor-pointer" onClick={() => console.log('Clicked Contact')}>Contact Command</a>
        </div>
      </div>
    </footer>
  );
}
