import { motion } from "framer-motion";

const WhatIsSection = () => {
  return (
    <section className="py-24 bg-accent/50">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
          >
            <p className="text-muted-foreground text-sm tracking-widest uppercase mb-4 font-sans">O Procedimento</p>
            <h2 className="text-3xl md:text-4xl tracking-tight leading-[1.15] mb-6">
              O que é Ninfoplastia?
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed font-sans">
              <p>
                A ninfoplastia é um procedimento cirúrgico minimamente invasivo que visa a correção estética e funcional dos pequenos lábios vaginais, proporcionando mais conforto, simetria e bem-estar.
              </p>
              <p>
                Indicada para mulheres que sentem desconforto físico durante atividades cotidianas, prática de exercícios ou relações íntimas, a cirurgia é realizada com técnicas avançadas que garantem resultados naturais e recuperação rápida.
              </p>
              <p>
                Todo o processo é conduzido com sigilo, acolhimento e respeito à individualidade de cada paciente.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.2, 0, 0, 1] }}
            className="relative"
          >
            <div
              className="aspect-square rounded-3xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center p-12"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div className="text-center">
                <span className="text-7xl md:text-8xl font-serif text-primary/30 block mb-4">❋</span>
                <p className="text-foreground/60 font-sans text-sm italic">
                  Resultados naturais com técnica e cuidado
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhatIsSection;
