"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const projects = [
    { id: 1, title: "Neural Flow", category: "WebGL Experience", desc: "Real-time neural network visualization", img: "/project1.jpg" },
    { id: 2, title: "Liquid Mind", category: "Interactive Art", desc: "Fluid dynamics simulation interface", img: "/project2.jpg" },
    { id: 3, title: "Void Space", category: "3D Architecture", desc: "Immersive spatial design system", img: "/project3.jpg" },
];

export default function WorkSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);
    const [hovered, setHovered] = useState<number | null>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const cards = cardsRef.current?.querySelectorAll(".project-card");
            cards?.forEach((card, i) => {
                gsap.fromTo(card, { y: 100, opacity: 0, rotateY: i % 2 === 0 ? -15 : 15 }, {
                    y: 0, opacity: 1, rotateY: 0, duration: 1, delay: i * 0.15, ease: "power3.out",
                    scrollTrigger: { trigger: card, start: "top 90%" }
                });
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    const handleMouseMove = (e: React.MouseEvent, id: number) => {
        const card = e.currentTarget as HTMLElement;
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(card, { rotateY: x * 25, rotateX: -y * 25, duration: 0.4, ease: "power2.out" });
        setHovered(id);
    };

    const handleMouseLeave = (e: React.MouseEvent) => {
        gsap.to(e.currentTarget, { rotateY: 0, rotateX: 0, duration: 0.6, ease: "elastic.out(1,0.5)" });
        setHovered(null);
    };

    return (
        <section ref={sectionRef} id="work" className="relative py-32 px-6 md:px-12 z-10" style={{ perspective: "1200px" }}>
            <div className="max-w-6xl mx-auto">
                <p className="text-[11px] uppercase tracking-[0.3em] text-cyan font-medium mb-4">Portfolio</p>
                <h2 className="text-[clamp(40px,6vw,96px)] font-semibold leading-[1] tracking-[-0.02em] text-plasma mb-20">Selected Work</h2>

                <div ref={cardsRef} className="flex flex-col gap-12" style={{ transformStyle: "preserve-3d" }}>
                    {projects.map((p, i) => (
                        <div key={p.id} className="project-card group relative rounded-2xl overflow-hidden opacity-0"
                             style={{ transformStyle: "preserve-3d", transform: `translateZ(${hovered === p.id ? 50 : 0}px)` }}
                             onMouseMove={(e) => handleMouseMove(e, p.id)} onMouseLeave={handleMouseLeave}>
                            <div className={`grid grid-cols-1 ${i % 2 === 0 ? "md:grid-cols-[1.2fr_1fr]" : "md:grid-cols-[1fr_1.2fr]"} gap-0`}>
                                <div className={`relative aspect-[16/10] md:aspect-auto md:min-h-[380px] overflow-hidden ${i % 2 !== 0 ? "md:order-2" : ""}`}>
                                    <Image src={p.img} alt={p.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-void/60 to-transparent" />
                                </div>
                                <div className={`flex flex-col justify-center p-10 md:p-14 ${i % 2 !== 0 ? "md:order-1" : ""}`}
                                     style={{ background: "rgba(232,228,220,0.03)", border: "1px solid rgba(232,228,220,0.06)" }}>
                                    <span className="text-[11px] uppercase tracking-[0.2em] text-cyan mb-3">{p.category}</span>
                                    <h3 className="text-3xl md:text-4xl font-semibold text-plasma mb-4 group-hover:text-cyan transition-colors duration-500">{p.title}</h3>
                                    <p className="text-sm text-plasma/50 leading-relaxed">{p.desc}</p>
                                </div>
                            </div>
                            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                                 style={{ boxShadow: "0 0 60px rgba(0,240,255,0.15), inset 0 0 60px rgba(0,240,255,0.05)" }} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}