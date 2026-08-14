// // "use client";
// //
// // import { useEffect, useRef } from "react";
// // import gsap from "gsap";
// //
// // export default function HeroSection() {
// //     const titleRef = useRef<HTMLHeadingElement>(null);
// //     const labelRef = useRef<HTMLParagraphElement>(null);
// //     const subtitleRef = useRef<HTMLParagraphElement>(null);
// //     const ctaRef = useRef<HTMLAnchorElement>(null);
// //
// //     useEffect(() => {
// //         const tl = gsap.timeline({ delay: 0.6 });
// //
// //         tl.fromTo(labelRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" })
// //             .fromTo(titleRef.current?.querySelectorAll(".char") || [],
// //                 { opacity: 0, y: 100, rotation: () => gsap.utils.random(-15, 15) },
// //                 { opacity: 1, y: 0, rotation: 0, duration: 1.2, stagger: 0.04, ease: "power3.out" }, "-=0.4")
// //             .fromTo(subtitleRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, "-=0.6")
// //             .fromTo(ctaRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.4");
// //     }, []);
// //
// //     const title = "NISARG";
// //     const chars = title.split("").map((c, i) => (
// //         <span key={i} className="char inline-block" style={{ willChange: "transform" }}>
// //       {c}
// //     </span>
// //     ));
// //
// //     return (
// //         <section className="relative min-h-screen flex flex-col items-center justify-center px-6 z-10">
// //             <p ref={labelRef} className="text-[11px] uppercase tracking-[0.3em] text-cyan font-medium mb-6 opacity-0">
// //                 Creative Developer
// //             </p>
// //
// //             <h1 ref={titleRef} className="text-[clamp(64px,15vw,180px)] font-bold leading-[0.9] tracking-[-0.04em] text-plasma mb-8">
// //                 {chars}
// //             </h1>
// //
// //             <p ref={subtitleRef} className="text-base md:text-lg text-plasma/50 max-w-md text-center leading-relaxed mb-10 opacity-0">
// //                 I build experiences that defy expectations
// //             </p>
// //
// //             <a ref={ctaRef} href="#work" onClick={(e) => { e.preventDefault(); document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" }); }}
// //                className="group relative px-8 py-4 rounded-full text-sm font-medium tracking-wide overflow-hidden opacity-0"
// //                style={{ background: "rgba(0,240,255,0.08)", border: "1px solid rgba(0,240,255,0.25)", backdropFilter: "blur(20px)" }}>
// //                 <span className="relative z-10 text-cyan group-hover:text-void transition-colors duration-300">Explore My Work</span>
// //                 <div className="absolute inset-0 bg-cyan scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
// //             </a>
// //         </section>
// //     );
// // }

"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import ShineBorder from "./ShineBorder";

const codeLines = [
    "import java.util.*;",
    "Intelligence nisarg = new BackendArchitect();",
    "nisarg.addSkill(Spring Boot);",
    "nisarg.addSkill(Spring Ai);",
    "nisarg.addSkill(LangChain4j);",
    "nisarg.build(AI Systems);",
    "// Ready to deploy",
];

const floatingSkills = [
    "Java", "Spring Boot", "LangChain4j", "RAG", "Kafka",
    "Docker", "React", "Next.js", "Qdrant", "MySQL",
];

// Deterministic positions — rounded to integers to avoid float precision mismatch
const orbPositions = floatingSkills.map((_, i) => {
    const angle = (i / floatingSkills.length) * Math.PI * 2;
    const radius = 280 + ((i * 137) % 120);
    return {
        x: Math.round(Math.cos(angle) * radius),
        y: Math.round(Math.sin(angle) * radius),
        duration: 15 + ((i * 53) % 10),
        delay: ((i * 71) % 5),
    };
});

function ScrambleText({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
    const ref = useRef<HTMLSpanElement>(null);
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        let iteration = 0;
        const finalText = text;

        const timeout = setTimeout(() => {
            const interval = setInterval(() => {
                el.innerText = finalText
                    .split("")
                    .map((char, idx) => {
                        if (char === " ") return " ";
                        if (idx < iteration) return finalText[idx];
                        return chars[Math.floor(Math.random() * chars.length)];
                    })
                    .join("");

                iteration += 1 / 4.5;
                if (iteration >= finalText.length) {
                    clearInterval(interval);
                    el.innerText = finalText;
                }
            }, 30);
        }, delay);

        return () => clearTimeout(timeout);
    }, [text, delay]);

    return <span ref={ref} className={className}>{text}</span>;
}

export default function HeroSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const [typedLines, setTypedLines] = useState<string[]>([]);
    const [currentLine, setCurrentLine] = useState(0);
    const [currentChar, setCurrentChar] = useState(0);
    const [showContent, setShowContent] = useState(false);

    useEffect(() => {
        if (currentLine >= codeLines.length) {
            setTimeout(() => setShowContent(true), 400);
            return;
        }
        const line = codeLines[currentLine];
        if (currentChar < line.length) {
            const timer = setTimeout(() => {
                setTypedLines((prev) => {
                    const next = [...prev];
                    next[currentLine] = (next[currentLine] || "") + line[currentChar];
                    return next;
                });
                setCurrentChar((c) => c + 1);
            }, 35);
            return () => clearTimeout(timer);
        } else {
            const timer = setTimeout(() => {
                setCurrentLine((l) => l + 1);
                setCurrentChar(0);
            }, 250);
            return () => clearTimeout(timer);
        }
    }, [currentLine, currentChar]);

    useEffect(() => {
        if (!showContent) return;
        const ctx = gsap.context(() => {
            gsap.fromTo(".hero-name", { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out" });
            gsap.fromTo(".hero-sub", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, delay: 0.3, ease: "power3.out" });
            gsap.fromTo(".hero-cta", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, delay: 0.6, ease: "power3.out" });
            gsap.fromTo(".skill-orb", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, stagger: 0.08, delay: 0.8, ease: "back.out(1.7)" });
        }, sectionRef);
        return () => ctx.revert();
    }, [showContent]);

    const scrollTo = useCallback((id: string) => {
        document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
    }, []);

    return (
        <section ref={sectionRef} className="relative min-h-0 md:min-h-screen flex flex-col items-center justify-start md:justify-center pt-20 md:pt-0 pb-6 md:pb-0 px-4 sm:px-6 z-10 overflow-hidden">
            {/* floatOrb keyframe */}
            <style>{`
                @keyframes floatOrb {
                    0% { transform: translate(0, 0) rotate(0deg); }
                    100% { transform: translate(20px, -30px) rotate(3deg); }
                }
            `}</style>

            {/* Floating Skill Orbs — desktop only */}
            {floatingSkills.map((skill, i) => {
                const pos = orbPositions[i];
                return (
                    <div
                        key={skill}
                        className="skill-orb absolute hidden lg:flex items-center justify-center px-3 py-1.5 rounded-full text-[10px] uppercase tracking-wider font-medium opacity-0"
                        style={{
                            left: `calc(50% + ${pos.x}px)`,
                            top: `calc(50% + ${pos.y}px)`,
                            backgroundColor: "rgba(0,240,255,0.06)",
                            border: "1px solid rgba(0,240,255,0.15)",
                            color: "rgba(0,240,255,0.6)",
                            animation: `floatOrb ${pos.duration}s ease-in-out ${pos.delay}s infinite alternate`,
                        }}
                    >
                        {skill}
                    </div>
                );
            })}

            {/* Terminal Window wrapped in ShineBorder */}
            <div className="mt-2 sm:mt-0 mb-6 sm:mb-10 w-full max-w-xl px-1 sm:px-0">
                <ShineBorder
                    borderWidth={2}
                    duration={3}
                    color="var(--color-signal)"
                    className="w-full"
                >
                    <div
                        className="rounded-xl overflow-hidden"
                        style={{
                            background: "rgba(3, 5, 8, 0.9)",
                            boxShadow: "0 25px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.03)",
                        }}
                    >
                        <div className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 sm:py-3" style={{ borderBottom: "1px solid rgba(232,228,220,0.06)" }}>
                            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full" style={{ background: "#FF5F56" }} />
                            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full" style={{ background: "#FFBD2E" }} />
                            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full" style={{ background: "#27C93F" }} />
                            <span className="ml-2 sm:ml-3 text-[9px] sm:text-[10px] text-plasma/30 uppercase tracking-wider truncate">nisarg.solanki — zsh</span>
                        </div>

                        <div className="px-3 sm:px-5 py-4 sm:py-5 font-mono text-[11px] sm:text-xs md:text-sm leading-relaxed min-h-[140px] sm:min-h-[180px]">
                            {typedLines.map((line, i) => (
                                <div key={i} className="flex">
                                    <span className="text-cyan/50 mr-2 sm:mr-3 select-none shrink-0">{String(i + 1).padStart(2, "0")}</span>
                                    <span className="text-plasma/70 break-all sm:break-normal">
                                      {line}
                                        {i === currentLine && <span className="inline-block w-1.5 sm:w-2 h-3.5 sm:h-4 bg-cyan/60 ml-0.5 animate-pulse" />}
                                    </span>
                                </div>
                            ))}
                            {currentLine >= codeLines.length && (
                                <div className="flex">
                                    <span className="text-cyan/50 mr-2 sm:mr-3 select-none shrink-0">{String(codeLines.length + 1).padStart(2, "0")}</span>
                                    <span className="inline-block w-1.5 sm:w-2 h-3.5 sm:h-4 bg-cyan/60 animate-pulse" />
                                </div>
                            )}
                        </div>
                    </div>
                </ShineBorder>
            </div>

            {showContent && (
                <>
                    <h1 className="hero-name text-center opacity-0">
                        <span className="block text-[clamp(36px,12vw,160px)] font-bold leading-[0.9] tracking-[-0.04em] text-plasma">
                            <ScrambleText text="NISARG" delay={0} />
                        </span>
                        <span className="block text-[clamp(36px,12vw,160px)] font-bold leading-[0.9] tracking-[-0.04em] text-transparent bg-clip-text bg-gradient-to-r from-cyan via-plasma to-magenta">
                            <ScrambleText text="SOLANKI" delay={400} />
                        </span>
                    </h1>

                    <p className="hero-sub mt-4 sm:mt-8 text-sm sm:text-base md:text-lg text-plasma/50 max-w-lg text-center leading-relaxed opacity-0 px-4">
                        Java Backend Developer crafting intelligent systems that scale
                    </p>

                    <div className="hero-cta flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-10 opacity-0 w-full sm:w-auto px-4 sm:px-0">
                        <button
                            onClick={() => scrollTo("#projects")}
                            className="group relative px-8 py-3.5 rounded-full text-sm font-medium tracking-wide overflow-hidden text-center"
                            style={{ background: "rgba(0,240,255,0.08)", border: "1px solid rgba(0,240,255,0.25)" }}
                        >
                            <span className="relative z-10 text-cyan group-hover:text-void transition-colors duration-300">View Projects</span>
                            <div className="absolute inset-0 bg-cyan scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                        </button>
                        <button
                            onClick={() => scrollTo("#contact")}
                            className="px-8 py-3.5 rounded-full text-sm font-medium tracking-wide text-plasma/60 hover:text-plasma transition-colors duration-300 text-center"
                            style={{ border: "1px solid rgba(232,228,220,0.12)" }}
                        >
                            Contact Me
                        </button>
                    </div>
                </>
            )}

            {showContent && (
                <div className="mt-4 sm:mt-6 md:mt-0 md:absolute md:bottom-8 left-1/2 md:-translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
                    <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] text-plasma/30">Scroll</span>
                    <div className="w-px h-6 sm:h-8 bg-gradient-to-b from-cyan/50 to-transparent" />
                </div>
            )}
        </section>
    );
}
