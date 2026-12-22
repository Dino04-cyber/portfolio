export type Project = {
  title: string;
  description: string;
  tools: string[];
  // Leave out url and image until they exist: the card then shows no link
  // and a drawn preview instead.
  url?: string;
  // A real screenshot saved in /public, e.g. "/projects/my-site.png".
  image?: { src: string; alt: string };
  published: boolean;
};

// Templates: replace each one with a real project when it's ready.
const projects: Project[] = [
  {
    title: "Project 1",
    description: "Coming soon. Details and a live link will be added here.",
    tools: [],
    published: true,
  },
  {
    title: "Project 2",
    description: "Coming soon. Details and a live link will be added here.",
    tools: [],
    published: true,
  },
  {
    title: "Project 3",
    description: "Coming soon. Details and a live link will be added here.",
    tools: [],
    published: true,
  },
];

// Components only see this list, so an unpublished project can't leak out.
export const publishedProjects = projects.filter(
  (project) => project.published,
);
