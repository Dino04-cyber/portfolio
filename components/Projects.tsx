import { publishedProjects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import styles from "./Projects.module.css";

export default function Projects() {
  if (publishedProjects.length === 0) return null;

  return (
    <section id="work" className="container section">
      <h2>Work</h2>
      <div className={styles.list}>
        {publishedProjects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
