import { useEffect, useState } from "react";
import { Play } from "@phosphor-icons/react";

import { Box, Squircle, Image, Text } from "@/ui/primitives";
import Badge from "@/ui/components/Badge";

import type { VideoEntry } from "./videolist";
import { fetchYouTubeMeta, getVideoId } from "./youtube";
import type { YouTubeMeta } from "./youtube";
import styles from "./YouTubeCard.module.css";

type YouTubeCardProps = VideoEntry & { className?: string };

// Tried in order; the first one that loads wins. Frames 1-3 come in 4:3 with
// black bars — the Image primitive's 16/9 + object-fit: cover crops them off.
function thumbnailCandidates(videoId: string, frame: 0 | 1 | 2 | 3): string[] {
  const base = `https://img.youtube.com/vi/${videoId}`;
  if (frame === 0) return [`${base}/maxresdefault.jpg`, `${base}/hqdefault.jpg`];
  return [`${base}/sd${frame}.jpg`, `${base}/hq${frame}.jpg`, `${base}/hqdefault.jpg`];
}

export default function YouTubeCard({ url, duration, frame = 2, image, className }: YouTubeCardProps) {
  const [meta, setMeta] = useState<YouTubeMeta | null>(null);
  const [thumbStep, setThumbStep] = useState(0);
  const videoId = getVideoId(url);

  useEffect(() => {
    let cancelled = false;
    fetchYouTubeMeta(url)
      .then((m) => {
        if (!cancelled) setMeta(m);
      })
      .catch(() => {}); // card still works without meta
    return () => {
      cancelled = true;
    };
  }, [url]);

  if (!videoId) return null;

  const thumbnails = image ? [image] : thumbnailCandidates(videoId, frame);

  return (
    <a
      href={`https://www.youtube.com/watch?v=${videoId}`}
      target="_blank"
      rel="noopener noreferrer"
      title={meta?.title}
      className={`${styles.link} ${className ?? ""}`}
    >
      <div className={styles.badge}>
        {meta?.channel && <Badge size="sm">{meta.channel}</Badge>}
      </div>

      <Squircle
        radius="lg"
        borderWidth={6}
        borderColor="var(--color-border-primary)"
        className={styles.card}
      >
        <Box className={styles.media}>
          <Box className={styles.thumb}>
            <Squircle radius="sm">
              <Image
                src={thumbnails[Math.min(thumbStep, thumbnails.length - 1)]}
                alt=""
                ratio="16 / 9"
                onError={() => setThumbStep((i) => i + 1)}
              />
            </Squircle>

            <span className={styles.play} aria-hidden="true">
              <Play size={28} weight="fill" />
            </span>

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
            {meta?.title ?? "Video na YouTube"}
          </Text>
        </Box>
      </Squircle>
    </a>
  );
}
