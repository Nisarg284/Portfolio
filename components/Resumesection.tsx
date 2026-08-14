"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { Download, ExternalLink, FileText } from "lucide-react";
import ShineBorder from "./ShineBorder";
import AnimatedCounter from "./AnimatedCounter";

gsap.registerPlugin(ScrollTrigger);

const stats = [
    { value: "7.87", label: "CGPA · B.Tech CSE" },
    { value: "480+", label: "LeetCode Solved" },
    { value: "Open", label: "Available for Opportunities", live: true },
];

const RESUME_PATH = "/resume.pdf";
const PREVIEW_PATH = "/resume.png";

export default function ResumeSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const cardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                contentRef.current?.querySelectorAll(".animate-in") || [],
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: "power3.out",
                    scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    const handleMouseMove = (e: React.MouseEvent) => {
        const card = cardRef.current;
        if (!card) return;
        // Only apply tilt on desktop
        if (window.innerWidth < 768) return;
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(card, { rotateY: x * 8, rotateX: -y * 8, duration: 0.5, ease: "power3.out" });
    };

    const handleMouseLeave = () => {
        if (cardRef.current) {
            gsap.to(cardRef.current, { rotateY: 0, rotateX: 0, duration: 0.6, ease: "power3.out" });
        }
    };

    return (
        <section
            ref={sectionRef}
            id="resume"
            className="relative py-12 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 z-10"
            style={{ perspective: "1400px" }}
        >
            <div
                ref={contentRef}
                className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_0.85fr] gap-10 sm:gap-16 items-center"
            >
                <div>
                    <p className="animate-in font-mono text-[11px] uppercase tracking-[0.3em] text-signal mb-4 sm:mb-6 opacity-0">
                        Resume
                    </p>
                    <h2 className="animate-in font-display text-[clamp(28px,5vw,64px)] font-bold leading-[1.1] tracking-[-0.02em] text-ink mb-6 sm:mb-8 opacity-0">
                        On Paper
                    </h2>
                    <p className="animate-in text-base sm:text-lg text-ink/55 leading-relaxed max-w-lg mb-8 sm:mb-12 opacity-0">
                        Everything above, condensed to one page. Preview it inline or take a copy with you.
                    </p>

                    {/* Stats grid: 1 col on very small, 3 cols on sm+ */}
                    <div className="animate-in grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-8 sm:mb-12 opacity-0">
                        {stats.map((s) => (
                            <div
                                key={s.label}
                                className="p-3 sm:p-4 rounded-2xl"
                                style={{ background: "rgba(243,241,236,0.03)", border: "1px solid rgba(243,241,236,0.06)" }}
                            >
                                <div className="flex items-center gap-2 mb-1">
                                    {s.live && (
                                        <span className="relative flex h-1.5 w-1.5">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-signal opacity-50" />
                                            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-signal" />
                                        </span>
                                    )}
                                    <div className="text-xl sm:text-2xl font-bold font-mono text-ink">
                                        <AnimatedCounter value={s.value} />
                                    </div>
                                </div>
                                <div className="text-[10px] uppercase tracking-wider text-ink/40 leading-tight font-mono">
                                    {s.label}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* CTA Buttons: stack on mobile */}
                    <div className="animate-in flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 opacity-0">
                        <a
                            href={RESUME_PATH}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-mono text-xs uppercase tracking-[0.15em] font-medium text-ink bg-signal text-center"
                            data-cursor-hover
                        >
                            <ExternalLink className="w-4 h-4" />
                            Open Full View
                        </a>
                        <a
                            href={RESUME_PATH}
                            download="Nisarg-Solanki-Resume.pdf"
                            className="inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-mono text-xs uppercase tracking-[0.15em] font-medium text-ink/70 text-center"
                            style={{ border: "1px solid rgba(243,241,236,0.15)" }}
                            data-cursor-hover
                        >
                            <Download className="w-4 h-4" />
                            Download PDF
                        </a>
                    </div>
                </div>

                {/* Resume preview image wrapped in ShineBorder */}
                <a
                    href={RESUME_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="animate-in group relative block opacity-0"
                    style={{ transformStyle: "preserve-3d" }}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    data-cursor-hover
                >
                    {/* Stacked card shadows */}
                    <div
                        className="absolute inset-0 rounded-2xl translate-x-3 translate-y-3 -z-10 hidden sm:block"
                        style={{ background: "rgba(243,241,236,0.02)", border: "1px solid rgba(243,241,236,0.05)" }}
                    />
                    <div
                        className="absolute inset-0 rounded-2xl translate-x-6 translate-y-6 -z-20 hidden sm:block"
                        style={{ background: "rgba(243,241,236,0.015)", border: "1px solid rgba(243,241,236,0.04)" }}
                    />

                    <ShineBorder
                        borderWidth={2}
                        duration={4}
                        color="var(--color-signal)"
                        className="w-full"
                    >
                        <div
                            ref={cardRef}
                            className="relative rounded-xl overflow-hidden mx-auto"
                            style={{
                                transformStyle: "preserve-3d",
                                aspectRatio: "1600 / 2263",
                                maxWidth: "420px",
                                background: "var(--color-panel)",
                                boxShadow: "0 30px 80px rgba(0,0,0,0.5), 0 0 60px rgba(91,63,224,0.08)",
                            }}
                        >
                            <span
                                className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-ink/60 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full"
                                style={{
                                    background: "rgba(8,7,10,0.6)",
                                    border: "1px solid rgba(243,241,236,0.12)",
                                    backdropFilter: "blur(8px)",
                                }}
                            >
                                <FileText className="w-3 h-3" />
                                PDF
                            </span>

                            <Image
                                src={PREVIEW_PATH}
                                alt="Nisarg Solanki resume preview"
                                fill
                                className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                                sizes="(max-width: 768px) 90vw, 420px"
                            />

                            <div
                                className="absolute inset-0 z-10 flex items-end justify-center pb-6 sm:pb-8 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                                style={{
                                    background:
                                        "linear-gradient(to top, rgba(8,7,10,0.85) 0%, rgba(8,7,10,0.1) 45%, transparent 70%)",
                                }}
                            >
                                <span className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-mono text-xs uppercase tracking-wider text-ink bg-signal">
                                    <ExternalLink className="w-4 h-4" />
                                    Open Full Resume
                                </span>
                            </div>
                        </div>
                    </ShineBorder>
                </a>
            </div>
        </section>
    );
}