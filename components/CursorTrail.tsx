"use client";

import { useEffect, useRef } from "react";

interface Point {
    x: number;
    y: number;
    age: number;
    speed: number;
}

export default function CursorTrail() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d")!;
        if (!ctx) return;

        let W = window.innerWidth;
        let H = window.innerHeight;
        canvas.width = W;
        canvas.height = H;

        const points: Point[] = [];
        const MAX_POINTS = 80;
        let mx = W / 2;
        let my = H / 2;
        let pmx = mx;
        let pmy = my;

        const onMove = (e: MouseEvent) => {
            pmx = mx;
            pmy = my;
            mx = e.clientX;
            my = e.clientY;
            const speed = Math.hypot(mx - pmx, my - pmy);
            points.push({ x: mx, y: my, age: 0, speed });
            if (points.length > MAX_POINTS) points.shift();
        };

        window.addEventListener("mousemove", onMove);

        let raf: number;
        function draw() {
            raf = requestAnimationFrame(draw);
            ctx.clearRect(0, 0, W, H);

            if (points.length < 2) return;

            for (let i = 1; i < points.length; i++) {
                const p = points[i];
                const prev = points[i - 1];
                p.age += 1;

                const life = 1 - p.age / MAX_POINTS;
                if (life <= 0) continue;

                const speedNorm = Math.min(p.speed / 30, 1);
                const r = Math.floor(speedNorm * 255 + (1 - speedNorm) * 0);
                const g = Math.floor(speedNorm * 0 + (1 - speedNorm) * 240);
                const b = Math.floor(speedNorm * 110 + (1 - speedNorm) * 255);
                const color = `rgb(${r},${g},${b})`;

                ctx.beginPath();
                ctx.moveTo(prev.x, prev.y);
                ctx.lineTo(p.x, p.y);
                ctx.strokeStyle = color;
                ctx.lineWidth = life * 6 + 1;
                ctx.lineCap = "round";
                ctx.shadowColor = color;
                ctx.shadowBlur = life * 20;
                ctx.globalAlpha = life * 0.8;
                ctx.stroke();
            }

            ctx.globalAlpha = 1;
            ctx.shadowBlur = 0;

            while (points.length > 0 && points[0].age > MAX_POINTS) {
                points.shift();
            }
        }

        draw();

        const onResize = () => {
            W = window.innerWidth;
            H = window.innerHeight;
            canvas.width = W;
            canvas.height = H;
        };
        window.addEventListener("resize", onResize);

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("resize", onResize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                zIndex: 9998,
                pointerEvents: "none",
            }}
        />
    );
}

//
// "use client";
//
// import { useEffect, useRef } from "react";
//
// interface Point {
//     x: number;
//     y: number;
//     age: number;
//     speed: number;
// }
//
// export default function CursorTrail() {
//     const canvasRef = useRef<HTMLCanvasElement>(null);
//
//     useEffect(() => {
//         const canvas = canvasRef.current;
//         if (!canvas) return;
//         const ctx = canvas.getContext("2d")!;
//         if (!ctx) return;
//
//         let W = window.innerWidth;
//         let H = window.innerHeight;
//         canvas.width = W;
//         canvas.height = H;
//
//         const points: Point[] = [];
//         const MAX_POINTS = 60;
//         let mx = W / 2;
//         let my = H / 2;
//         let pmx = mx;
//         let pmy = my;
//
//         const onMove = (e: MouseEvent) => {
//             pmx = mx;
//             pmy = my;
//             mx = e.clientX;
//             my = e.clientY;
//             const speed = Math.hypot(mx - pmx, my - pmy);
//             points.push({ x: mx, y: my, age: 0, speed });
//             if (points.length > MAX_POINTS) points.shift();
//         };
//         window.addEventListener("mousemove", onMove);
//
//         let raf: number;
//         function draw() {
//             raf = requestAnimationFrame(draw);
//             ctx.clearRect(0, 0, W, H);
//
//             if (points.length < 2) return;
//
//             for (let i = 1; i < points.length; i++) {
//                 const p = points[i];
//                 const prev = points[i - 1];
//                 p.age += 1;
//
//                 const life = 1 - p.age / MAX_POINTS;
//                 if (life <= 0) continue;
//
//                 const speedNorm = Math.min(p.speed / 25, 1);
//                 const r = Math.floor(speedNorm * 255 + (1 - speedNorm) * 0);
//                 const g = Math.floor(speedNorm * 0 + (1 - speedNorm) * 240);
//                 const b = Math.floor(speedNorm * 110 + (1 - speedNorm) * 255);
//                 const color = `rgb(${r},${g},${b})`;
//
//                 ctx.beginPath();
//                 ctx.moveTo(prev.x, prev.y);
//                 ctx.lineTo(p.x, p.y);
//                 ctx.strokeStyle = color;
//                 ctx.lineWidth = life * 5 + 0.5;
//                 ctx.lineCap = "round";
//                 ctx.shadowColor = color;
//                 ctx.shadowBlur = life * 15;
//                 ctx.globalAlpha = life * 0.7;
//                 ctx.stroke();
//             }
//
//             ctx.globalAlpha = 1;
//             ctx.shadowBlur = 0;
//
//             while (points.length > 0 && points[0].age > MAX_POINTS) {
//                 points.shift();
//             }
//         }
//
//         draw();
//
//         const onResize = () => {
//             W = window.innerWidth;
//             H = window.innerHeight;
//             canvas.width = W;
//             canvas.height = H;
//         };
//         window.addEventListener("resize", onResize);
//
//         return () => {
//             cancelAnimationFrame(raf);
//             window.removeEventListener("mousemove", onMove);
//             window.removeEventListener("resize", onResize);
//         };
//     }, []);
//
//     return (
//         <canvas
//             ref={canvasRef}
//             style={{
//                 position: "fixed",
//                 top: 0,
//                 left: 0,
//                 width: "100%",
//                 height: "100%",
//                 zIndex: 9998,
//                 pointerEvents: "none",
//             }}
//         />
//     );
// }
