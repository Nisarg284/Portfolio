"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skills = [
    { name: "Java", level: 85, color: "#E76F00" },
    { name: "Spring Boot", level: 80, color: "#6DB33F" },
    { name: "Microservices", level: 60, color: "#DC382D" },
    { name: "Spring Ai", level: 93, color: "#E8E4DC" },
    { name: "LangChain4j", level: 90, color: "#00F0FF" },
    { name: "Agent Scope", level: 70, color: "#E8E4DC" },
    { name: "RAG", level: 87, color: "#FF006E" },
    { name: "MySQL", level: 75, color: "#00758F" },
    { name: "Kafka", level: 60, color: "#FFD700" },
    { name: "Docker", level: 70, color: "#2496ED" },
    { name: "React.js", level: 60, color: "#61DAFB" },
    { name: "Next.js", level: 55, color: "#E8E4DC" },
    { name: "Qdrant", level: 83, color: "#DC382D" },
    { name: "Git", level: 90, color: "#F05032" },
    { name: "REST APIs", level: 95, color: "#00F0FF" },
];

export default function SkillsConstellation() {
    const sectionRef = useRef<HTMLElement>(null);
    const barsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const bars = barsRef.current?.querySelectorAll(".skill-bar");
            bars?.forEach((bar, i) => {
                const fill = bar.querySelector(".skill-fill");
                gsap.fromTo(fill, { scaleX: 0 }, {
                    scaleX: 1,
                    duration: 1.2,
                    delay: i * 0.08,
                    ease: "power3.out",
                    scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
                });
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="skills" className="relative py-12 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 z-10">
            <div className="max-w-5xl mx-auto">
                <p className="text-[11px] uppercase tracking-[0.3em] text-cyan font-medium mb-4">Technical Arsenal</p>
                <h2 className="text-[clamp(28px,5vw,64px)] font-bold leading-[1.1] tracking-[-0.02em] text-plasma mb-10 sm:mb-16">
                    Skills Constellation
                </h2>

                <div ref={barsRef} className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 sm:gap-x-16 gap-y-5 sm:gap-y-6">
                    {skills.map((s) => (
                        <div key={s.name} className="skill-bar group">
                            <div className="flex justify-between mb-2">
                                <span className="text-sm text-plasma/70 font-medium group-hover:text-cyan transition-colors">{s.name}</span>
                                <span className="text-xs text-plasma/40">{s.level}%</span>
                            </div>
                            <div className="h-1 rounded-full overflow-hidden" style={{ background: "rgba(232,228,220,0.06)" }}>
                                <div
                                    className="skill-fill h-full rounded-full origin-left"
                                    style={{
                                        width: `${s.level}%`,
                                        background: `linear-gradient(90deg, ${s.color}80, ${s.color})`,
                                        boxShadow: `0 0 10px ${s.color}40`,
                                    }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
