"use client";

import { useEffect, useState } from "react";

type SectionItem = {
  readonly id: string;
  readonly label: string;
};

type PrivacyNavProps = {
  sections: readonly SectionItem[];
};

export default function PrivacyNav({ sections }: PrivacyNavProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");

  useEffect(() => {
    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const updateActiveFromScroll = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom < 60) {
        setActiveId(elements[elements.length - 1].id);
        return;
      }

      const offset = 140;
      let current = elements[0].id;
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= offset) {
          current = el.id;
        }
      }
      setActiveId(current);
    };

    updateActiveFromScroll();

    const observer = new IntersectionObserver(
      () => {
        updateActiveFromScroll();
      },
      {
        rootMargin: "-120px 0px -60% 0px",
        threshold: [0, 0.25, 0.5, 1],
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateActiveFromScroll);
    };
  }, [sections]);

  return (
    <nav
      aria-label="Privacy policy sections"
      className="rounded-2xl border border-hairline bg-surface-soft/60 p-3"
    >
      <ul className="space-y-1 text-[13px] leading-5">
        {sections.map((section) => {
          const isActive = activeId === section.id;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                onClick={() => setActiveId(section.id)}
                aria-current={isActive ? "location" : undefined}
                className={
                  isActive
                    ? "block rounded-lg bg-mint px-3 py-2 font-medium text-forest transition-colors"
                    : "block rounded-lg px-3 py-2 text-body transition-colors hover:bg-white hover:text-forest"
                }
              >
                {section.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
