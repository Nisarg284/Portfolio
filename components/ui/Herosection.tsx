// "use client";
//
// import { useEffect, useRef, useCallback } from "react";
// import gsap from "gsap";
// import NeuralField from "./Neuralfield";
//
// const tags = [
//     { label: "SPRING BOOT", rotate: -6 },
//     { label: "LANGCHAIN4J", rotate: 4 },
//     { label: "RAG PIPELINES", rotate: -3 },
//     { label: "MULTI-AGENT AI", rotate: 5 },
//     { label: "KAFKA", rotate: -8 },
//     { label: "MICROSERVICES", rotate: 3 },
// ];
//
// function useMagnetic<T extends HTMLElement>(strength = 0.35) {
//     const ref = useRef<T>(null);
//
//     useEffect(() => {
//         const el = ref.current;
//         if (!el) return;
//
//         const onMove = (e: MouseEvent) => {
//             const rect = el.getBoundingClientRect();
//             const x = e.clientX - (rect.left + rect.width / 2);
//             const y = e.clientY - (rect.top + rect.height / 2);
//             gsap.to(el, { x: x * strength, y: y * strength, duration: 0.4, ease: "power3.out" });
//         };
//         const onLeave = () => {
//             gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,0.4)" });
//         };
//
//         el.addEventListener("mousemove", onMove);
//         el.addEventListener("mouseleave", onLeave);
//         return () => {
//             el.removeEventListener("mousemove", onMove);
//             el.removeEventListener("mouseleave", onLeave);
//         };
//     }, [strength]);
//
//     return ref;
// }
//
// export default function HeroSection() {
//     const sectionRef = useRef<HTMLElement>(null);
//     const primaryBtnRef = useMagnetic<HTMLButtonElement>(0.3);
//     const secondaryBtnRef = useMagnetic<HTMLButtonElement>(0.3);
//
//     useEffect(() => {
//         const ctx = gsap.context(() => {
//             const tl = gsap.timeline({ delay: 0.3 });
//             tl.fromTo(
//                 ".hero-eyebrow",
//                 { y: 16, opacity: 0 },
//                 { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
//             )
//                 .fromTo(
//                     ".hero-line-1",
//                     { y: 90, opacity: 0, rotate: -3 },
//                     { y: 0, opacity: 1, rotate: 0, duration: 0.9, ease: "power4.out" },
//                     "-=0.3"
//                 )
//                 .fromTo(
//                     ".hero-line-2",
//                     { y: 90, opacity: 0, rotate: 3 },
//                     { y: 0, opacity: 1, rotate: 0, duration: 0.9, ease: "power4.out" },
//                     "-=0.7"
//                 )
//                 .fromTo(
//                     ".hero-sub",
//                     { y: 30, opacity: 0 },
//                     { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
//                     "-=0.4"
//                 )
//                 .fromTo(
//                     ".hero-tag",
//                     { y: 20, opacity: 0, scale: 0.7 },
//                     { y: 0, opacity: 1, scale: 1, duration: 0.5, stagger: 0.06, ease: "back.out(2.2)" },
//                     "-=0.3"
//                 )
//                 .fromTo(
//                     ".hero-cta",
//                     { y: 20, opacity: 0 },
//                     { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out" },
//                     "-=0.2"
//                 );
//         }, sectionRef);
//         return () => ctx.revert();
//     }, []);
//
//     const scrollTo = useCallback((id: string) => {
//         document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
//     }, []);
//
//     return (
//         <section
//             ref={sectionRef}
//             className="relative min-h-screen flex flex-col items-center justify-center px-6 md:px-12 pt-32 pb-20 overflow-hidden z-10"
//         >
//             <NeuralField />
//
//             <div className="relative z-10 flex flex-col items-center text-center max-w-5xl">
//                 <p className="hero-eyebrow font-mono text-[11px] md:text-xs uppercase tracking-[0.35em] text-lime mb-8 opacity-0 flex items-center gap-3">
//                     <span className="relative flex h-2 w-2">
//                         <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime opacity-60" />
//                         <span className="relative inline-flex rounded-full h-2 w-2 bg-lime" />
//                     </span>
//                     Backend Engineer / AI Systems Builder
//                 </p>
//
//                 <h1 className="font-display leading-[0.85] tracking-[-0.03em] select-none">
//                     <span className="hero-line-1 block font-extrabold text-ink opacity-0 text-[clamp(64px,14vw,190px)]">
//                         NISARG
//                     </span>
//                     <span
//                         className="hero-line-2 block font-extrabold opacity-0 text-[clamp(64px,14vw,190px)]"
//                         style={{ WebkitTextStroke: "2px #8B5CF6", color: "transparent" }}
//                     >
//                         SOLANKI
//                     </span>
//                 </h1>
//
//                 <p className="hero-sub mt-10 text-lg md:text-xl text-ink/60 max-w-xl leading-relaxed opacity-0">
//                     I build backend systems that don&apos;t just serve requests — they reason.
//                     Spring Boot microservices wired into RAG pipelines and multi-agent AI.
//                 </p>
//
//                 <div className="mt-10 flex flex-wrap justify-center gap-3 max-w-lg">
//                     {tags.map((t) => (
//                         <span
//                             key={t.label}
//                             className="hero-tag font-mono text-[10px] uppercase tracking-wider px-4 py-2 rounded-full text-ink/70 opacity-0 hover:text-lime hover:border-lime/40 transition-colors duration-300"
//                             style={{
//                                 transform: `rotate(${t.rotate}deg)`,
//                                 background: "rgba(246,243,255,0.04)",
//                                 border: "1px solid rgba(246,243,255,0.12)",
//                             }}
//                         >
//                             {t.label}
//                         </span>
//                     ))}
//                 </div>
//
//                 <div className="mt-14 flex flex-wrap justify-center gap-5">
//                     <button
//                         ref={primaryBtnRef}
//                         onClick={() => scrollTo("#projects")}
//                         className="hero-cta px-10 py-4 rounded-full font-mono text-xs uppercase tracking-[0.15em] font-medium text-void bg-lime opacity-0"
//                         style={{ boxShadow: "0 0 40px rgba(214,255,61,0.25)", willChange: "transform" }}
//                         data-cursor-hover
//                     >
//                         View Work
//                     </button>
//                     <button
//                         ref={secondaryBtnRef}
//                         onClick={() => scrollTo("#contact")}
//                         className="hero-cta px-10 py-4 rounded-full font-mono text-xs uppercase tracking-[0.15em] font-medium text-ink/70 opacity-0"
//                         style={{ border: "1px solid rgba(246,243,255,0.15)", willChange: "transform" }}
//                         data-cursor-hover
//                     >
//                         Get in Touch
//                     </button>
//                 </div>
//             </div>
//
//             <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10">
//                 <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-ink/30">Scroll</span>
//                 <div className="w-px h-10 bg-gradient-to-b from-violet/60 to-transparent" />
//             </div>
//         </section>
//     );
// }


"use client";

import { useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import NeuralField from "../Neuralfield";
import AuroraBackground from "../AuroraBackground";

const stack = [
    "SPRING BOOT",
    "LANGCHAIN4J",
    "RAG PIPELINES",
    "MULTI-AGENT AI",
    "KAFKA",
    "MICROSERVICES",
    "DOCKER",
    "QDRANT",
];

function useMagnetic<T extends HTMLElement>(strength = 0.25) {
    const ref = useRef<T>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const onMove = (e: MouseEvent) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - (rect.left + rect.width / 2);
            const y = e.clientY - (rect.top + rect.height / 2);
            gsap.to(el, { x: x * strength, y: y * strength, duration: 0.3, ease: "power3.out" });
        };
        const onLeave = () => {
            gsap.to(el, { x: 0, y: 0, duration: 0.4, ease: "power3.out" });
        };

        el.addEventListener("mousemove", onMove);
        el.addEventListener("mouseleave", onLeave);
        return () => {
            el.removeEventListener("mousemove", onMove);
            el.removeEventListener("mouseleave", onLeave);
        };
    }, [strength]);

    return ref;
}

export default function HeroSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const primaryBtnRef = useMagnetic<HTMLButtonElement>(0.2);
    const secondaryBtnRef = useMagnetic<HTMLButtonElement>(0.2);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ delay: 0.3 });
            tl.fromTo(".hero-eyebrow", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power4.out" })
                .fromTo(".hero-line-1", { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power4.out" }, "-=0.25")
                .fromTo(".hero-line-2", { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power4.out" }, "-=0.6")
                .fromTo(".hero-sub", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, "-=0.35")
                .fromTo(".hero-cta", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: "power3.out" }, "-=0.2")
                .fromTo(".hero-ticker", { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power2.out" }, "-=0.1");
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    const scrollTo = useCallback((id: string) => {
        document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative min-h-screen flex flex-col items-center justify-center px-6 md:px-12 pt-32 pb-16 overflow-hidden z-10"
        >
            <NeuralField />

            <div className="relative z-10 flex flex-col items-center text-center max-w-5xl">
                <p className="hero-eyebrow font-mono text-[11px] md:text-xs uppercase tracking-[0.35em] text-signal mb-8 opacity-0 flex items-center gap-3">
                    <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-signal opacity-50" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-signal" />
                    </span>
                    Backend Engineer / AI Systems Builder
                </p>

                <h1 className="font-display leading-[0.88] tracking-[-0.02em] select-none">
                    <span className="hero-line-1 block font-bold text-ink opacity-0 text-[clamp(60px,13vw,175px)]">
                        NISARG
                    </span>
                    <span
                        className="hero-line-2 block font-bold text-signal opacity-0 text-[clamp(60px,13vw,175px)]"
                        style={{ textShadow: "0 0 60px rgba(91,63,224,0.35)" }}
                    >
                        SOLANKI
                    </span>
                </h1>

                <p className="hero-sub mt-10 text-lg md:text-xl text-ink/55 max-w-xl leading-relaxed opacity-0">
                    I build backend systems that don&apos;t just serve requests — they reason.
                    Spring Boot microservices wired into RAG pipelines and multi-agent AI.
                </p>

                <div className="mt-12 flex flex-wrap justify-center gap-4">
                    <button
                        ref={primaryBtnRef}
                        onClick={() => scrollTo("#projects")}
                        className="hero-cta px-9 py-4 rounded-full font-mono text-xs uppercase tracking-[0.15em] font-medium text-ink bg-signal opacity-0"
                        style={{ willChange: "transform" }}
                        data-cursor-hover
                    >
                        View Work
                    </button>
                    <button
                        ref={secondaryBtnRef}
                        onClick={() => scrollTo("#contact")}
                        className="hero-cta px-9 py-4 rounded-full font-mono text-xs uppercase tracking-[0.15em] font-medium text-ink/70 opacity-0"
                        style={{ border: "1px solid rgba(243,241,236,0.15)", willChange: "transform" }}
                        data-cursor-hover
                    >
                        Get in Touch
                    </button>
                </div>
            </div>

            <div
                className="hero-ticker relative z-10 w-full max-w-3xl mt-16 opacity-0 overflow-hidden"
                style={{ borderTop: "1px solid rgba(243,241,236,0.08)", borderBottom: "1px solid rgba(243,241,236,0.08)" }}
            >
                <div className="flex whitespace-nowrap py-3" style={{ animation: "marquee 26s linear infinite" }}>
                    {[...stack, ...stack].map((item, i) => (
                        <span key={i} className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/40 mx-5 flex items-center gap-5">
                            {item}
                            <span className="w-1 h-1 rounded-full bg-ink/20" />
                        </span>
                    ))}
                </div>
            </div>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10">
                <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-ink/30">Scroll</span>
                <div className="w-px h-10 bg-gradient-to-b from-signal/60 to-transparent" />
            </div>
        </section>
    );
}