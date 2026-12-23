export type Project = {
  title: string;
  description: string;
  tools: string[];
  // Leave out url and image until they exist: the card then skips them.
  url?: string;
  // A real screenshot saved in /public, e.g. "/projects/my-site.png".
  image?: { src: string; alt: string };
  // Shows a "Demo" label. Only set to false for real client work.
  demo: boolean;
  published: boolean;
};

const projects: Project[] = [
  {
    title: "Project 1",
    description: "",
    tools: [],
    demo: true,
    published: false,
  },
  {
    title: "Project 2",
    description: "",
    tools: [],
    demo: true,
    published: false,
  },
  {
    title: "Project 3",
    description: "",
    tools: [],
    demo: true,
    published: false,
  },
];

// Components only see this list, so an unpublished project can't leak out.
export const publishedProjects = projects.filter(
  (project) => project.published,
);
