import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  { q: "O procedimento é doloroso?", a: "A ninfoplastia é realizada com anestesia local e sedação, garantindo o conforto total durante todo o procedimento. No pós-operatório, o desconforto é mínimo e facilmente controlado com medicação." },
  { q: "Quanto tempo dura a recuperação?", a: "A recuperação inicial leva de 48 a 72 horas para retorno às atividades leves. A recuperação completa ocorre em 4 a 6 semanas, com acompanhamento médico durante todo o período." },
  { q: "O procedimento é seguro?", a: "Sim. A ninfoplastia é um procedimento seguro quando realizado por profissional qualificado em ambiente adequado. Utilizamos técnicas minimamente invasivas com baixíssimo risco de complicações." },
  { q: "Os resultados são permanentes?", a: "Sim, os resultados da ninfoplastia são permanentes. A técnica utilizada preserva a sensibilidade e garante resultados naturais e harmônicos." },
  { q: "Como é o pós-operatório?", a: "Repouso relativo nos primeiros 3 dias, evitar atividades físicas intensas por 3 semanas e relações íntimas por 4 a 6 semanas. Consultas de acompanhamento são agendadas para monitorar a cicatrização." },
  { q: "A cicatrização é visível?", a: "Não. As incisões são feitas em áreas que naturalmente se ocultam, resultando em cicatrizes praticamente imperceptíveis após a completa cicatrização." },
];

const FAQItem = ({ q, a, isOpen, toggle }: { q: string; a: string; isOpen: boolean; toggle: () => void }) => (
  <motion.div
    className="rounded-2xl bg-card overflow-hidden"
    style={{ boxShadow: "var(--shadow-card)" }}
  >
    <button onClick={toggle} className="w-full flex items-center justify-between p-6 text-left">
      <span className="font-serif text-lg text-foreground pr-4">{q}</span>
      <motion.div
        animate={{ rotate: isOpen ? 180 : 0 }}
        transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
        className="flex-shrink-0 w-8 h-8 rounded-full bg-accent flex items-center justify-center"
      >
        {isOpen ? <Minus className="w-4 h-4 text-foreground" /> : <Plus className="w-4 h-4 text-foreground" />}
      </motion.div>
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
        >
          <p className="px-6 pb-6 text-muted-foreground font-sans leading-relaxed">{a}</p>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
);

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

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
          <p className="text-muted-foreground text-sm tracking-widest uppercase mb-4 font-sans">Dúvidas Frequentes</p>
          <h2 className="text-3xl md:text-4xl tracking-tight leading-[1.15]">
            Perguntas mais comuns sobre o procedimento
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <FAQItem
                q={faq.q}
                a={faq.a}
                isOpen={openIndex === i}
                toggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
