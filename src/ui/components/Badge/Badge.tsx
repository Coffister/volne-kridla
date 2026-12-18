import type { CSSProperties, ElementType, ReactNode } from "react";
import { useTilt } from "@/lib/useTilt";

import Squircle from "@/ui/primitives/Squircle";
import Text from "@/ui/primitives/Text";

import styles from "./Badge.module.css";

interface BadgeProps {
    children: ReactNode;
    /** render the label as a heading (e.g. "h2") when it titles a section */
    as?: ElementType;
    /** "sm" = smaller pill + text, for use inside cards. */
    size?: "md" | "sm";
}

export default function Badge({
    children,
    as = "span",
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
                    as={as}
                    variant={size === "sm" ? "caption" : "sectionSubtitle"}
                    weight={size === "sm" ? "bold" : "extrabold"}
                    style={as === "span" ? undefined : { margin: 0 }}
                >
                    {children}
                </Text>

            </div>

        </Squircle>
        </span>
    );
}