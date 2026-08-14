"use client";

import { ReactNode } from "react";

type ShineBorderProps = {
    children: ReactNode;
    className?: string;
    borderWidth?: number;
    duration?: number;
    color?: string;
};

export default function ShineBorder({
    children,
    className = "",
    borderWidth = 3,
    duration = 4,
    color = "var(--color-signal)",
}: ShineBorderProps) {
    return (
        <>
            <style>{`
                @keyframes rotating-beam {
                    0% { transform: translate(-50%, -50%) rotate(0deg); }
                    100% { transform: translate(-50%, -50%) rotate(360deg); }
                }
            `}</style>
            <div
                className={`relative rounded-2xl overflow-hidden ${className}`}
                style={{ padding: `${borderWidth}px` }}
            >
                {/* Animated Conic Beam (meteor effect) */}
                <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
                    <div
                        className="absolute"
                        style={{
                            left: "50%",
                            top: "50%",
                            height: "200%",
                            width: "200%",
                            transformOrigin: "center",
                            animation: `rotating-beam ${duration}s linear infinite`,
                            background: `conic-gradient(from 90deg, transparent 0%, transparent 60%, ${color} 100%)`,
                        }}
                    />
                </div>
                {/* Subtle static border */}
                <div
                    className="absolute inset-0 rounded-2xl pointer-events-none"
                    style={{ border: "1px solid rgba(243,241,236,0.08)", zIndex: 1 }}
                />
                {/* Content Layer */}
                <div
                    className="relative rounded-[calc(1rem-var(--bw))] h-full"
                    style={{
                        "--bw": `${borderWidth}px`,
                        background: "var(--color-void)",
                        zIndex: 10,
                    } as React.CSSProperties}
                >
                    {children}
                </div>
            </div>
        </>
    );
}
