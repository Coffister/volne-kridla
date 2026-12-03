import type { CSSProperties, ReactNode } from "react";
import { useTilt } from "@/lib/useTilt";

import Squircle from "@/ui/primitives/Squircle";
import Text from "@/ui/primitives/Text";

import styles from "./Badge.module.css";

interface BadgeProps {
    children: ReactNode;
    /** "sm" = smaller pill + text, for use inside cards. */
    size?: "md" | "sm";
}

export default function Badge({
    children,
    size = "md",
}: BadgeProps) {
    const rotate = useTilt();

    return (
        <span
            className={`${styles.badgewrapper} ${size === "sm" ? styles.sm : ""}`}
            data-reveal="pop"
            style={{ "--badge-rotate": rotate } as CSSProperties}
        >
        <Squircle className={styles.badge} radius="xs">

            <div>

                <Text
                    as="span"
                    variant={size === "sm" ? "caption" : "sectionSubtitle"}
                    weight={size === "sm" ? "bold" : "extrabold"}
                >
                    {children}
                </Text>

            </div>

        </Squircle>
        </span>
    );
}