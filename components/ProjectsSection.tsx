"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { ExternalLink, Code2, Cpu, Banknote, UtensilsCrossed } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        id: 1,
        title: "Travel AI Assistant",
        icon: Cpu,
        img: "/project1.jpg",
        tech: ["Java", "Spring Boot", "LangChain4j", "Next.js", "Qdrant", "RAG"],
        desc: "Supervisor multi-agent architecture with 6 specialized tools. Custom RAG pipeline with Hugging Face embeddings and Qdrant vector store. Dynamic API key rotation via JVM proxy.",
        src: "https://github.com/Nisarg284/Travel-Ai-Assistant",
        live: "https://travel-app-frontend-psi-two.vercel.app/",
        color: "#00F0FF",
    },
    {
        id: 2,
        title: "AI Banking Assistant",
        icon: Banknote,
        img: "/project2.jpg",
        tech: ["Spring Boot", "LangChain4j", "React.js", "Qdrant Cloud", "RAG"],
        desc: "AI-powered banking assistant with policy query answering, document comparison, loan eligibility validation, and EMI calculation using multi-step tool orchestration.",
        src: "https://github.com/Nisarg284/Banking-Ai-Assistant",
        live: "https://frontend-banking-ai.vercel.app/",
        color: "#FF006E",
    },
    {
        id: 3,
        title: "Food Ordering Platform",
        icon: UtensilsCrossed,
        img: "/project3.jpg",
        tech: ["Java", "Spring Boot", "Spring Cloud", "MySQL", "Kafka", "JWT"],
        desc: "7-microservice backend (User, Restaurant, Order, Payment, Notification, Gateway, Config). Database-per-Service pattern with JWT RBAC and Resilience4j circuit breakers.",
        src: "https://github.com/Nisarg284",
        live: "https://github.com/Nisarg284",
        color: "#FFD700",
    },
];

export default function ProjectsSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);
    const [hovered, setHovered] = useState<number | null>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const cards = cardsRef.current?.querySelectorAll(".project-card");
            cards?.forEach((card, i) => {
                gsap.fromTo(card, { y: 80, opacity: 0, rotateX: 15 }, {
                    y: 0, opacity: 1, rotateX: 0, duration: 0.9, delay: i * 0.15,
                    ease: "power3.out",
                    scrollTrigger: { trigger: card, start: "top 90%" },
                });
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    const handleMouseMove = (e: React.MouseEvent, id: number) => {
        if (window.innerWidth < 768) return;
        const card = e.currentTarget as HTMLElement;
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(card, { rotateY: x * 20, rotateX: -y * 20, duration: 0.4, ease: "power2.out" });
        setHovered(id);
    };

    const handleMouseLeave = (e: React.MouseEvent) => {
        gsap.to(e.currentTarget, { rotateY: 0, rotateX: 0, duration: 0.6, ease: "elastic.out(1,0.5)" });
        setHovered(null);
    };

    return (
        <section ref={sectionRef} id="projects" className="relative py-12 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 z-10" style={{ perspective: "1200px" }}>
            <div className="max-w-6xl mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
                    <p className="text-[11px] uppercase tracking-[0.3em] text-cyan font-medium mb-3">Portfolio</p>
                    <h2 className="text-[clamp(28px,5vw,56px)] font-bold leading-[1.1] tracking-[-0.02em] text-plasma">
                        Featured Projects
                    </h2>
                </div>

                <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8" style={{ transformStyle: "preserve-3d" }}>
                    {projects.map((p) => (
                        <div
                            key={p.id}
                            className="project-card group relative rounded-2xl overflow-hidden opacity-0 flex flex-col justify-between"
                            style={{
                                transformStyle: "preserve-3d",
                                background: "rgba(232,228,220,0.02)",
                                border: `1px solid ${hovered === p.id ? p.color + "50" : "rgba(232,228,220,0.08)"}`,
                                transition: "border-color 0.5s, transform 0.4s ease-out",
                            }}
                            onMouseMove={(e) => handleMouseMove(e, p.id)}
                            onMouseLeave={handleMouseLeave}
                        >
                            {/* Card Image Banner */}
                            <div className="relative w-full aspect-[16/9] overflow-hidden bg-black/40">
                                <Image
                                    src={p.img}
                                    alt={p.title}
                                    fill
                                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-void via-void/40 to-transparent" />
                                <div
                                    className="absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md border"
                                    style={{ background: "rgba(8,7,10,0.7)", borderColor: `${p.color}40` }}
                                >
                                    <p.icon className="w-4 h-4" style={{ color: p.color }} />
                                </div>
                            </div>

                            {/* Card Content */}
                            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                                <div>
                                    <h3 className="text-xl font-semibold text-plasma mb-2 group-hover:text-cyan transition-colors duration-300">
                                        {p.title}
                                    </h3>
                                    <p className="text-sm text-plasma/60 leading-relaxed mb-6 line-clamp-3">{p.desc}</p>
                                </div>

                                <div>
                                    <div className="flex flex-wrap gap-1.5 mb-6">
                                        {p.tech.map((t) => (
                                            <span
                                                key={t}
                                                className="text-[10px] uppercase font-mono tracking-wider px-2.5 py-1 rounded-full"
                                                style={{ background: p.color + "15", color: p.color + "DD", border: `1px solid ${p.color}25` }}
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                                        <a
                                            href={p.src}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-1.5 text-xs font-mono text-plasma/50 hover:text-cyan transition-colors"
                                        >
                                            <Code2 className="w-3.5 h-3.5" /> Source
                                        </a>
                                        <a
                                            href={p.live}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-1.5 text-xs font-mono text-plasma/50 hover:text-cyan transition-colors"
                                        >
                                            <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Ambient Glow */}
                            <div
                                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                                style={{ boxShadow: `0 0 50px ${p.color}15, inset 0 0 50px ${p.color}05` }}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}