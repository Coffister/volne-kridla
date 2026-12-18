import { useCallback, useEffect, useRef, useState } from "react";

import MediaCard from "@/ui/components/MediaCard";

import { media } from "./media";
import styles from "./MediaTrack.module.css";

// A native scroll-snap slider at every width: on desktop two cards fit side by
// side, on mobile one with a peek of the next. Arrows and dots appear only
// once the cards overflow, so with two items desktop looks like a plain row.
// Plain CSS scrolling, so touch scrolling is never intercepted.
export default function MediaTrack() {
    const trackRef = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState(0);
    // scroll positions a card can snap to: on desktop two cards share the
    // view, so the last one never leads and gets no dot of its own
    const [stops, setStops] = useState(0);

    useEffect(() => {
        const el = trackRef.current;
        if (!el) return;

        let raf = 0;

        const update = () => {
            raf = 0;
            const items = Array.from(el.children) as HTMLElement[];
            if (items.length === 0) return;

            const origin = items[0].offsetLeft;
            const maxScroll = el.scrollWidth - el.clientWidth;
            const reachable =
                maxScroll > 2
                    ? items.filter((item) => item.offsetLeft - origin < maxScroll - 2).length + 1
                    : 0;
            setStops(reachable);

            // at the very end the last cards can't reach their snap position
            if (el.scrollLeft >= maxScroll - 2) {
                setActive(reachable - 1);
                return;
            }

            let nearest = 0;
            let best = Infinity;
            items.forEach((item, i) => {
                const distance = Math.abs(item.offsetLeft - origin - el.scrollLeft);
                if (distance < best) {
                    best = distance;
                    nearest = i;
                }
            });
            setActive(nearest);
        };

        const schedule = () => {
            if (!raf) raf = requestAnimationFrame(update);
        };

        update();
        el.addEventListener("scroll", schedule, { passive: true });
        const ro = new ResizeObserver(schedule);
        ro.observe(el);
        return () => {
            el.removeEventListener("scroll", schedule);
            ro.disconnect();
            if (raf) cancelAnimationFrame(raf);
        };
    }, []);

    const goTo = useCallback((index: number) => {
        const el = trackRef.current;
        const items = el ? (Array.from(el.children) as HTMLElement[]) : [];
        const target = items[index];
        if (!el || !target) return;

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.scrollTo({
            left: target.offsetLeft - items[0].offsetLeft,
            behavior: reduceMotion ? "auto" : "smooth",
        });
    }, []);

    return (
        <div className={styles.root}>
            <div ref={trackRef} className={styles.track}>
                {media.map((item) => (
                    <MediaCard key={item.url} {...item} />
                ))}
            </div>

            {stops > 1 && (
                <>
                    {active > 0 && (
                        <button
                            type="button"
                            className={`${styles.arrow} ${styles.prev}`}
                            aria-label="Predchádzajúci"
                            onClick={() => goTo(active - 1)}
                        >
                            <Chevron />
                        </button>
                    )}

                    {active < stops - 1 && (
                        <button
                            type="button"
                            className={`${styles.arrow} ${styles.next}`}
                            aria-label="Ďalší"
                            onClick={() => goTo(active + 1)}
                        >
                            <Chevron />
                        </button>
                    )}

                    <div className={styles.dots}>
                        {media.slice(0, stops).map((item, i) => (
                            <button
                                key={item.url}
                                type="button"
                                className={styles.dot}
                                aria-label={`${i + 1}. z ${stops}`}
                                aria-current={i === active}
                                onClick={() => goTo(i)}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}

// Chunky outlined chevron (points left; the next arrow is mirrored in CSS).
function Chevron() {
    return (
        <svg viewBox="0 0 30 46" width="30" height="46" aria-hidden="true">
            <polyline points="22,7 8,23 22,39" stroke="var(--color-border-primary)" strokeWidth="14" />
            <polyline points="22,7 8,23 22,39" stroke="var(--color-surface-primary)" strokeWidth="6" />
        </svg>
    );
}
