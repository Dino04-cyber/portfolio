import Image from "next/image";
import type { Project } from "@/data/projects";
import styles from "./ProjectCard.module.css";

type ProjectCardProps = { project: Project; number: number };

export default function ProjectCard({ project, number }: ProjectCardProps) {
  return (
    <article className={`rise ${styles.card}`}>
      <div className={styles.frame}>
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 800px) 420px, 90vw"
          />
        ) : (
          <span className={styles.number} aria-hidden="true">
            0{number}
          </span>
        )}
      </div>
      <h3 className={styles.title}>
        {project.title}
        {project.demo && <span className="label pill">Demo</span>}
      </h3>
      <p>{project.description}</p>
      {project.url && (
        <a
          className={styles.link}
          href={project.url}
          aria-label={`Visit live site: ${project.title}`}
        >
          Visit live site
        </a>
      )}
    </article>
  );
}
