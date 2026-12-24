"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const items = [
  { id: "home", label: "HOME", href: "#home" },
  { id: "about", label: "ABOUT", href: "#about" },
  { id: "experience", label: "EXPERIENCE", href: "#experience" },
  { id: "projects", label: "PROJECTS", href: "#projects" },
  { id: "case-studies", label: "CASE STUDIES", href: "#case-studies" },
  { id: "skills", label: "SKILLS", href: "#skills" },
  { id: "certificates", label: "CERTIFICATES", href: "#certificates" },
  { id: "contact", label: "CONTACT", href: "#contact" },
];

export default function SiteNav() {
  const [scrolledTo, setActiveSection] = useState("home");
  const onHome = usePathname() === "/";
  const activeSection = onHome ? scrolledTo : "case-studies";
  const isClickingRef = useRef(false);
  const bar = useRef<HTMLElement>(null);

  // On a phone the bar is wider than the screen: keep the current section in view.
  useEffect(() => {
    const nav = bar.current!, link = nav.querySelector<HTMLElement>('[aria-current="true"]');
    if (link) nav.scrollTo({ left: link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2, behavior: "smooth" });
  }, [activeSection]);

  useEffect(() => {
    // Setup Intersection Observer for perfect section tracking
    const observer = new IntersectionObserver(
      (entries) => {
        // If we are currently handling a click smooth-scroll, ignore observer to avoid jitter
        if (isClickingRef.current) return;

        // Find the entry that is intersecting the most
        const visibleEntries = entries.filter(entry => entry.isIntersecting);
        if (visibleEntries.length > 0) {
          // Sort by intersection ratio to get the most prominent section
          visibleEntries.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: "-20% 0px -40% 0px", // Trigger when section is roughly in the middle of the screen
        threshold: [0, 0.25, 0.5, 0.75, 1], // Multiple thresholds for accurate detection
      }
    );

    // Observe all section IDs
    items.forEach((item) => {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [onHome]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, id: string) => {
    const element = document.getElementById(id);
    if (element) {
      e.preventDefault();
      isClickingRef.current = true;
      setActiveSection(id);
      window.scrollTo({
        top: element.offsetTop,
        behavior: "smooth",
      });
      
      // Reset clicking lock after scroll completes (~800ms)
      setTimeout(() => {
        isClickingRef.current = false;
      }, 800);
    }
  };

  return (
    <div className="fixed top-4 md:top-6 left-0 right-0 z-50 flex justify-center w-full pointer-events-none px-4">
      <nav
        ref={bar}
        aria-label="Sections"
        className="pointer-events-auto relative flex items-center bg-white rounded-full p-1 shadow-2xl max-w-full overflow-x-auto hide-scrollbar"
        style={{ fontFamily: 'var(--font-heading)' }}
      >
        {items.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`/${item.href}`}
              aria-current={isActive ? "true" : undefined}
              onClick={(e) => handleClick(e, item.id)}
              className={`relative z-10 flex items-center justify-center whitespace-nowrap min-h-11 md:min-h-9 px-3.5 md:px-4 text-[13px] md:text-sm font-bold tracking-wider uppercase transition-colors duration-300 ${
                isActive ? "text-white" : "text-black hover:text-black/80"
              }`}
            >
              {item.label}
              {isActive && (
                <motion.div
                  layoutId="pill-active-bg"
                  className="absolute inset-0 bg-[#1A1A1A] rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </a>
          );
        })}
      </nav>
    </div>
  );
}
