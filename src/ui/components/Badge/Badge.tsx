import type { CSSProperties, ElementType, ReactNode } from "react";
import { useTilt } from "@/lib/useTilt";

import Squircle from "@/ui/primitives/Squircle";
import Text from "@/ui/primitives/Text";

import styles from "./Badge.module.css";

interface BadgeProps {
    children: ReactNode;
    /** render the label as a heading (e.g. "h2") when it titles a section */
    as?: ElementType;
}

export default function Badge({
    children,
    as = "span",
}: BadgeProps) {
    const rotate = useTilt();

    return (
        <span
            className={styles.badgewrapper}
            data-reveal="pop"
            style={{ "--badge-rotate": rotate } as CSSProperties}
        >
        <Squircle className={styles.badge} radius="xs">

            <div>

                <Text
                    as={as}
                    variant="sectionSubtitle"
                    weight="extrabold"
                    style={as === "span" ? undefined : { margin: 0 }}
                >
                    {children}
                </Text>

            </div>

        </Squircle>
        </span>
    );
}