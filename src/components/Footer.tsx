const Footer = () => {
  return (
    <footer className="py-12 bg-foreground border-t border-background/10">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-serif text-xl text-background">Dra. Nome da Médica</p>
            <p className="text-background/40 text-xs font-sans mt-1">CRM 00000/SP · Ginecologia Estética</p>
          </div>
          <p className="text-background/30 text-xs font-sans">
            © {new Date().getFullYear()} Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
