"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { ReelIntro } from "@/components/reel-intro";
import { probeWebGL } from "@/lib/webgl-capable";
import { MainLayout } from "@/components/main-layout";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { DifferenceSection } from "@/components/difference-section";
import { PartnersSection } from "@/components/partners-section";
import { useStickySections } from "@/hooks/use-sticky-sections";
import { faqs } from "@/components/faq-section";
import { Skeleton } from "@/components/ui/skeleton";
import { Reveal } from "@/components/reveal";

/**
 * sessionStorage key marking the cinematic intro as watched for this visit.
 * The reel plays the first time a user enters the site, never replays on a
 * refresh or in-session navigation, and plays again on the next fresh visit.
 */
const INTRO_SEEN_KEY = "optika-intro-seen";

const SectionSkeleton = () => <Skeleton className="w-full h-[50vh] rounded-none bg-zinc-900/50" />;

const heroSectionConfig = {
  imageSrc: "/hero.jpg",
  imageAlt: "Premium optical lenses showcasing modern eyecare technology",
  imagePosition: "50% 25%",
  eyebrowText: "Exceptional Optical Solutions",
  title: (
    <>
      HIGH-END
      <br />
      LENSES
      <br />
      FOR MODERN
      <br />
      EYECARE
    </>
  ),
  description: "Optika delivers to you Premium Digital Lenses and Solutions manufactured to the highest standards.",
  ctaText: "Learn More",
  ctaHref: "#about",
  alignLeft: false,

};



const LensCategoriesSection = dynamic(() =>
  import("@/components/lens-categories-section").then(
    (mod) => mod.LensCategoriesSection,
  ),
  { loading: SectionSkeleton }
);
const Solutions = dynamic(() =>
  import("@/components/Solutions").then((mod) => mod.default || mod),
  { loading: SectionSkeleton }
);

const PerformanceSection = dynamic(() =>
  import("@/components/performance-section").then(
    (mod) => mod.PerformanceSection,
  ),
  { loading: SectionSkeleton }
);

const FaqSection = dynamic(() =>
  import("@/components/faq-section").then((mod) => mod.FaqSection),
  { loading: SectionSkeleton }
);
const ContactSection = dynamic(() =>
  import("@/components/contact-section").then((mod) => mod.ContactSection),
  { loading: SectionSkeleton }
);

type Step = "checking" | "reel" | "fading-out" | "fading-in" | "hero";

const hasSeenIntro = () => {
  try {
    return window.sessionStorage.getItem(INTRO_SEEN_KEY) === "1";
  } catch {
    return false;
  }
};

const markIntroSeen = () => {
  try {
    window.sessionStorage.setItem(INTRO_SEEN_KEY, "1");
  } catch {
    // Storage may be unavailable (e.g. private browsing) - the intro will simply replay
  }
};

export default function Home() {
  const [step, setStep] = useState<Step>("checking");

  // Apply the premium GSAP ScrollTrigger sticky stacking animation
  useStickySections(step === "hero");

  // Lock scrolling only while we decide whether to play the intro
  useEffect(() => {
    document.body.style.overflow = step === "checking" ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [step]);

  // Decide once, on the client: play the cinematic reel only on the very
  // first visit, on motion-friendly, WebGL-capable devices. Everyone else
  // goes straight to the hero behind a short fade so there is no flash.
  useEffect(() => {
    let isMounted = true;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shouldPlayIntro = !hasSeenIntro() && !prefersReducedMotion && probeWebGL();

    if (!isMounted) return;

    if (shouldPlayIntro) {
      // Mark as seen the moment the reel starts so a mid-intro refresh
      // lands on the hero instead of replaying the whole intro
      markIntroSeen();
      setStep("reel");
    } else {
      setStep("fading-in");
      // Give React one frame to mount the hero DOM before revealing it
      requestAnimationFrame(() => {
        if (isMounted) setStep("hero");
      });
    }

    return () => {
      isMounted = false;
    };
  }, []);

  const handleComplete = () => {
    // 1. Fade the screen to black
    setStep("fading-out");

    setTimeout(() => {
      // 2. While the screen is black, swap components and reset scroll
      window.scrollTo(0, 0);
      setStep("fading-in");

      // 3. Brief delay to let React mount the hero DOM, then reveal
      setTimeout(() => {
        setStep("hero");
      }, 80);
    }, 700);
  };

  return (
    <>
      {step !== "hero" && (
        <style dangerouslySetInnerHTML={{ __html: `header { display: none !important; }` }} />
      )}
      {/* Cinematic Fade Overlay */}
      <div
        className={`pointer-events-none fixed inset-0 z-[100] bg-black transition-opacity
          ${step === "fading-out" || step === "fading-in" || step === "checking" ? "opacity-100" : "opacity-0"}
          ${step === "fading-out" ? "duration-500 ease-in" : "duration-700 ease-out"}
        `}
      />

      {(step === "reel" || step === "fading-out") && (
        <ReelIntro onComplete={handleComplete} />
      )}

      {(step === "fading-in" || step === "hero") && (
        <MainLayout>
          <HeroSection config={heroSectionConfig} />
          {/* These sections are pinned by GSAP (useStickySections) and must
              not be wrapped: a transformed ancestor would break the pinning */}
          <AboutSection />
          <DifferenceSection />
          <PartnersSection />

          {/* Below-the-fold sections get a staggered, premium fade-up reveal */}
          <Reveal>
            <LensCategoriesSection />
          </Reveal>
          <Reveal delay={80}>
            <Solutions className="px-6 lg:px-26 xl:px-32 2xl:px-[clamp(120px,10.4vw,200px)]" />
          </Reveal>
          <Reveal>
            <PerformanceSection />
          </Reveal>
          <Reveal>
            <FaqSection faqs={faqs} />
          </Reveal>
          <Reveal>
            <ContactSection />
          </Reveal>
        </MainLayout>
      )}
    </>
  );
}
