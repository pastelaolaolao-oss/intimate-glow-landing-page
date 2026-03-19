import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-24 bg-foreground">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl tracking-tight leading-[1.15] text-background mb-4">
            Agende sua avaliação confidencial
          </h2>
          <p className="text-background/60 leading-relaxed font-sans mb-10">
            Dê o primeiro passo para o seu bem-estar. Entre em contato de forma discreta e segura para agendar sua consulta.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="https://wa.me/5500000000000"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-sans font-medium text-sm shadow-[var(--shadow-glow)]"
            >
              <MessageCircle className="w-4 h-4" />
              Falar no WhatsApp
            </motion.a>
            <motion.a
              href="tel:+5500000000000"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 bg-background/10 text-background border border-background/20 px-8 py-4 rounded-full font-sans font-medium text-sm"
            >
              <Phone className="w-4 h-4" />
              Ligar Agora
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
