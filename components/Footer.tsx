// "use client";
//
// export default function Footer() {
//     const text = "\u00A9 2026 NISARG SOLANKI";
//     const letters = text.split("").map((l, i) => (
//         <span key={i} className="inline-block" style={{ animation: `wave 2.5s ease-in-out ${i * 0.04}s infinite` }}>
//       {l === " " ? "\u00A0" : l}
//     </span>
//     ));
//
//     return (
//         <footer className="relative py-16 px-6 text-center z-10" style={{ borderTop: "1px solid rgba(232,228,220,0.05)" }}>
//             <style>{`@keyframes wave { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-3px)} }`}</style>
//             <div className="text-xs text-plasma/25 tracking-wider">{letters}</div>
//             <div className="flex justify-center gap-6 mt-6">
//                 {["GitHub", "LinkedIn", "LeetCode"].map((s) => (
//                     <a key={s} href="#" className="text-xs text-plasma/30 hover:text-cyan transition-colors duration-300">{s}</a>
//                 ))}
//             </div>
//         </footer>
//     );
// }


"use client";

export default function Footer() {
    const text = "\u00A9 2026 NISARG SOLANKI";
    const letters = text.split("").map((l, i) => (
        <span key={i} className="inline-block" style={{ animation: `wave 2.5s ease-in-out ${i * 0.04}s infinite` }}>
      {l === " " ? "\u00A0" : l}
    </span>
    ));

    return (
        <footer className="relative py-16 px-6 text-center z-10" style={{ borderTop: "1px solid rgba(232,228,220,0.05)" }}>
            <style>{`@keyframes wave { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-3px)} }`}</style>
            <div className="text-xs text-plasma/25 tracking-wider">{letters}</div>
            <div className="flex justify-center gap-6 mt-6">
                {[
                    ["GitHub", "https://github.com/Nisarg284"],
                    ["LinkedIn", "https://www.linkedin.com/in/nisarg-solanki-054076170/"],
                    ["LeetCode", "https://leetcode.com/u/nisargsolanki284/"],
                ].map(([s, url]) => (
                    <a
                        key={s}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-plasma/30 hover:text-cyan transition-colors duration-300"
                    >
                        {s}
                    </a>
                ))}
            </div>
        </footer>
    );
}