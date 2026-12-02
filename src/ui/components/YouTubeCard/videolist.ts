type Duration = `${number}:${number}` | `${number}:${number}:${number}`;

export type VideoEntry = {
  url: string;
  duration?: Duration; // "36:33" or "1:02:15"
};

export const videoList: VideoEntry[] = [
  { url: "https://www.youtube.com/watch?v=vR2xQskDC2c", duration: "36:32" },
  { url: "https://www.youtube.com/watch?v=KF6aGJY6bM0", duration: "07:48" },
];
