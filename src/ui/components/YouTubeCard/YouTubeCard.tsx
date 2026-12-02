import { useEffect, useState } from "react";
import { Play } from "@phosphor-icons/react";

import { Box, Squircle, Image, Text } from "@/ui/primitives";
import Badge from "@/ui/components/Badge";

import type { VideoEntry } from "./videolist";
import { fetchYouTubeMeta, getVideoId } from "./youtube";
import type { YouTubeMeta } from "./youtube";
import styles from "./YouTubeCard.module.css";

type YouTubeCardProps = VideoEntry & { className?: string };

export default function YouTubeCard({ url, duration, className }: YouTubeCardProps) {
  const [meta, setMeta] = useState<YouTubeMeta | null>(null);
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

  return (
    <a
      href={`https://www.youtube.com/watch?v=${videoId}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.link} ${className ?? ""}`}
    >
      <div className={styles.badge}>{meta?.channel && <Badge>{meta.channel}</Badge>}</div>

      <Squircle
        radius="lg"
        borderWidth={6}
        borderColor="var(--color-border-primary)"
        className={styles.card}
      >
        <Box className={styles.media}>
          <Image
            src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
            alt=""
            ratio="16 / 9"
          />
          <span className={styles.play} aria-hidden="true">
            <Play size={32} weight="fill" />
          </span>
          {duration && (
            <span className={styles.duration}>
              <Text as="span" variant="caption" weight="extrabold">
                {duration}
              </Text>
            </span>
          )}
        </Box>

        <Box className={styles.body}>
          <Text as="h3" variant="cardTitle">
            {meta?.title ?? "Video na YouTube"}
          </Text>
        </Box>
      </Squircle>
    </a>
  );
}
