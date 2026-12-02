import { Box, Container, Text, Section, Squircle, Image } from "@/ui/primitives";

import styles from "./Mediashow.module.css";

export default function Mediashow() {
    return (
        <Section id="media-show" className={styles.section}>
            <Container>
                <Squircle radius="2xl" className={styles.card} reveal="up">
                    Card
                </Squircle>
            </Container>
        </Section>
    );
}