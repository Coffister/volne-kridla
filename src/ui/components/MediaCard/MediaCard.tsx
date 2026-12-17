import { useState } from "react";
import { Play } from "@phosphor-icons/react";

import { Box, Squircle, Image, Text } from "@/ui/primitives";
import Badge from "@/ui/components/Badge";

import styles from "./MediaCard.module.css";

type Duration = `${number}:${number}` | `${number}:${number}:${number}`;

export type MediaItem = {
  url: string;
  title: string;
  /** channel, show or publication — shown as the badge */
  source: string;
  /** videos only: "36:33" or "1:02:15" */
  duration?: Duration;
  /**
   * YouTube only, which picture to show: 0 = the thumbnail the uploader
   * chose, 1/2/3 = an automatic frame at 25% / 50% / 75%. Default 2.
   */
  frame?: 0 | 1 | 2 | 3;
  /** Own 16:9 picture (imported asset or /public path). Required for articles. */
  image?: string;
};

export function getVideoId(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname === "youtu.be") return u.pathname.slice(1) || null;
    if (!u.hostname.endsWith("youtube.com")) return null;
    if (u.pathname === "/watch") return u.searchParams.get("v");
    return u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})/)?.[1] ?? null;
  } catch {
    return null;
  }
}

// Tried in order; the first one that loads wins. Frames 1-3 come in 4:3 with
// black bars — the Image primitive's 16/9 + object-fit: cover crops them off.
function thumbnailCandidates(videoId: string, frame: 0 | 1 | 2 | 3): string[] {
  const base = `https://img.youtube.com/vi/${videoId}`;
  if (frame === 0) return [`${base}/maxresdefault.jpg`, `${base}/hqdefault.jpg`];
  return [`${base}/sd${frame}.jpg`, `${base}/hq${frame}.jpg`, `${base}/hqdefault.jpg`];
}

export default function MediaCard({ url, title, source, duration, frame = 2, image }: MediaItem) {
  const [thumbStep, setThumbStep] = useState(0);
  const videoId = getVideoId(url);
  const href = videoId ? `https://www.youtube.com/watch?v=${videoId}` : url;
  const pictures = image ? [image] : videoId ? thumbnailCandidates(videoId, frame) : [];

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" title={title} className={styles.link}>
      <div className={styles.badge}>
        <Badge size="sm">{source}</Badge>
      </div>

      <Squircle
        radius="lg"
        borderWidth={6}
        borderColor="var(--color-border-primary)"
        className={styles.card}
      >
        <Box className={styles.media}>
          <Box className={styles.thumb}>
            <Squircle radius="md">
              {pictures.length > 0 && (
                <Image
                  src={pictures[Math.min(thumbStep, pictures.length - 1)]}
                  alt=""
                  ratio="16 / 9"
                  onError={() => setThumbStep((i) => i + 1)}
                />
              )}
            </Squircle>

            {videoId && (
              <span className={styles.play} aria-hidden="true">
                <Play size={28} weight="fill" />
              </span>
            )}

            {duration && (
              <Box className={styles.duration}>
                <Squircle radius="xs" className={styles.durationPill}>
                  <Text as="span" variant="caption" weight="semibold" className={styles.durationText}>
                    {duration}
                  </Text>
                </Squircle>
              </Box>
            )}
          </Box>
        </Box>

        <Box className={styles.body}>
          <Text as="h3" variant="cardTitle" weight="semibold" className={styles.title}>
            {title}
          </Text>
        </Box>
      </Squircle>
    </a>
  );
}
