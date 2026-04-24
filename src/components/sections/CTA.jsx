import { motion } from 'framer-motion';

export default function CTA() {
  const handleSubscribe = () => {
    console.log('Clicked: Subscribe');
  };

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-panel rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2"
        >
          <div className="p-16 flex flex-col justify-center">
            <h2 className="font-heading font-bold text-white text-[64px] leading-[1.1] tracking-[-0.04em] mb-6">
              SECURE YOUR <span className="text-[var(--color-primary-container)]">WINDOW</span>
            </h2>
            <p className="font-sans text-[18px] text-zinc-400 mb-10 leading-[1.6]">
              Launch manifests are filling up for the next lunar cycle. Onboard your fleet today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                className="bg-zinc-950 border border-white/10 rounded-lg px-6 py-4 focus:border-[var(--color-primary-container)] focus:ring-0 text-white placeholder:text-zinc-600 transition-colors flex-grow" 
                placeholder="Commander Email" 
                type="email"
              />
              <button 
                onClick={handleSubscribe}
                className="bg-red-700 hover:bg-red-800 text-white font-heading font-semibold text-[24px] px-8 py-4 rounded-lg shadow-[0_0_15px_rgba(220,38,38,0.5)] hover:shadow-[0_0_25px_rgba(185,28,28,0.8)] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
              >
                Subscribe
              </button>
            </div>
          </div>
          <div className="relative h-[400px] md:h-auto overflow-hidden">
            <img 
              className="w-full h-full object-cover" 
              alt="Close-up of a high-tech head-up display showing complex orbital telemetry, neon red data streams, and 3D wireframe models" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLq2x_9XabeOsSGIzVATjJ_tHY6gKmQoEYitjpeDRN9tmAi9_Hdqi0oXDwp7yw5EUmguuywkQVvKlYGz8TXq7N_XxTn8Jvmj1Gh-AOY12eIw1yMgdfjiUCs1KvVjDZ5kxdoqk7I2fj3VSTdteTGSLNRPzo6kFJst9rHWTWenWBdYC2VScZ0ZvQRZAIdo8i6cUhLlcMSqzVxoGDhaDwWxoCgOCHGk3JtG9HxpXFD05L8R39P4fNfohtJRT3rzVbhbxGNZYsxxnM3-A2"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-zinc-950/80"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
