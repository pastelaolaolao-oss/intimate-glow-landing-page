import { motion } from "framer-motion";
import doctorImg from "@/assets/doctor-portrait.jpg";

const DoctorSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.2, 0, 0, 1] }}
            className="relative order-2 lg:order-1"
          >
            <div className="aspect-[3/4] rounded-3xl overflow-hidden" style={{ boxShadow: "var(--shadow-elevated)" }}>
              <img
                src={doctorImg}
                alt="Dra. Especialista em Ginecologia Estética"
                className="w-full h-full object-cover"
              />
            </div>
            <div
              className="absolute -bottom-4 -right-4 bg-card rounded-2xl p-6"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <p className="font-serif text-lg text-foreground">CRM 00000/SP</p>
              <p className="text-muted-foreground text-xs font-sans">Ginecologista Especialista</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.2, 0, 0, 1] }}
            className="order-1 lg:order-2"
          >
            <p className="text-muted-foreground text-sm tracking-widest uppercase mb-4 font-sans">Sobre a Médica</p>
            <h2 className="text-3xl md:text-4xl tracking-tight leading-[1.15] mb-6">
              Dra. Nome da Médica
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed font-sans">
              <p>
                Ginecologista especialista em estética íntima feminina, com mais de 10 anos de experiência em cirurgias minimamente invasivas.
              </p>
              <p>
                Formada pela Universidade de São Paulo (USP), com especialização em ginecologia estética e reconstrutiva. Membro da Sociedade Brasileira de Ginecologia.
              </p>
              <p>
                Seu compromisso é oferecer um atendimento acolhedor, ético e personalizado, respeitando as necessidades e expectativas individuais de cada paciente.
              </p>
            </div>
            <div className="mt-8 flex gap-6">
              <div>
                <span className="font-serif text-3xl text-primary block">+2.000</span>
                <span className="text-muted-foreground text-xs font-sans">Procedimentos realizados</span>
              </div>
              <div>
                <span className="font-serif text-3xl text-primary block">10+</span>
                <span className="text-muted-foreground text-xs font-sans">Anos de experiência</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DoctorSection;
