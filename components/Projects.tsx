import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <section id="work" className="container section">
      <div className="section-intro">
        <div>
          <p className="label">01 / My projects</p>
          <h2>PROJECTS.</h2>
        </div>
        <p>
          I&apos;m building these now. Screenshots and links will go here.
        </p>
      </div>
      <div className={styles.list}>
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            number={index + 1}
          />
        ))}
      </div>
    </section>
  );
}
