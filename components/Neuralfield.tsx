"use client";

import { useEffect, useRef } from "react";

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    r: number;
    color: string;
}

// three depths of the same jewel-indigo family, plus a rare ink-white spark
const PALETTE = ["91,63,224", "124,92,240", "243,241,236"];
const LINK_DIST = 150;
const MOUSE_RADIUS = 140;

export default function NeuralField() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let particles: Particle[] = [];
        let raf = 0;
        const mouse = { x: -9999, y: -9999 };

        const resize = () => {
            width = canvas.width = canvas.offsetWidth;
            height = canvas.height = canvas.offsetHeight;
            const count = Math.min(85, Math.round((width * height) / 15000));
            particles = Array.from({ length: count }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                r: Math.random() * 1.4 + 0.8,
                color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
            }));
        };

        const onMove = (e: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        };

        const onLeaveWindow = () => {
            mouse.x = -9999;
            mouse.y = -9999;
        };

        const tick = () => {
            raf = requestAnimationFrame(tick);
            ctx.clearRect(0, 0, width, height);

            for (const p of particles) {
                p.x += p.vx;
                p.y += p.vy;

                const dxm = mouse.x - p.x;
                const dym = mouse.y - p.y;
                const distM = Math.hypot(dxm, dym);
                if (distM < MOUSE_RADIUS) {
                    const force = (1 - distM / MOUSE_RADIUS) * 0.015;
                    p.vx += dxm * force * 0.01;
                    p.vy += dym * force * 0.01;
                }

                p.vx *= 0.99;
                p.vy *= 0.99;

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;
                p.x = Math.max(0, Math.min(width, p.x));
                p.y = Math.max(0, Math.min(height, p.y));
            }

            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const a = particles[i];
                    const b = particles[j];
                    const d = Math.hypot(a.x - b.x, a.y - b.y);
                    if (d < LINK_DIST) {
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.strokeStyle = `rgba(${a.color},${(1 - d / LINK_DIST) * 0.12})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }
            }

            for (const p of particles) {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${p.color},0.65)`;
                ctx.shadowColor = `rgba(${p.color},0.5)`;
                ctx.shadowBlur = 4;
                ctx.fill();
            }
            ctx.shadowBlur = 0;
        };

        resize();
        tick();
        window.addEventListener("resize", resize);
        window.addEventListener("mousemove", onMove);
        document.addEventListener("mouseleave", onLeaveWindow);

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("resize", resize);
            window.removeEventListener("mousemove", onMove);
            document.removeEventListener("mouseleave", onLeaveWindow);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
        />
    );
}