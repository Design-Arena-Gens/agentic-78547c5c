export type LifeScene = {
  id: string;
  title: string;
  subtitle: string;
  duration: number;
  gradient: [string, string];
  accent: string;
  description: string;
  motif: "sparks" | "waves" | "city" | "cosmos";
};

export const lifeScenes: LifeScene[] = [
  {
    id: "awakening",
    title: "Awakening",
    subtitle: "Childhood · Wonder",
    duration: 8,
    gradient: ["#fef3c7", "#fbcfe8"],
    accent: "#fb923c",
    description:
      "We emerge blinking into the world, collecting questions faster than answers and finding magic in the mundane.",
    motif: "sparks",
  },
  {
    id: "becoming",
    title: "Becoming",
    subtitle: "Adolescence · Discovery",
    duration: 9,
    gradient: ["#bfdbfe", "#a7f3d0"],
    accent: "#1d4ed8",
    description:
      "Dreams take shape, the horizon widens, and the first yeses and nos we speak for ourselves chart a new direction.",
    motif: "waves",
  },
  {
    id: "creating",
    title: "Creating",
    subtitle: "Adulthood · Contribution",
    duration: 9,
    gradient: ["#fef2f2", "#fecdd3"],
    accent: "#dc2626",
    description:
      "We build, nurture, and collide with others, weaving our individual threads into the wider fabric of community.",
    motif: "city",
  },
  {
    id: "reflecting",
    title: "Reflecting",
    subtitle: "Later Years · Legacy",
    duration: 10,
    gradient: ["#ede9fe", "#e0f2fe"],
    accent: "#7c3aed",
    description:
      "We look back with gratitude, pass stories forward, and realize the quiet power of the footprints left behind.",
    motif: "cosmos",
  },
];

export const totalDuration = lifeScenes.reduce(
  (acc, scene) => acc + scene.duration,
  0
);
