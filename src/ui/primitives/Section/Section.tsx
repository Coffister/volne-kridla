import type { CSSProperties, ElementType, ReactNode } from "react";
import { forwardRef } from "react";

import styles from "./Section.module.css";

interface SectionProps {
    children: ReactNode;

    className?: string;
    style?: CSSProperties;

    id?: string;
    as?: ElementType;
}

const Section = forwardRef<HTMLElement, SectionProps>(function Section({
    children,
    className,
    style,
    id,
    as: Component = "section",
}, ref) {
    return (
        <Component
            ref={ref}
            id={id}
            className={`${styles.section} ${className ?? ""}`}
            style={style}
        >
            {children}
        </Component>
    );
});

export default Section;