"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const cursorDotRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        const dot = cursorDotRef.current;
        if (!cursor || !dot) return;

        const onMouseMove = (e: MouseEvent) => {
            gsap.to(cursor, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.08,
                ease: "power2.out",
            });
            gsap.to(dot, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.02,
                ease: "none",
            });
        };

        const onMouseEnterInteractive = () => {
            gsap.to(cursor, {
                scale: 2.5,
                backgroundColor: "rgba(59, 108, 255, 0.15)",
                borderColor: "rgba(59, 108, 255, 0.5)",
                duration: 0.3,
                ease: "power2.out",
            });
        };

        const onMouseLeaveInteractive = () => {
            gsap.to(cursor, {
                scale: 1,
                backgroundColor: "transparent",
                borderColor: "rgba(59, 108, 255, 0.8)",
                duration: 0.3,
                ease: "power2.out",
            });
        };

        window.addEventListener("mousemove", onMouseMove);

        const interactiveElements = document.querySelectorAll("a, button, [data-cursor-hover]");
        interactiveElements.forEach((el) => {
            el.addEventListener("mouseenter", onMouseEnterInteractive);
            el.addEventListener("mouseleave", onMouseLeaveInteractive);
        });

        return () => {
            window.removeEventListener("mousemove", onMouseMove);
            interactiveElements.forEach((el) => {
                el.removeEventListener("mouseenter", onMouseEnterInteractive);
                el.removeEventListener("mouseleave", onMouseLeaveInteractive);
            });
        };
    }, []);

    return (
        <>
            <div
                ref={cursorRef}
                className="fixed top-0 left-0 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-electric/80 hidden md:block"
                style={{ willChange: "transform" }}
            />
            <div
                ref={cursorDotRef}
                className="fixed top-0 left-0 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-electric hidden md:block"
                style={{ willChange: "transform" }}
            />
        </>
    );
}