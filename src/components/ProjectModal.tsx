import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: {
    title: string;
    image: string;
    description: string;
  } | null;
}

const ProjectModal = ({ isOpen, onClose, project }: ProjectModalProps) => {
  if (!project) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl gradient-text">
            {project.title}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="relative rounded-lg overflow-hidden">
            <img 
              src={project.image} 
              alt={project.title}
              className="w-full h-auto object-contain"
            />
          </div>
          
          <p className="text-muted-foreground leading-relaxed">
            {project.description}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectModal;