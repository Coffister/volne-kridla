import { Box, Container, Text, Section, Squircle, Stack } from "@/ui/primitives";

import YouTubeCard from "@/ui/components/YouTubeCard";

import styles from "./Mediashow.module.css";

export default function Mediashow() {
    return (
        <Section id="media-show" className={styles.section}>
            <Container>
                <Squircle radius="2xl" className={styles.card} reveal="up">
                    <Box className={styles.cardHeader}>
                        <Stack direction="row" >
                            <Text as="h1" variant="sectionTitle">
                                Ešte viac informácii a príbehov v podcastoch a rozohovorch
                            </Text>
                            <Text as="p" variant="body">
                            Zoznam podcastov a rozhovorov v ktorých som sa objavila a rozoberala svoju prácu, skúsenosti aj vízie Voľných klrídel
                            </Text>
                            <Stack direction="row" className={styles.YTtrack}>
                                <YoutubeCard />
                            </Stack>
                        </Stack>

                    </Box>
                    <Box className={styles.mediaSlider}>
                        
                    </Box>
                </Squircle>
            </Container>
        </Section>
    );
}