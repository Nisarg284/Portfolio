// "use client";
//
// export default function AuroraBackground() {
//     return (
//         <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
//             {/* Base dark */}
//             <div className="absolute inset-0 bg-[#030508]" />
//
//             {/* Aurora blob 1 - Cyan */}
//             <div
//                 className="absolute w-[800px] h-[800px] rounded-full opacity-[0.08] blur-[120px]"
//                 style={{
//                     background: "radial-gradient(circle, #00F0FF 0%, transparent 70%)",
//                     top: "10%",
//                     left: "-10%",
//                     animation: "aurora1 20s ease-in-out infinite alternate",
//                 }}
//             />
//
//             {/* Aurora blob 2 - Magenta */}
//             <div
//                 className="absolute w-[600px] h-[600px] rounded-full opacity-[0.06] blur-[100px]"
//                 style={{
//                     background: "radial-gradient(circle, #FF006E 0%, transparent 70%)",
//                     top: "40%",
//                     right: "-5%",
//                     animation: "aurora2 25s ease-in-out infinite alternate",
//                 }}
//             />
//
//             {/* Aurora blob 3 - Gold */}
//             <div
//                 className="absolute w-[500px] h-[500px] rounded-full opacity-[0.05] blur-[90px]"
//                 style={{
//                     background: "radial-gradient(circle, #FFD700 0%, transparent 70%)",
//                     bottom: "10%",
//                     left: "30%",
//                     animation: "aurora3 18s ease-in-out infinite alternate",
//                 }}
//             />
//
//             {/* Subtle grid overlay */}
//             <div
//                 className="absolute inset-0 opacity-[0.02]"
//                 style={{
//                     backgroundImage: `
//             linear-gradient(rgba(232,228,220,0.3) 1px, transparent 1px),
//             linear-gradient(90deg, rgba(232,228,220,0.3) 1px, transparent 1px)
//           `,
//                     backgroundSize: "80px 80px",
//                 }}
//             />
//
//             <style jsx>{`
//         @keyframes aurora1 {
//           0% { transform: translate(0, 0) scale(1); }
//           100% { transform: translate(100px, 80px) scale(1.2); }
//         }
//         @keyframes aurora2 {
//           0% { transform: translate(0, 0) scale(1); }
//           100% { transform: translate(-80px, 60px) scale(1.1); }
//         }
//         @keyframes aurora3 {
//           0% { transform: translate(0, 0) scale(1); }
//           100% { transform: translate(60px, -40px) scale(1.15); }
//         }
//       `}</style>
//         </div>
//     );
// }


// "use client";
//
// export default function AuroraBackground() {
//     return (
//         <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
//             {/* Base dark */}
//             <div className="absolute inset-0 bg-[#07030F]" />
//
//             {/* Blob 1 - Violet */}
//             <div
//                 className="absolute w-[800px] h-[800px] rounded-full opacity-[0.10] blur-[120px]"
//                 style={{
//                     background: "radial-gradient(circle, #8B5CF6 0%, transparent 70%)",
//                     top: "5%",
//                     left: "-15%",
//                     animation: "aurora1 22s ease-in-out infinite alternate",
//                 }}
//             />
//
//             {/* Blob 2 - Magenta */}
//             <div
//                 className="absolute w-[600px] h-[600px] rounded-full opacity-[0.08] blur-[100px]"
//                 style={{
//                     background: "radial-gradient(circle, #FF2E88 0%, transparent 70%)",
//                     top: "45%",
//                     right: "-10%",
//                     animation: "aurora2 26s ease-in-out infinite alternate",
//                 }}
//             />
//
//             {/* Blob 3 - Lime */}
//             <div
//                 className="absolute w-[450px] h-[450px] rounded-full opacity-[0.05] blur-[90px]"
//                 style={{
//                     background: "radial-gradient(circle, #D6FF3D 0%, transparent 70%)",
//                     bottom: "8%",
//                     left: "35%",
//                     animation: "aurora3 19s ease-in-out infinite alternate",
//                 }}
//             />
//
//             {/* Subtle grid overlay */}
//             <div
//                 className="absolute inset-0 opacity-[0.025]"
//                 style={{
//                     backgroundImage: `
//             linear-gradient(rgba(246,243,255,0.3) 1px, transparent 1px),
//             linear-gradient(90deg, rgba(246,243,255,0.3) 1px, transparent 1px)
//           `,
//                     backgroundSize: "80px 80px",
//                 }}
//             />
//
//             <style jsx>{`
//         @keyframes aurora1 {
//           0% { transform: translate(0, 0) scale(1); }
//           100% { transform: translate(100px, 80px) scale(1.2); }
//         }
//         @keyframes aurora2 {
//           0% { transform: translate(0, 0) scale(1); }
//           100% { transform: translate(-80px, 60px) scale(1.1); }
//         }
//         @keyframes aurora3 {
//           0% { transform: translate(0, 0) scale(1); }
//           100% { transform: translate(60px, -40px) scale(1.15); }
//         }
//       `}</style>
//         </div>
//     );
// }

"use client";

export default function AuroraBackground() {
    return (
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
            {/* Base dark */}
            <div className="absolute inset-0 bg-[#08070A]" />

            {/* Blob 1 - Signal indigo */}
            <div
                className="absolute w-[800px] h-[800px] rounded-full opacity-[0.07] blur-[130px]"
                style={{
                    background: "radial-gradient(circle, #5B3FE0 0%, transparent 70%)",
                    top: "5%",
                    left: "-15%",
                    animation: "aurora1 24s ease-in-out infinite alternate",
                }}
            />

            {/* Blob 2 - Deeper violet, closely related */}
            <div
                className="absolute w-[600px] h-[600px] rounded-full opacity-[0.05] blur-[110px]"
                style={{
                    background: "radial-gradient(circle, #7C5CF0 0%, transparent 70%)",
                    top: "45%",
                    right: "-10%",
                    animation: "aurora2 28s ease-in-out infinite alternate",
                }}
            />

            {/* Blob 3 - Faint warm gold, restrained */}
            <div
                className="absolute w-[450px] h-[450px] rounded-full opacity-[0.025] blur-[100px]"
                style={{
                    background: "radial-gradient(circle, #C9A227 0%, transparent 70%)",
                    bottom: "8%",
                    left: "35%",
                    animation: "aurora3 20s ease-in-out infinite alternate",
                }}
            />

            {/* Subtle grid overlay */}
            <div
                className="absolute inset-0 opacity-[0.02]"
                style={{
                    backgroundImage: `
            linear-gradient(rgba(243,241,236,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(243,241,236,0.3) 1px, transparent 1px)
          `,
                    backgroundSize: "80px 80px",
                }}
            />

            <style jsx>{`
        @keyframes aurora1 {
          0% { transform: translate(0, 0) scale(1); }
          100% { transform: translate(100px, 80px) scale(1.2); }
        }
        @keyframes aurora2 {
          0% { transform: translate(0, 0) scale(1); }
          100% { transform: translate(-80px, 60px) scale(1.1); }
        }
        @keyframes aurora3 {
          0% { transform: translate(0, 0) scale(1); }
          100% { transform: translate(60px, -40px) scale(1.15); }
        }
      `}</style>
        </div>
    );
}