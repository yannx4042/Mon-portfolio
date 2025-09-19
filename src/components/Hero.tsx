import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="accueil" className="min-h-screen flex items-center justify-center hero-background">
      <div className="container mx-auto px-6 text-center">
        <div className="animate-fade-in">
          <Badge variant="secondary" className="mb-6">
            Étudiant Master 1 • CCNA Certifié
          </Badge>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="gradient-text">Teki David</span>
            <br />
            <span className="text-foreground">Yann Marvyn</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Développeur Web React & Spécialiste Réseau
            <br />
            <span className="text-primary">Passionné par les technologies et l'innovation</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={() => scrollToSection('projets')}
              className="glow-effect"
            >
              Voir mes projets
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => scrollToSection('a-propos')}
            >
              En savoir plus
            </Button>
          </div>
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">4 ans</div>
              <div className="text-muted-foreground">Années d'expérience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">CCNA</div>
              <div className="text-muted-foreground">Certification réseau</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">React</div>
              <div className="text-muted-foreground">Développement web</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;