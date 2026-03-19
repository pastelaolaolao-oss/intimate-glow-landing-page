import { motion } from "framer-motion";
import { Check } from "lucide-react";

const safetyItems = [
  "Procedimento seguro realizado em ambiente hospitalar",
  "Técnica minimamente invasiva com anestesia local",
  "Recuperação rápida — retorno às atividades em 48h a 72h",
  "Acompanhamento médico completo no pós-operatório",
  "Resultados naturais e duradouros",
  "Sigilo total e confidencialidade garantidos",
];

const SafetySection = () => {
  return (
    <section className="py-24 bg-accent/50">
      <div className="container">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
            className="text-center mb-16"
          >
            <p className="text-muted-foreground text-sm tracking-widest uppercase mb-4 font-sans">Segurança</p>
            <h2 className="text-3xl md:text-4xl tracking-tight leading-[1.15]">
              Sua segurança é a nossa prioridade
            </h2>
          </motion.div>

          <div className="space-y-4">
            {safetyItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08, ease: [0.2, 0, 0, 1] }}
                className="flex items-start gap-4 p-5 rounded-2xl bg-card"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <div className="w-6 h-6 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 text-primary" />
                </div>
                <p className="text-foreground/80 font-sans leading-relaxed">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SafetySection;
