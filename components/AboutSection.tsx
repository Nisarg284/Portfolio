"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { MapPin, Mail, Phone, GraduationCap, Award, Code2, Sparkles, Cpu, Terminal } from "lucide-react";
import ShineBorder from "./ShineBorder";
import AnimatedCounter from "./AnimatedCounter";

gsap.registerPlugin(ScrollTrigger);

const bentoStats = [
    { icon: Code2, value: "480+", label: "LeetCode Solved", color: "#00F0FF" },
    { icon: Award, value: "3+", label: "Production AI Apps", color: "#FF006E" },
    { icon: GraduationCap, value: "7.87", label: "CGPA · CSE B.Tech", color: "#FFD700" },
];

export default function AboutSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                contentRef.current?.querySelectorAll(".bento-item") || [],
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: "power3.out",
                    scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="about" className="relative py-12 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 z-10">
            <div ref={contentRef} className="max-w-6xl mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
                    <p className="bento-item text-[11px] uppercase tracking-[0.3em] text-cyan font-medium mb-3 opacity-0">
                        About Me
                    </p>
                    <h2 className="bento-item text-[clamp(28px,5vw,56px)] font-bold leading-[1.1] tracking-[-0.02em] text-plasma opacity-0">
                        Architecting Intelligence
                    </h2>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                    {/* Card 1: Portrait Image with ShineBorder (Spans 1 col on lg, tall) */}
                    <div className="bento-item lg:col-span-1 md:col-span-1 opacity-0">
                        <ShineBorder borderWidth={2} duration={4} color="var(--color-signal)" className="h-full">
                            <div className="relative aspect-[3/4] md:aspect-auto md:h-full min-h-[300px] rounded-xl overflow-hidden group">
                                <Image
                                    src="/portrait.png"
                                    alt="Nisarg Solanki"
                                    fill
                                    loading="eager"
                                    className="object-cover object-center grayscale hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent opacity-80" />
                                <div className="absolute bottom-4 left-4 right-4">
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] uppercase font-mono tracking-wider bg-void/80 backdrop-blur-md border border-white/10 text-cyan">
                                        <Sparkles className="w-3 h-3" /> Nisarg Solanki
                                    </span>
                                </div>
                            </div>
                        </ShineBorder>
                    </div>

                    {/* Card 2: Main Bio & Statement (Spans 2 cols on md/lg) */}
                    <div className="bento-item md:col-span-2 lg:col-span-2 p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex flex-col justify-between opacity-0 group hover:border-cyan/30 transition-colors">
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-2 h-2 rounded-full bg-cyan animate-ping" />
                                <span className="text-xs uppercase font-mono tracking-widest text-cyan/80">Backend Architect</span>
                            </div>
                            <h3 className="text-xl sm:text-2xl font-semibold text-plasma leading-tight mb-4">
                                Engineering high-concurrency systems & custom RAG AI pipelines.
                            </h3>
                            <p className="text-sm sm:text-base text-plasma/60 leading-relaxed mb-6">
                                Passionate Java Backend Engineer based in Gujarat, India. I build scalable microservice architectures with <span className="text-cyan font-medium">Spring Boot</span> and enterprise AI agents using <span className="text-magenta font-medium">LangChain4j</span> and vector databases like <span className="text-gold font-medium">Qdrant</span>.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-4 pt-4 border-t border-white/5">
                            <div className="flex items-center gap-2 text-xs font-mono text-plasma/60">
                                <MapPin className="w-3.5 h-3.5 text-cyan shrink-0" />
                                <span>Vadodara, India</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs font-mono text-plasma/60">
                                <Mail className="w-3.5 h-3.5 text-cyan shrink-0" />
                                <span className="break-all">nisargsolanki284@gmail.com</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs font-mono text-plasma/60">
                                <Phone className="w-3.5 h-3.5 text-cyan shrink-0" />
                                <span>+91-8160563511</span>
                            </div>
                        </div>
                    </div>

                    {/* Card 3: Core Focus Card (1 col on lg) */}
                    <div className="bento-item md:col-span-1 lg:col-span-1 p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex flex-col justify-between opacity-0 group hover:border-magenta/30 transition-colors">
                        <div>
                            <div className="w-10 h-10 rounded-xl bg-magenta/10 border border-magenta/20 flex items-center justify-center mb-4 text-magenta">
                                <Cpu className="w-5 h-5" />
                            </div>
                            <h4 className="text-lg font-semibold text-plasma mb-2">Specialization</h4>
                            <ul className="space-y-2 text-xs text-plasma/60 font-mono">
                                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-cyan" /> Spring Boot 3 & AI</li>
                                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-magenta" /> Multi-Agent Tool Calls</li>
                                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-gold" /> Vector Embeddings & RAG</li>
                                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Distributed Kafka Event Bus</li>
                            </ul>
                        </div>

                        <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-plasma/40">
                            <span>Status</span>
                            <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Ready to Deploy
                            </span>
                        </div>
                    </div>

                    {/* Stats row across full width or 3 cols */}
                    {bentoStats.map((s) => {
                        const Icon = s.icon;
                        return (
                            <div
                                key={s.label}
                                className="bento-item md:col-span-1 lg:col-span-1 p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-center gap-4 opacity-0 group hover:bg-white/[0.04] transition-all"
                            >
                                <div
                                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                                    style={{ background: `${s.color}12`, border: `1px solid ${s.color}30` }}
                                >
                                    <Icon className="w-6 h-6" style={{ color: s.color }} />
                                </div>
                                <div>
                                    <div className="text-2xl font-bold font-mono text-plasma">
                                        <AnimatedCounter value={s.value} />
                                    </div>
                                    <div className="text-[11px] uppercase tracking-wider text-plasma/40 font-mono">{s.label}</div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
