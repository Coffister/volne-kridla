import { Container, Text, Section, Squircle, Stack } from "@/ui/primitives";
import Badge from "@/ui/components/Badge";

import VideoTrack from "./VideoTrack";

import styles from "./Mediashow.module.css";

export default function Mediashow() {
    return (
        <Section id="media-show" className={styles.section}>
            <Container>
                {/* mobile/tablet only: hangs over the top edge of the card */}
                <div className={styles.badgeRow}>
                    <Badge size="sm">Podcasty a rozhovory</Badge>
                </div>

                <Squircle radius="2xl" className={styles.card} reveal="up">
                    <Stack
                        direction="row"
                        justify="space-between"
                        align="flex-start"
                        gap="lg"
                        wrap="wrap"
                        className={styles.cardHeader}
                    >
                        <Text as="h2" variant="sectionTitle" className={styles.title}>
                            Ešte viac informácií a príbehov v podcastoch a rozhovoroch
                        </Text>
                        <Text as="p" variant="caption" className={styles.lead}>
                            Zoznam podcastov a rozhovorov, v ktorých som sa objavila a rozoberala svoju prácu, skúsenosti aj vízie Voľných krídel.
                        </Text>
                    </Stack>

                    <VideoTrack />
                </Squircle>
            </Container>
        </Section>
    );
}