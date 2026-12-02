type Duration = `${number}:${number}` | `${number}:${number}:${number}`;

export type VideoEntry = {
  url: string;
  duration?: Duration; // "36:33" or "1:02:15"
  /**
   * Which picture to show:
   * 0 = the thumbnail the uploader chose, 1/2/3 = an automatic frame taken
   * from the video at 25% / 50% / 75%. Default is 2.
   */
  frame?: 0 | 1 | 2 | 3;
  /** Your own 16:9 picture (imported asset or /public path). Wins over `frame`. */
  image?: string;
};

export const videoList: VideoEntry[] = [
  { url: "https://www.youtube.com/watch?v=vR2xQskDC2c", duration: "36:32" },
  { url: "https://www.youtube.com/watch?v=KF6aGJY6bM0", duration: "07:48" },
];
