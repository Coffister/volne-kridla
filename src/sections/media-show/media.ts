// Media where Franka appeared: podcasts, TV, interviews, articles.
// Newest first. Title and source are written out here (not fetched from
// YouTube) so they are in the prerendered HTML that search and AI crawlers read.
import type { MediaItem } from "@/ui/components/MediaCard";

export const media: MediaItem[] = [
  {
    url: "https://www.youtube.com/watch?v=vR2xQskDC2c",
    title: "Starajme sa | Vtáky: Voľné krídla",
    source: "Super zoo SK",
    duration: "36:32",
  },
  {
    url: "https://www.youtube.com/watch?v=KF6aGJY6bM0",
    title: "Papagáj si vás môže vybrať za partnera: Čo robíme pri výchove papagájov zle",
    source: "Televízia Markíza",
    duration: "07:48",
  },
  // An article: any non-YouTube url, with its own 16:9 picture, e.g.
  // { url: "https://…", title: "…", source: "Denník N", image: "/media/clanok.jpg" },
];
