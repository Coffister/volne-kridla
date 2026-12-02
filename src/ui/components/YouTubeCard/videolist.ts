type Duration = `${number}:${number}` | `${number}:${number}:${number}`;

export type VideoEntry = {
  url: string;
  duration?: Duration; // "36:33" or "1:02:15"
};

export const videoList: VideoEntry[] = [
  { url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", duration: "3:33" },
  { url: "https://youtu.be/9bZkp7q19f0" },
];
