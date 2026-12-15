"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, Calendar, Building2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
    {
        role: "Java Developer Intern",
        company: "MySphere Infotech",
        period: "Jan 2026 – May 2026",
        points: [
            "Built RESTful APIs in Java and Spring Boot with request validation, centralized exception handling, and layered service components.",
            "Modeled entity relationships and wrote repository queries using Spring Data JPA, Hibernate, and SQL; handled schema changes while maintaining data consistency.",
            "Wrote unit and integration tests with JUnit and Mockito, tested APIs in Postman, coordinated API contracts with frontend engineers, and participated in code reviews and troubleshooting.",
        ],
    },
];

const certifications = [
    "NPTEL – Computer Networks",
    "NPTEL – Theory of Computation",
];

export default function ExperienceSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                contentRef.current?.querySelectorAll(".animate-in") || [],
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.12,
                    ease: "power3.out",
                    scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="experience" className="relative py-12 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 z-10">
            <div ref={contentRef} className="max-w-5xl mx-auto">
                <p className="animate-in text-[11px] uppercase tracking-[0.3em] text-cyan font-medium mb-4 opacity-0">
                    Experience
                </p>
                <h2 className="animate-in text-[clamp(28px,5vw,64px)] font-bold leading-[1.1] tracking-[-0.02em] text-plasma mb-10 sm:mb-16 opacity-0">
                    Journey So Far
                </h2>

                <div className="space-y-8 mb-16">
                    {experiences.map((exp) => (
                        <div
                            key={exp.role}
                            className="animate-in group p-5 sm:p-8 rounded-2xl opacity-0"
                            style={{ background: "rgba(232,228,220,0.02)", border: "1px solid rgba(232,228,220,0.06)" }}
                        >
                            <div className="flex flex-wrap items-center gap-4 mb-4">
                                <Briefcase className="w-5 h-5 text-cyan" />
                                <h3 className="text-xl font-semibold text-plasma">{exp.role}</h3>
                            </div>
                            <div className="flex flex-wrap gap-6 mb-6 text-sm text-plasma/50">
                <span className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-cyan/60" />
                    {exp.company}
                </span>
                                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-cyan/60" />
                                    {exp.period}
                </span>
                            </div>
                            <ul className="space-y-2">
                                {exp.points.map((point, i) => (
                                    <li key={i} className="text-sm text-plasma/60 leading-relaxed flex items-start gap-3">
                                        <span className="w-1 h-1 rounded-full bg-cyan mt-2 shrink-0" />
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="animate-in opacity-0">
                    <h3 className="text-sm uppercase tracking-wider text-plasma/40 mb-6">Certifications</h3>
                    <div className="flex flex-wrap gap-3">
                        {certifications.map((cert) => (
                            <span
                                key={cert}
                                className="text-xs px-4 py-2 rounded-full text-cyan/80"
                                style={{ background: "rgba(0,240,255,0.08)", border: "1px solid rgba(0,240,255,0.15)" }}
                            >
                {cert}
              </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
