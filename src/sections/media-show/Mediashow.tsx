import { Box, Container, Text, Section, Squircle, Stack } from "@/ui/primitives";

import YouTubeCard, { videoList } from "@/ui/components/YouTubeCard";

import styles from "./Mediashow.module.css";

export default function Mediashow() {
    return (
        <Section id="media-show" className={styles.section}>
            <Container>
                <Squircle radius="2xl" className={styles.card} reveal="up">
                    <Box className={styles.cardHeader}>
                        <Stack direction="column" gap="sm">
                            <Text as="h2" variant="sectionTitle">
                                Ešte viac informácií a príbehov v podcastoch a rozhovoroch
                            </Text>
                            <Text as="p" variant="body">
                                Zoznam podcastov a rozhovorov, v ktorých som sa objavila a rozoberala svoju prácu, skúsenosti aj vízie Voľných krídel.
                            </Text>
                        </Stack>
                    </Box>

                    <Box className={styles.YTtrack}>
                        {videoList.map((video) => (
                            <YouTubeCard key={video.url} {...video} />
                        ))}
                    </Box>
                </Squircle>
            </Container>
        </Section>
    );
}