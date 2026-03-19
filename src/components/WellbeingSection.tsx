import { motion } from "framer-motion";

const WellbeingSection = () => {
  return (
    <section className="py-24 bg-accent/50">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
          >
            <p className="text-muted-foreground text-sm tracking-widest uppercase mb-4 font-sans">Saúde & Bem-Estar</p>
            <h2 className="text-3xl md:text-4xl tracking-tight leading-[1.15] mb-8">
              A importância do bem-estar íntimo na sua qualidade de vida
            </h2>
            <div className="space-y-6 text-muted-foreground leading-relaxed font-sans text-left md:text-center">
              <p>
                O bem-estar íntimo é uma parte fundamental da saúde feminina. Desconfortos físicos ou insatisfações estéticas podem impactar diretamente a autoestima, os relacionamentos e a qualidade de vida.
              </p>
              <p>
                Cuidar da saúde íntima não é vaidade — é autocuidado. Assim como investimos em nossa saúde mental e física, a saúde íntima merece atenção especializada e livre de julgamentos.
              </p>
              <p className="text-foreground font-medium italic font-serif text-xl">
                "Você merece se sentir confortável e confiante em todos os aspectos da sua vida."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WellbeingSection;
