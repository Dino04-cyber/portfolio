import Image from "next/image";
import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";
import styles from "./ProjectCard.module.css";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  // Lets the CSS place each stacked card slightly lower than the last.
  const position = { "--index": index } as CSSProperties;

  return (
    <article className={styles.card} style={position} data-project-card>
      <div data-animate="slide">
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.description}>{project.description}</p>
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
      <div className={styles.screenshot} data-animate="zoom">
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 900px) 540px, 90vw"
          />
        ) : (
          <PreviewPlaceholder />
        )}
      </div>
    </article>
  );
}

// Decorative page outline, shown until a project has a real screenshot.
function PreviewPlaceholder() {
  return (
    <div className={styles.placeholder} aria-hidden="true">
      <div className={styles.placeholderHeading} />
      <div className={styles.placeholderLine} />
      <div className={styles.placeholderTiles}>
        <div />
        <div />
        <div />
      </div>
    </div>
  );
}
