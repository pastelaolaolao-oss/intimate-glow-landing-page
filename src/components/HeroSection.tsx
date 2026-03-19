import { motion } from "framer-motion";
import { Play, MessageCircle } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="Clínica elegante" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
      </div>

      <div className="container relative z-10 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.2, 0, 0, 1] }}
            className="max-w-xl"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-primary-foreground/60 text-sm tracking-widest uppercase mb-6 font-sans"
            >
              Ginecologia Estética Íntima
            </motion.p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl text-primary-foreground tracking-tight leading-[1.1] mb-6 text-balance">
              Resgate sua confiança e o conforto com sua intimidade.
            </h1>
            <p className="text-primary-foreground/70 text-lg leading-relaxed mb-10 font-sans max-w-md">
              Um atendimento humanizado, ético e focado no seu bem-estar. Sua saúde íntima merece um olhar especializado e acolhedor.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a
                href="https://wa.me/5500000000000"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-sans font-medium text-sm shadow-[var(--shadow-glow)] hover:opacity-90 transition-opacity"
              >
                <MessageCircle className="w-4 h-4" />
                Agendar Avaliação Confidencial
              </motion.a>
            </div>
          </motion.div>

          {/* Right: Video placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.2, 0, 0, 1] }}
            className="relative hidden lg:block"
          >
            <div className="aspect-video rounded-3xl overflow-hidden bg-foreground/20 backdrop-blur-sm border border-primary-foreground/10 shadow-[var(--shadow-elevated)]">
              <div className="w-full h-full flex items-center justify-center">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center shadow-[var(--shadow-glow)]"
                >
                  <Play className="w-8 h-8 text-primary-foreground ml-1" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
