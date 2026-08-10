// "use client";
//
//
//
// import useLenis from "../hooks/useLenis";
// import CursorTrail from "../components/CursorTrail";
// // import Navigation from "../components/Navigation";
// import HeroSection from "../components/HeroSection";
// import AboutSection from "../components/AboutSection";
// import ProjectsSection from "../components/ProjectsSection";
// import SkillsConstellation from "../components/SkillsConstellation";
// import ExperienceSection from "../components/ExperienceSection";
// import ContactSection from "../components/ContactSection";
// import Footer from "../components/Footer";
// import AuroraBackground from "../components/AuroraBackground";
// import GrainOverlay from "../components/ui/Grainoverlay";
// import Herosection from "../components/ui/Herosection"
// import Navigation from "../components/ui/Navigation";
//
// export default function Home() {
//     useLenis();
//
//     return (
//         <>
//             <AuroraBackground/>
//             <CursorTrail />
//             <Navigation />
//             {/*<Navigation/>*/}
//             <main className="relative z-10">
//                 {/*<HeroSection />*/}
//                 <Herosection/>
//                 <AboutSection />
//                 <ProjectsSection />
//                 <SkillsConstellation />
//                 <ExperienceSection />
//                 <ContactSection />
//             </main>
//             <Footer />
//
//             {/*<MeshGradientBackground />*/}
//             {/*<CursorTrail />*/}
//
//             {/*<Navigation />*/}
//             {/*<main className="relative z-10">*/}
//             {/*    <ParticleHero />*/}
//             {/*    <AboutSection />*/}
//             {/*    <ProjectCarousel />*/}
//             {/*    <SkillOrbit />*/}
//             {/*    <TimelineExperience />*/}
//             {/*    <ContactSection />*/}
//             {/*</main>*/}
//             {/*<Footer />*/}
//         </>
//     );
// }


// "use client";
//
// import useLenis from "../hooks/useLenis";
// import CursorTrail from "../components/CursorTrail";
// import CustomCursor from "../components/CustomCursor";
// import Navigation from "../components/ui/Navigation";
// import Herosection from "../components/ui/Herosection";
// import AboutSection from "../components/AboutSection";
// import ProjectsSection from "../components/ProjectsSection";
// import SkillsConstellation from "../components/SkillsConstellation";
// import ExperienceSection from "../components/ExperienceSection";
// import ContactSection from "../components/ContactSection";
// import Footer from "../components/Footer";
// import AuroraBackground from "../components/AuroraBackground";
//
// export default function Home() {
//     useLenis();
//
//     return (
//         <>
//             <AuroraBackground />
//             <CustomCursor />
//             <CursorTrail />
//             <Navigation />
//             <main className="relative z-10">
//                 {/*<HeroSection />*/}
//                 <Herosection/>
//                 <AboutSection />
//                 <ProjectsSection />
//                 <SkillsConstellation />
//                 <ExperienceSection />
//                 <ContactSection />
//             </main>
//             <Footer />
//         </>
//     );
// }


"use client";

import useLenis from "../hooks/useLenis";
import CursorTrail from "../components/CursorTrail";
import CustomCursor from "../components/CustomCursor";
import Navigation from "../components/Navigation";
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import ProjectsSection from "../components/ProjectsSection";
import SkillsConstellation from "../components/SkillsConstellation";
import ExperienceSection from "../components/ExperienceSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import AuroraBackground from "../components/AuroraBackground";
import ResumeSection from "../components/Resumesection";
import NeuralField from "../components/Neuralfield";

export default function Home() {
    useLenis()
    return (
        <>
            <AuroraBackground />
            {/*<NeuralField/>*/}
            <CustomCursor />
            <CursorTrail />
            <Navigation />
            <main className="relative z-10">
                <HeroSection />
                <AboutSection />
                <ProjectsSection />
                <SkillsConstellation />
                <ExperienceSection />
                <ResumeSection/>
                <ContactSection />
            </main>
            <Footer />
        </>
    );
}



