import { motion } from "framer-motion";

const benefits = [
  { number: "01", title: "Conforto Físico", desc: "Eliminação de desconfortos em atividades diárias, exercícios e uso de roupas." },
  { number: "02", title: "Autoestima Renovada", desc: "Recupere a confiança e a relação positiva com o seu corpo e sua intimidade." },
  { number: "03", title: "Liberdade de Movimento", desc: "Pratique esportes e atividades físicas sem limitações ou incômodos." },
  { number: "04", title: "Bem-estar Íntimo", desc: "Melhora significativa na qualidade de vida e nas relações pessoais." },
  { number: "05", title: "Resultados Naturais", desc: "Técnicas avançadas que preservam a anatomia e garantem harmonia estética." },
  { number: "06", title: "Qualidade de Vida", desc: "Um procedimento que transforma não apenas a estética, mas a forma como você se sente." },
];

const BenefitsSection = () => {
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
          <p className="text-muted-foreground text-sm tracking-widest uppercase mb-4 font-sans">Benefícios</p>
          <h2 className="text-3xl md:text-4xl tracking-tight leading-[1.15]">
            O que melhora com o procedimento
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {benefits.map((b, i) => (
            <motion.div
              key={b.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.2, 0, 0, 1] }}
              className="p-8 rounded-3xl bg-card"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <span className="font-serif text-4xl text-primary/40 block mb-4">{b.number}</span>
              <h3 className="font-serif text-xl mb-2 text-foreground">{b.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed font-sans">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
