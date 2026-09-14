import { Link } from "react-router-dom";
import type { Project } from "@/data/projects";
import MediaFrame from "./MediaFrame";

interface WorkCardProps {
  project: Project;
  index?: number;
  eager?: boolean;
}

const WorkCard = ({ project, index = 0, eager = false }: WorkCardProps) => (
  <Link to={`/project/${project.id}`} className="group block hover-media">
    <MediaFrame item={project.cover} alt={project.title} eager={eager} />

    <div className="flex items-start justify-between gap-4 pt-4">
      <div>
        <h3 className="font-display text-sm uppercase tracking-[-0.01em] transition-colors duration-300 group-hover:text-accent md:text-base">
          {project.title}
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">{project.tools.join(" · ")}</p>
      </div>
      <span className="eyebrow shrink-0 pt-1">
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  </Link>
);

export default WorkCard;
