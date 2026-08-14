"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Phone, MapPin, Send, Globe, Users, MessageCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const socials = [
    { name: "GitHub", icon: Globe, href: "https://github.com/Nisarg284" },
    { name: "LinkedIn", icon: Users, href: "https://www.linkedin.com/in/nisarg-solanki-054076170/" },
    { name: "LeetCode", icon: MessageCircle, href: "https://leetcode.com/u/nisargsolanki284/" },
];

export default function ContactSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const formRef = useRef<HTMLFormElement>(null);
    const [sent, setSent] = useState(false);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(formRef.current, { y: 60, opacity: 0 }, {
                y: 0, opacity: 1, duration: 1, ease: "power3.out",
                scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSent(true);
        setTimeout(() => setSent(false), 3000);
    };

    return (
        <section ref={sectionRef} id="contact" className="relative py-12 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 z-10">
            <div className="max-w-5xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16">
                    <div>
                        <p className="text-[11px] uppercase tracking-[0.3em] text-cyan font-medium mb-4">Get in Touch</p>
                        <h2 className="text-[clamp(28px,5vw,64px)] font-bold leading-[1.1] tracking-[-0.02em] text-plasma mb-4 sm:mb-6">
                            Let's Build
                        </h2>
                        <p className="text-base sm:text-lg text-plasma/50 leading-relaxed mb-8 sm:mb-10">
                            Have a project in mind? I'm open to collaborations, internships, and full-time opportunities.
                        </p>

                        <div className="space-y-4 sm:space-y-5 mb-8 sm:mb-10">
                            <div className="flex items-center gap-4 text-plasma/60">
                                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "rgba(0,240,255,0.08)", border: "1px solid rgba(0,240,255,0.15)" }}>
                                    <Mail className="w-4 h-4 text-cyan" />
                                </div>
                                <span className="text-sm">nisargsolanki284@gmail.com</span>
                            </div>
                            <div className="flex items-center gap-4 text-plasma/60">
                                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "rgba(0,240,255,0.08)", border: "1px solid rgba(0,240,255,0.15)" }}>
                                    <Phone className="w-4 h-4 text-cyan" />
                                </div>
                                <span className="text-sm">+91-8160563511</span>
                            </div>
                            <div className="flex items-center gap-4 text-plasma/60">
                                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "rgba(0,240,255,0.08)", border: "1px solid rgba(0,240,255,0.15)" }}>
                                    <MapPin className="w-4 h-4 text-cyan" />
                                </div>
                                <span className="text-sm">Vadodara, Gujarat, India</span>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            {socials.map((s) => (
                                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer"
                                   className="group flex items-center gap-2 text-sm text-plasma/40 hover:text-cyan transition-colors duration-300">
                                    <s.icon className="w-4 h-4" />
                                    {s.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-8 opacity-0">
                        <div className="relative">
                            <input type="text" placeholder=" " required
                                   className="peer w-full bg-transparent border-b border-plasma/20 py-4 text-plasma text-lg focus:outline-none focus:border-cyan transition-colors duration-300" />
                            <label className="absolute left-0 top-4 text-plasma/40 text-sm transition-all duration-300 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-cyan peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-xs">Name</label>
                        </div>
                        <div className="relative">
                            <input type="email" placeholder=" " required
                                   className="peer w-full bg-transparent border-b border-plasma/20 py-4 text-plasma text-lg focus:outline-none focus:border-cyan transition-colors duration-300" />
                            <label className="absolute left-0 top-4 text-plasma/40 text-sm transition-all duration-300 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-cyan peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-xs">Email</label>
                        </div>
                        <div className="relative">
              <textarea placeholder=" " rows={4} required
                        className="peer w-full bg-transparent border-b border-plasma/20 py-4 text-plasma text-lg focus:outline-none focus:border-cyan transition-colors duration-300 resize-none" />
                            <label className="absolute left-0 top-4 text-plasma/40 text-sm transition-all duration-300 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-cyan peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-xs">Message</label>
                        </div>

                        <button type="submit" disabled={sent}
                                className={`self-start flex items-center justify-center gap-3 px-8 sm:px-10 py-3.5 sm:py-4 rounded-full text-sm font-medium tracking-wide transition-all duration-500 w-full sm:w-auto ${sent ? "bg-cyan text-void" : "bg-transparent text-cyan border border-cyan hover:bg-cyan hover:text-void"}`}>
                            {sent ? "Message Sent!" : <><Send className="w-4 h-4" /> Send Message</>}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}