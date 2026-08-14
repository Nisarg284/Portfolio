// "use client";
//
// import { useEffect, useRef, useState } from "react";
// import gsap from "gsap";
//
// const navLinks = [
//     { label: "Work", href: "#work" },
//     { label: "About", href: "#about" },
//     { label: "Contact", href: "#contact" },
// ];
//
// export default function Navigation() {
//     const navRef = useRef<HTMLElement>(null);
//     const [scrolled, setScrolled] = useState(false);
//
//     useEffect(() => {
//         const handleScroll = () => {
//             setScrolled(window.scrollY > 50);
//         };
//         window.addEventListener("scroll", handleScroll, { passive: true });
//         return () => window.removeEventListener("scroll", handleScroll);
//     }, []);
//
//     useEffect(() => {
//         if (navRef.current) {
//             gsap.fromTo(
//                 navRef.current,
//                 { y: -20, opacity: 0 },
//                 { y: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: "power3.out" }
//             );
//         }
//     }, []);
//
//     const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
//         e.preventDefault();
//         const target = document.querySelector(href);
//         if (target) {
//             target.scrollIntoView({ behavior: "smooth" });
//         }
//     };
//
//     return (
//         <nav
//             ref={navRef}
//             className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
//                 scrolled
//                     ? "bg-navy/80 backdrop-blur-md border-b border-cream/5"
//                     : "bg-transparent"
//             }`}
//         >
//             <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
//                 <a
//                     href="#"
//                     className="text-xl font-bold tracking-tight text-cream font-sans"
//                     onClick={(e) => {
//                         e.preventDefault();
//                         window.scrollTo({ top: 0, behavior: "smooth" });
//                     }}
//                 >
//                     ALEX.V
//                 </a>
//
//                 <div className="hidden md:flex items-center gap-10">
//                     {navLinks.map((link) => (
//                         <a
//                             key={link.label}
//                             href={link.href}
//                             onClick={(e) => handleClick(e, link.href)}
//                             className="group relative text-sm uppercase tracking-widest text-cream/70 hover:text-cream transition-colors duration-300 font-sans"
//                         >
//                             {link.label}
//                             <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-electric opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//                         </a>
//                     ))}
//                 </div>
//
//                 <a
//                     href="#contact"
//                     onClick={(e) => handleClick(e, "#contact")}
//                     className="hidden md:inline-flex items-center px-5 py-2.5 rounded-full border border-cream/20 text-sm text-cream hover:bg-cream hover:text-navy transition-all duration-300 font-sans"
//                 >
//                     Let's Talk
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
    { label: "Resume", href: "#resume" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
];

export default function Navigation() {
    const navRef = useRef<HTMLElement>(null);
    const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [visible, setVisible] = useState(true);
    const [scrolled, setScrolled] = useState(false);
    const lastScrollY = useRef(0);

    useEffect(() => {
        if (navRef.current) {
            gsap.fromTo(
                navRef.current,
                { y: -30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    delay: 0.2,
                    ease: "power3.out",
                    onComplete: () => {
                        if (navRef.current) {
                            navRef.current.style.transform = "";
                            navRef.current.style.opacity = "";
                        }
                    },
                }
            );
        }
    }, []);

    // Detect scroll direction: hide when scrolling down, show when scrolling up
    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            setScrolled(currentScrollY > 50);

            if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
                // Scrolling down
                setVisible(false);
            } else {
                // Scrolling up or at top
                setVisible(true);
            }

            lastScrollY.current = currentScrollY;
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => { document.body.style.overflow = ""; };
    }, [mobileOpen]);

    useEffect(() => {
        const onMove = (e: MouseEvent) => {
            itemRefs.current.forEach((el) => {
                if (!el) return;
                const rect = el.getBoundingClientRect();
                const cx = rect.left + rect.width / 2;
                const cy = rect.top + rect.height / 2;
                const dx = e.clientX - cx;
                const dy = e.clientY - cy;
                const dist = Math.sqrt(dx * dx + dy * dy);
                const maxDist = 120;
                if (dist < maxDist) {
                    const force = (1 - dist / maxDist) * 0.35;
                    el.style.transform = `translate(${dx * force}px, ${dy * force}px)`;
                } else {
                    el.style.transform = "translate(0,0)";
                }
            });
        };

        const onLeave = () => {
            itemRefs.current.forEach((el) => {
                if (el) {
                    gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,0.5)" });
                }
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
        setMobileOpen(false);
        const element = document.querySelector(id);
        if (element) {
            const yOffset = -70;
            const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: "smooth" });
        }
    };

    return (
        <>
            <nav
                ref={navRef}
                className={`fixed top-0 left-0 right-0 z-[100] px-6 md:px-12 py-4 flex items-center justify-between transition-all duration-300 ease-out ${
                    visible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
                } ${
                    scrolled
                        ? "backdrop-blur-md bg-[rgba(8,7,10,0.85)] border-b border-white/[0.06] shadow-lg"
                        : "bg-transparent border-transparent"
                }`}
            >
                <a
                    href="#"
                    onClick={(e) => {
                        e.preventDefault();
                        setMobileOpen(false);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="text-lg font-bold tracking-tight text-plasma"
                    style={{ willChange: "transform" }}
                >
                    N23
                </a>

                {/* Desktop links */}
                <div className="hidden md:flex items-center gap-10">
                    {links.map((link, i) => (
                        <a
                            key={link.label}
                            ref={(el) => { itemRefs.current[i] = el; }}
                            href={link.href}
                            onClick={(e) => scrollTo(e, link.href)}
                            className="relative text-xs uppercase tracking-[0.15em] text-plasma/60 hover:text-plasma transition-colors duration-300 group"
                            style={{ willChange: "transform" }}
                        >
                            {link.label}
                            <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-cyan to-magenta group-hover:w-full transition-all duration-500" />
                        </a>
                    ))}
                </div>

                {/* Mobile hamburger button */}
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="md:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1.5 z-[110]"
                    aria-label="Toggle menu"
                >
                    <span
                        className="block w-6 h-px bg-plasma transition-all duration-300 origin-center"
                        style={{
                            transform: mobileOpen ? "rotate(45deg) translateY(3.5px)" : "none",
                        }}
                    />
                    <span
                        className="block w-6 h-px bg-plasma transition-all duration-300"
                        style={{
                            opacity: mobileOpen ? 0 : 1,
                            transform: mobileOpen ? "scaleX(0)" : "scaleX(1)",
                        }}
                    />
                    <span
                        className="block w-6 h-px bg-plasma transition-all duration-300 origin-center"
                        style={{
                            transform: mobileOpen ? "rotate(-45deg) translateY(-3.5px)" : "none",
                        }}
                    />
                </button>
            </nav>

            {/* Mobile overlay */}
            <div
                className="fixed inset-0 z-[99] md:hidden flex flex-col items-center justify-center gap-8 transition-all duration-500"
                style={{
                    background: "rgba(8,7,10,0.97)",
                    backdropFilter: "blur(24px)",
                    opacity: mobileOpen ? 1 : 0,
                    pointerEvents: mobileOpen ? "auto" : "none",
                    transform: mobileOpen ? "translateY(0)" : "translateY(-20px)",
                }}
            >
                {links.map((link, i) => (
                    <a
                        key={link.label}
                        href={link.href}
                        onClick={(e) => scrollTo(e, link.href)}
                        className="text-2xl uppercase tracking-[0.2em] text-plasma/70 hover:text-plasma transition-all duration-300"
                        style={{
                            transitionDelay: mobileOpen ? `${i * 60}ms` : "0ms",
                            opacity: mobileOpen ? 1 : 0,
                            transform: mobileOpen ? "translateY(0)" : "translateY(20px)",
                        }}
                    >
                        {link.label}
                    </a>
                ))}
            </div>
        </>
    );
}

