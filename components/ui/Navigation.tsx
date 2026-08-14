// // "use client";
// //
// // import { useEffect, useRef } from "react";
// // import gsap from "gsap";
// //
// // const links = [
// //     { label: "Projects", href: "#projects" },
// //     { label: "Skills", href: "#skills" },
// //     { label: "Experience", href: "#experience" },
// //     { label: "Contact", href: "#contact" },
// // ];
// //
// // export default function Navigation() {
// //     const navRef = useRef<HTMLElement>(null);
// //     const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
// //
// //     useEffect(() => {
// //         gsap.fromTo(
// //             navRef.current,
// //             { y: -30, opacity: 0 },
// //             { y: 0, opacity: 1, duration: 1, delay: 0.3, ease: "power3.out" }
// //         );
// //     }, []);
// //
// //     useEffect(() => {
// //         const onMove = (e: MouseEvent) => {
// //             itemRefs.current.forEach((el) => {
// //                 if (!el) return;
// //                 const rect = el.getBoundingClientRect();
// //                 const cx = rect.left + rect.width / 2;
// //                 const cy = rect.top + rect.height / 2;
// //                 const dx = e.clientX - cx;
// //                 const dy = e.clientY - cy;
// //                 const dist = Math.sqrt(dx * dx + dy * dy);
// //                 const maxDist = 100;
// //                 if (dist < maxDist) {
// //                     const force = (1 - dist / maxDist) * 0.3;
// //                     el.style.transform = `translate(${dx * force}px, ${dy * force}px)`;
// //                 } else {
// //                     el.style.transform = "translate(0,0)";
// //                 }
// //             });
// //         };
// //
// //         const onLeave = () => {
// //             itemRefs.current.forEach((el) => {
// //                 if (el) gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,0.5)" });
// //             });
// //         };
// //
// //         window.addEventListener("mousemove", onMove);
// //         document.addEventListener("mouseleave", onLeave);
// //         return () => {
// //             window.removeEventListener("mousemove", onMove);
// //             document.removeEventListener("mouseleave", onLeave);
// //         };
// //     }, []);
// //
// //     const scrollTo = (e: React.MouseEvent, id: string) => {
// //         e.preventDefault();
// //         document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
// //     };
// //
// //     return (
// //         <nav
// //             ref={navRef}
// //             className="fixed top-0 left-0 right-0 z-[100] px-6 md:px-12 py-5 flex items-center justify-between opacity-0"
// //         >
// //             <a
// //                 href="#"
// //                 onClick={(e) => {
// //                     e.preventDefault();
// //                     window.scrollTo({ top: 0, behavior: "smooth" });
// //                 }}
// //                 className="text-base font-bold tracking-tight text-plasma"
// //             >
// //                 NISARG
// //             </a>
// //
// //             <div
// //                 className="hidden md:flex items-center gap-1 rounded-full px-2 py-2"
// //                 style={{
// //                     background: "rgba(232,228,220,0.04)",
// //                     border: "1px solid rgba(232,228,220,0.08)",
// //                     backdropFilter: "blur(20px)",
// //                     boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05), 0 10px 30px rgba(0,0,0,0.25)",
// //                 }}
// //             >
// //                 {links.map((link, i) => (
// //                     <a
// //                         key={link.label}
// //                         ref={(el) => { itemRefs.current[i] = el; }}
// //                         href={link.href}
// //                         onClick={(e) => scrollTo(e, link.href)}
// //                         className="group relative px-4 py-2 rounded-full text-xs uppercase tracking-[0.15em] text-plasma/60 hover:text-plasma transition-colors duration-300"
// //                         style={{ willChange: "transform" }}
// //                     >
// //                         {link.label}
// //                         <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-prism-gold opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300" />
// //                     </a>
// //                 ))}
// //             </div>
// //
// //             <div
// //                 className="hidden md:flex items-center gap-2 rounded-full px-4 py-2"
// //                 style={{
// //                     background: "rgba(232,228,220,0.03)",
// //                     border: "1px solid rgba(232,228,220,0.07)",
// //                     backdropFilter: "blur(20px)",
// //                 }}
// //             >
// //                 <span className="relative flex h-1.5 w-1.5">
// //                     <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-prism-gold opacity-60" />
// //                     <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-prism-gold" />
// //                 </span>
// //                 <span className="text-[10px] uppercase tracking-[0.15em] text-plasma/40">Available</span>
// //             </div>
// //         </nav>
// //     );
// // }
//
// "use client";
//
// import { useEffect, useRef, useState } from "react";
// import gsap from "gsap";
//
// const links = [
//     { label: "Projects", href: "#projects" },
//     { label: "Skills", href: "#skills" },
//     { label: "Experience", href: "#experience" },
//     { label: "Contact", href: "#contact" },
// ];
//
// export default function Navigation() {
//     const navRef = useRef<HTMLElement>(null);
//     const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
//     const [condensed, setCondensed] = useState(false);
//
//     useEffect(() => {
//         gsap.fromTo(
//             navRef.current,
//             { y: -40, opacity: 0 },
//             { y: 0, opacity: 1, duration: 1, delay: 0.5, ease: "power3.out" }
//         );
//     }, []);
//
//     useEffect(() => {
//         const onScroll = () => setCondensed(window.scrollY > 60);
//         window.addEventListener("scroll", onScroll, { passive: true });
//         return () => window.removeEventListener("scroll", onScroll);
//     }, []);
//
//     useEffect(() => {
//         const onMove = (e: MouseEvent) => {
//             itemRefs.current.forEach((el) => {
//                 if (!el) return;
//                 const rect = el.getBoundingClientRect();
//                 const cx = rect.left + rect.width / 2;
//                 const cy = rect.top + rect.height / 2;
//                 const dx = e.clientX - cx;
//                 const dy = e.clientY - cy;
//                 const dist = Math.hypot(dx, dy);
//                 const maxDist = 90;
//                 if (dist < maxDist) {
//                     const force = (1 - dist / maxDist) * 0.4;
//                     el.style.transform = `translate(${dx * force}px, ${dy * force}px)`;
//                 } else {
//                     el.style.transform = "translate(0,0)";
//                 }
//             });
//         };
//         const onLeave = () => {
//             itemRefs.current.forEach((el) => {
//                 if (el) gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,0.5)" });
//             });
//         };
//
//         window.addEventListener("mousemove", onMove);
//         document.addEventListener("mouseleave", onLeave);
//         return () => {
//             window.removeEventListener("mousemove", onMove);
//             document.removeEventListener("mouseleave", onLeave);
//         };
//     }, []);
//
//     const scrollTo = (e: React.MouseEvent, id: string) => {
//         e.preventDefault();
//         document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
//     };
//
//     return (
//         <nav ref={navRef} className="fixed top-5 left-1/2 -translate-x-1/2 z-[100] opacity-0">
//             <div
//                 className={`flex items-center gap-8 rounded-full transition-all duration-500 ${
//                     condensed ? "px-6 py-3" : "px-8 py-4"
//                 }`}
//                 style={{
//                     background: condensed ? "rgba(20,11,46,0.7)" : "rgba(20,11,46,0.3)",
//                     border: "1px solid rgba(246,243,255,0.1)",
//                     backdropFilter: "blur(20px)",
//                     boxShadow: condensed ? "0 10px 40px rgba(0,0,0,0.4)" : "none",
//                 }}
//             >
//                 <a
//                     href="#"
//                     onClick={(e) => {
//                         e.preventDefault();
//                         window.scrollTo({ top: 0, behavior: "smooth" });
//                     }}
//                     className="font-display font-bold text-ink text-sm tracking-tight pr-5"
//                     style={{ borderRight: "1px solid rgba(246,243,255,0.15)" }}
//                     data-cursor-hover
//                 >
//                     N<span className="text-lime">.</span>
//                 </a>
//
//                 <div className="hidden md:flex items-center gap-7">
//                     {links.map((link, i) => (
//                         <a
//                             key={link.label}
//                             ref={(el) => {
//                                 itemRefs.current[i] = el;
//                             }}
//                             href={link.href}
//                             onClick={(e) => scrollTo(e, link.href)}
//                             className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink/60 hover:text-lime transition-colors duration-300"
//                             style={{ willChange: "transform" }}
//                             data-cursor-hover
//                         >
//                             {link.label}
//                         </a>
//                     ))}
//                 </div>
//
//                 <a
//                     href="#contact"
//                     onClick={(e) => scrollTo(e, "#contact")}
//                     className="hidden md:inline-flex items-center px-4 py-2 rounded-full font-mono text-[10px] uppercase tracking-wider text-void bg-lime"
//                     data-cursor-hover
//                 >
//                     Let&apos;s Talk
//                 </a>
//             </div>
//         </nav>
//     );
// }


"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const links = [
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
];

export default function Navigation() {
    const navRef = useRef<HTMLElement>(null);
    const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
    const [condensed, setCondensed] = useState(false);
    const [visible, setVisible] = useState(true);
    const lastScrollY = useRef(0);

    useEffect(() => {
        gsap.fromTo(
            navRef.current,
            { y: -32, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, delay: 0.5, ease: "power4.out" }
        );
    }, []);

    useEffect(() => {
        const onScroll = () => {
            const currentScrollY = window.scrollY;
            setCondensed(currentScrollY > 60);

            if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
                setVisible(false);
            } else {
                setVisible(true);
            }
            lastScrollY.current = currentScrollY;
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const onMove = (e: MouseEvent) => {
            itemRefs.current.forEach((el) => {
                if (!el) return;
                const rect = el.getBoundingClientRect();
                const cx = rect.left + rect.width / 2;
                const cy = rect.top + rect.height / 2;
                const dx = e.clientX - cx;
                const dy = e.clientY - cy;
                const dist = Math.hypot(dx, dy);
                const maxDist = 80;
                if (dist < maxDist) {
                    const force = (1 - dist / maxDist) * 0.3;
                    el.style.transform = `translate(${dx * force}px, ${dy * force}px)`;
                } else {
                    el.style.transform = "translate(0,0)";
                }
            });
        };
        const onLeave = () => {
            itemRefs.current.forEach((el) => {
                if (el) gsap.to(el, { x: 0, y: 0, duration: 0.4, ease: "power3.out" });
            });
        };
        window.addEventListener("mousemove", onMove);
        document.addEventListener("mouseleave", onLeave);
        return () => {
            window.removeEventListener("mousemove", onMove);
            document.removeEventListener("mouseleave", onLeave);
        };
    }, []);

    const scrollTo = (e: React.MouseEvent, id: string) => {
        e.preventDefault();
        document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <nav
            ref={navRef}
            className={`fixed top-5 left-1/2 -translate-x-1/2 z-[100] transition-all duration-300 ease-out ${
                visible ? "translate-y-0 opacity-100" : "-translate-y-20 opacity-0 pointer-events-none"
            }`}
        >
            <div
                className={`flex items-center gap-8 rounded-full transition-all duration-500 ${
                    condensed ? "px-6 py-3" : "px-8 py-4"
                }`}
                style={{
                    background: condensed ? "rgba(18,17,22,0.75)" : "rgba(18,17,22,0.35)",
                    border: "1px solid rgba(243,241,236,0.08)",
                    backdropFilter: "blur(20px)",
                    boxShadow: condensed ? "0 10px 40px rgba(0,0,0,0.45)" : "none",
                }}
            >
                <a
                    href="#"
                    onClick={(e) => {
                        e.preventDefault();
                        window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="font-display font-bold text-ink text-sm tracking-tight pr-5"
                    style={{ borderRight: "1px solid rgba(243,241,236,0.12)" }}
                    data-cursor-hover
                >
                    N<span className="text-signal">.</span>
                </a>

                <div className="hidden md:flex items-center gap-7">
                    {links.map((link, i) => (
                        <a
                            key={link.label}
                            ref={(el) => {
                                itemRefs.current[i] = el;
                            }}
                            href={link.href}
                            onClick={(e) => scrollTo(e, link.href)}
                            className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink/55 hover:text-signal transition-colors duration-300"
                            style={{ willChange: "transform" }}
                            data-cursor-hover
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                <a
                    href="#contact"
                    onClick={(e) => scrollTo(e, "#contact")}
                    className="hidden md:inline-flex items-center px-4 py-2 rounded-full font-mono text-[10px] uppercase tracking-wider text-ink bg-signal"
                    data-cursor-hover
                >
                    Let&apos;s Talk
                </a>
            </div>
        </nav>
    );
}