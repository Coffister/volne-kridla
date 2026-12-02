import { Box, Container, Text, Section, Squircle, Image, Stack } from "@/ui/primitives";

import styles from "./YoutubeCard.module.css";

export default function YoutubeCard({
    videoId,
    title,
    channel,
    duration,
    thumbnail,
    className,
  }: YouTubeCardProps) {
    const youtubeUrl =
    `https://www.youtube.com/watch?v=${videoId}`;

  const image =
    thumbnail ??
    `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

    return (
        <Container>
            <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.YTCardWrapper}>
                <Squircle radius="md">
                    <Image src={image} alt={title}>

                    </Image>

                </Squircle>
            </a>

        </Container>
    );
}