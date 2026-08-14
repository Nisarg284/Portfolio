"use client";

import {
    Cpu,
    Database,
    Layers,
    Server,
    Boxes,
    Cloud,
    Terminal,
    Code2,
    Workflow,
    Zap,
} from "lucide-react";

const techItems = [
    { name: "Java 25", icon: Code2, color: "#ED8B00" },
    { name: "Spring Boot", icon: Server, color: "#6DB33F" },
    { name: "Microservices", icon: Boxes, color: "#2496ED" },
    { name: "Spring AI", icon: Cpu, color: "#00F0FF" },
    { name: "LangChain4j", icon: Workflow, color: "#FF006E" },
    { name: "Kafka", icon: Layers, color: "#231F20" },
    { name: "Qdrant Vector DB", icon: Database, color: "#DC2626" },
    { name: "Docker", icon: Boxes, color: "#2496ED" },
    { name: "Next.js 16", icon: Cloud, color: "#FFFFFF" },
    { name: "MySQL", icon: Database, color: "#4479A1" },
    { name: "REST APIs", icon: Terminal, color: "#10B981" },
    { name: "RAG Architecture", icon: Zap, color: "#FFD700" },
    { name: "Agent Scope", icon: Cpu, color: "#00F0FF" },
];

export default function TechMarquee() {
    // Duplicate array to ensure smooth seamless scrolling loop
    const items = [...techItems, ...techItems];

    return (
        <div className="relative py-8 overflow-hidden z-10 border-y border-white/5 bg-void/50 backdrop-blur-md">
            <style>{`
                @keyframes marqueeScroll {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-marquee {
                    display: flex;
                    width: max-content;
                    animation: marqueeScroll 30s linear infinite;
                }
                .animate-marquee:hover {
                    animation-play-state: paused;
                }
            `}</style>

            {/* Gradient Fades on edges */}
            <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-void to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-void to-transparent z-10 pointer-events-none" />

            <div className="animate-marquee gap-6 sm:gap-10">
                {items.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                        <div
                            key={idx}
                            className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] transition-colors group cursor-default"
                        >
                            <Icon
                                className="w-4 h-4 transition-transform group-hover:scale-110"
                                style={{ color: item.color }}
                            />
                            <span className="text-xs uppercase tracking-wider font-mono text-plasma/70 group-hover:text-plasma transition-colors whitespace-nowrap">
                                {item.name}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
