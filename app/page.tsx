"use client";

import useLenis from "../hooks/useLenis";
import CursorTrail from "../components/CursorTrail";
import CustomCursor from "../components/CustomCursor";
import Navigation from "../components/Navigation";
import HeroSection from "../components/HeroSection";
import TechMarquee from "../components/TechMarquee";
import AboutSection from "../components/AboutSection";
import ProjectsSection from "../components/ProjectsSection";
import SkillsConstellation from "../components/SkillsConstellation";
import ExperienceSection from "../components/ExperienceSection";
import ResumeSection from "../components/Resumesection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import AuroraBackground from "../components/AuroraBackground";
import SectionDivider from "../components/SectionDivider";

export default function Home() {
    useLenis();

    return (
        <>
            <AuroraBackground />
            <CustomCursor />
            <CursorTrail />
            <Navigation />
            <main className="relative z-10">
                <HeroSection />
                <TechMarquee />
                {/* <AboutSection /> */}
                <SectionDivider />
                <ProjectsSection />
                <SectionDivider />
                <SkillsConstellation />
                <SectionDivider />
                <ExperienceSection />
                <SectionDivider />
                <ResumeSection />
                <SectionDivider />
                <ContactSection />
            </main>
            <Footer />
        </>
    );
}
