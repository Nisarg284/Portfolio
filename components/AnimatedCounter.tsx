"use client";

import { useEffect, useState, useRef } from "react";

interface AnimatedCounterProps {
    value: string;
    duration?: number;
}

export default function AnimatedCounter({ value, duration = 1.5 }: AnimatedCounterProps) {
    const [displayValue, setDisplayValue] = useState("0");
    const ref = useRef<HTMLSpanElement>(null);
    const hasAnimated = useRef(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        // Extract numeric part and prefix/suffix (e.g. "480+" -> number: 480, suffix: "+", "7.87" -> 7.87)
        const numericMatch = value.match(/[\d.]+/);
        if (!numericMatch) {
            setDisplayValue(value);
            return;
        }

        const targetNum = parseFloat(numericMatch[0]);
        const isFloat = numericMatch[0].includes(".");
        const prefix = value.slice(0, numericMatch.index);
        const suffix = value.slice((numericMatch.index || 0) + numericMatch[0].length);

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasAnimated.current) {
                    hasAnimated.current = true;

                    let startTimestamp: number | null = null;
                    const step = (timestamp: number) => {
                        if (!startTimestamp) startTimestamp = timestamp;
                        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);

                        // Ease out cubic
                        const easeOutProgress = 1 - Math.pow(1 - progress, 3);
                        const currentNum = easeOutProgress * targetNum;

                        const formatted = isFloat
                            ? currentNum.toFixed(2)
                            : Math.floor(currentNum).toString();

                        setDisplayValue(`${prefix}${formatted}${suffix}`);

                        if (progress < 1) {
                            window.requestAnimationFrame(step);
                        }
                    };

                    window.requestAnimationFrame(step);
                }
            },
            { threshold: 0.2 }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [value, duration]);

    return <span ref={ref}>{displayValue}</span>;
}
