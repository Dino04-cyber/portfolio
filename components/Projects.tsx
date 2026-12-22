import { publishedProjects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import styles from "./Projects.module.css";

export default function Projects() {
  if (publishedProjects.length === 0) return null;

  return (
    <section id="work" className={styles.section}>
      <div className={`container ${styles.list}`}>
        <h2 data-animate="slide">Selected work</h2>
        {publishedProjects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
