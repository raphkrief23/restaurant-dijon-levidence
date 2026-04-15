const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-border">
      <div className="max-w-4xl mx-auto text-center">
        <p className="font-heading text-2xl text-foreground mb-4">Restaurant Dijon L'évidence</p>
        <p className="text-muted-foreground text-sm font-light mb-2">
          53 Rue Jeannin, 21000 Dijon
        </p>
        <a href="tel:+33380676937" className="text-muted-foreground text-sm font-light hover:text-foreground transition-colors">
          +33 3 80 67 69 37
        </a>
        <div className="w-8 h-px bg-border mx-auto my-6" />
        <p className="text-muted-foreground text-xs font-light">
          © {new Date().getFullYear()} Restaurant Dijon L'évidence. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
