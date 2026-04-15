import kitchenFlambe from "@/assets/about-resto.jpg";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const AboutSection = () => {
  const { ref: textRef, isVisible: textVisible } = useScrollReveal();
  const { ref: imgRef, isVisible: imgVisible } = useScrollReveal();

  return (
    <section className="py-24 md:py-32 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div
          ref={textRef}
          className={`transition-all duration-1000 ${textVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}
        >
          <p className="text-primary tracking-[0.3em] uppercase text-xs font-body mb-4">
            Notre Histoire
          </p>
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-8 leading-snug">
            La passion de la cuisine française
          </h2>
          <div className="space-y-4 text-muted-foreground font-light leading-relaxed">
            <p>
              Au cœur de Dijon, au 53 Rue Jeannin, se niche une adresse où la gastronomie prend tout son sens : Restaurant Dijon L'évidence. Dès que vous franchissez le seuil, une atmosphère chaleureuse et authentique vous enveloppe, promesse d'un moment d'exception. Ici, chaque plat est une célébration de la Bourgogne, préparé avec une passion inébranlable pour les produits frais et locaux. La cuisine est à la fois ancrée dans la tradition et subtilement réinventée, offrant des saveurs franches et mémorables. L'ambiance conviviale, empreinte de rires et de conversations animées, témoigne de l'amour que nous mettons à accueillir nos hôtes. Venez découvrir cette évidence culinaire, où la générosité et l'excellence se rencontrent pour un moment inoubliable. Une véritable invitation à savourer l'âme de Dijon.
            </p>
          </div>
        </div>
        <div
          ref={imgRef}
          className={`relative transition-all duration-1000 delay-200 ${imgVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}
        >
          <div className="overflow-hidden group">
            <img
              src={kitchenFlambe}
              alt="Notre cuisine"
              className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
              width={800}
              height={500}
            />
          </div>
          <div className="absolute -bottom-4 -left-4 w-full h-full border border-accent -z-10" />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
