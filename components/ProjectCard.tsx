import Image from "next/image";
import type { Project } from "@/data/projects";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={styles.card}>
      <div>
        {project.demo && <p className={styles.demo}>Demo</p>}
        <h3 className={styles.title}>{project.title}</h3>
        <p>{project.description}</p>
        {project.tools.length > 0 && (
          <p className={styles.tools}>{project.tools.join(", ")}</p>
        )}
        {project.url && (
          <a
            className={styles.link}
            href={project.url}
            aria-label={`Visit live site: ${project.title}`}
          >
            Visit live site
          </a>
        )}
      </div>
      {project.image && (
        <div className={styles.screenshot}>
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 900px) 540px, 90vw"
          />
        </div>
      )}
    </article>
  );
}
