"use client";

import React from "react";
import SceneBackground from "./three/SceneBackground";
import SmoothScroll from "./motion/SmoothScroll";
import Preloader from "./Preloader";
import Hero from "./sections/Hero";
import AboutSection from "./sections/AboutSection";
import WorkSection from "./sections/WorkSection";
import SkillsSection from "./sections/SkillsSection";
import ProjectsSection from "./sections/ProjectsSection";
import ExperienceSection from "./sections/ExperienceSection";
import CertificationsSection from "./sections/CertificationsSection";
import ContactSection from "./sections/ContactSection";
import Footer from "./sections/Footer";
import Marquee from "./sections/Marquee";

export default function Home() {
  return (
    <>
      <Preloader />
      <SmoothScroll />
      <SceneBackground />
      <div className="grain" aria-hidden />

      <main className="relative z-10">
        <Hero />
        <Marquee />
        <AboutSection />
        <WorkSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <CertificationsSection />
        <ContactSection />
        <Footer />
      </main>
    </>
  );
}
