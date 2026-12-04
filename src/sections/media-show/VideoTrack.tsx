import { useCallback, useEffect, useRef, useState } from "react";
import { CaretRight } from "@phosphor-icons/react";

import YouTubeCard, { videoList } from "@/ui/components/YouTubeCard";

import styles from "./VideoTrack.module.css";

// Desktop/tablet: a centred grid. Mobile (<= 768px): a native scroll-snap
// slider with a peek of the next card, an arrow and pagination dots.
// The slider is plain CSS scrolling, so touch scrolling is never intercepted.
export default function VideoTrack() {
    const trackRef = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState(0);
    const count = videoList.length;

    useEffect(() => {
        const el = trackRef.current;
        if (!el) return;

        let raf = 0;

        const update = () => {
            raf = 0;
            const items = Array.from(el.children) as HTMLElement[];
            if (items.length === 0) return;

            // at the very end the last card can't reach the snap position
            if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 2) {
                setActive(items.length - 1);
                return;
            }

            const origin = items[0].offsetLeft;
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

        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update);
        };

        update();
        el.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            el.removeEventListener("scroll", onScroll);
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
                {videoList.map((video) => (
                    <YouTubeCard key={video.url} {...video} />
                ))}
            </div>

            {count > 1 && (
                <>
                    {active < count - 1 && (
                        <button
                            type="button"
                            className={styles.arrow}
                            aria-label="Ďalšie video"
                            onClick={() => goTo(active + 1)}
                        >
                            <CaretRight size={18} weight="bold" aria-hidden="true" />
                        </button>
                    )}

                    <div className={styles.dots}>
                        {videoList.map((video, i) => (
                            <button
                                key={video.url}
                                type="button"
                                className={styles.dot}
                                aria-label={`Video ${i + 1} z ${count}`}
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