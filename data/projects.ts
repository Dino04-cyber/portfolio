export type Project = {
  title: string;
  description: string;
  // A screenshot saved in /public, e.g. "/projects/my-site.webp".
  // Leave it out to show an empty placeholder.
  image?: { src: string; alt: string };
  url?: string;
  // Shows a "Demo" label. Only set to false for real client work.
  demo?: boolean;
};

// Placeholders: replace each one when the real project is ready.
export const projects: Project[] = [
  { title: "Project one", description: "Coming soon." },
  { title: "Project two", description: "Coming soon." },
  { title: "Project three", description: "Coming soon." },
];
