import portfolioVideos from "../../public/data/projects.json";

export const projectNumbers = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14", "15", "16", "17", "18"] as const;

export type Project = {
  number: (typeof projectNumbers)[number];
  slug: string;
  title: string;
  category: "Creative Production";
  videoUrl: string | null;
  poster: string | null;
  width: number;
  height: number;
};

const videoByNumber = new Map(portfolioVideos.map((video) => [video.number, video]));

export const projects: Project[] = projectNumbers.map((number) => {
  const video = videoByNumber.get(number);
  if (!video) throw new Error(`Missing centralized video data for project-${number}`);
  return {
    number,
    slug: `project-${number}`,
    title: `Project ${number}`,
    category: "Creative Production",
    videoUrl: video.url,
    poster: video.poster,
    width: video.width,
    height: video.height,
  };
});

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
