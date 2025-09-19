import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Eye } from 'lucide-react';
import ProjectModal from './ProjectModal';

// Import images
import project1Image from '@/assets/project-1-houty.png';
import project2Image from '@/assets/project-2-digital-launchpad.png';
import project3Image from '@/assets/project-3-prestige.png';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Houty Noir - Agence Digitale',
      description: 'Site web d\'une agence digitale moderne avec design sombre et rouge. Présentation des services, portfolio de réalisations et témoignages clients.',
      image: project1Image,
      technologies: ['React', 'JavaScript', 'HTML', 'CSS'],
      features: ['Design moderne', 'Interface utilisateur intuitive', 'Optimisation SEO', 'Performance élevée']
    },
    {
      id: 2,
      title: 'Digital Launchpad - Marketing Digital',
      description: 'Plateforme de marketing digital avec thème sombre et accents violets. Focus sur l\'analytics, SEO et stratégies de croissance.',
      image: project2Image,
      technologies: ['React', 'JavaScript', 'HTML', 'CSS'],
      features: ['Dashboard analytics', 'Stratégies personnalisées', 'Études de cas', 'Interface moderne']
    },
    {
      id: 3,
      title: 'Prestige E-commerce',
      description: 'Site e-commerce avec design élégant et dégradés violets/roses. Interface utilisateur optimisée pour les ventes en ligne.',
      image: project3Image,
      technologies: ['React', 'JavaScript', 'HTML', 'CSS'],
      features: ['Panier d\'achat', 'Paiement sécurisé', 'Gestion des stocks', 'Interface administrative']
    }
  ];

  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (project: typeof projects[0]) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <section id="projets" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Mes <span className="gradient-text">Projets</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Découvrez une sélection de mes réalisations récentes en développement web
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={project.id} className="card-hover overflow-hidden group">
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-primary">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>

                <div className="mb-4">
                  <h4 className="text-sm font-medium mb-2">Technologies utilisées :</h4>
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-sm font-medium mb-2">Fonctionnalités clés :</h4>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    {project.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <span className="w-1 h-1 bg-primary rounded-full mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    className="flex-1"
                    onClick={() => openModal(project)}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Voir
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <ProjectModal 
          isOpen={isModalOpen}
          onClose={closeModal}
          project={selectedProject}
        />
      </div>
    </section>
  );
};

export default Projects;