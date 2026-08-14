"use client";

export default function SectionDivider() {
    return (
        <div className="relative w-full py-4 flex items-center justify-center z-10 overflow-hidden">
            <div className="w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-cyan/25 to-transparent" />
            <div className="absolute w-24 h-[1px] bg-gradient-to-r from-transparent via-cyan to-transparent animate-pulse" />
        </div>
    );
}
