import { motion } from "framer-motion";
import { Play } from "lucide-react";

const AuthorityVideoSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-muted-foreground text-sm tracking-widest uppercase mb-4 font-sans">Conheça a Especialista</p>
          <h2 className="text-3xl md:text-4xl tracking-tight leading-[1.15] mb-4">
            Um atendimento humano, técnico e focado na sua individualidade.
          </h2>
          <p className="text-muted-foreground leading-relaxed font-sans">
            Assista ao vídeo e conheça a abordagem personalizada que guia cada procedimento.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.2, 0, 0, 1] }}
          className="max-w-4xl mx-auto"
        >
          <div
            className="aspect-video rounded-3xl overflow-hidden bg-accent flex items-center justify-center"
            style={{ boxShadow: "var(--shadow-elevated)" }}
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-24 h-24 rounded-full bg-primary flex items-center justify-center shadow-[var(--shadow-glow)]"
            >
              <Play className="w-10 h-10 text-primary-foreground ml-1" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AuthorityVideoSection;
