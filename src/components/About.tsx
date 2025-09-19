import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const About = () => {
  const skills = [
    { category: 'Développement Web', items: ['React', 'JavaScript', 'TypeScript', 'Node.js', 'HTML/CSS'] },
    { category: 'Réseau & Infrastructure', items: ['CCNA', 'Cisco', 'Routing', 'Switching', 'Network Security'] },
    { category: 'Outils & Technologies', items: ['Git', 'Linux', 'Docker', 'MongoDB', 'API REST'] }
  ];

  return (
    <section id="a-propos" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            À propos de <span className="gradient-text">moi</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Étudiant passionné par les technologies, avec une expertise en développement web et en infrastructure réseau
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-in">
            <h3 className="text-2xl font-semibold mb-6">Mon parcours</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Actuellement étudiant en Master 1, je me spécialise dans deux domaines complémentaires : 
              le développement web avec React et l'administration réseau certifiée CCNA.
            </p>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Cette double compétence me permet d'avoir une vision globale des projets, 
              de l'infrastructure réseau jusqu'à l'expérience utilisateur finale.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Je suis constamment à la recherche de nouveaux défis techniques et 
              j'aime créer des solutions innovantes qui allient performance et design.
            </p>
          </div>

          <div className="space-y-6">
            {skills.map((skillGroup, index) => (
              <Card key={index} className="card-hover">
                <CardContent className="p-6">
                  <h4 className="font-semibold text-lg mb-4 text-primary">
                    {skillGroup.category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;