"use client";

import { useEffect, useState } from "react";
import { NAV_ITEMS } from "@/data/navigation";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("hero");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sectionIds = ["hero", ...NAV_ITEMS.map((item) => item.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const top = visible[0];
        if (top?.target.id) {
          setActiveId(top.target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-4">
        <nav
          aria-label="Primary navigation"
          style={{ backgroundColor: "var(--navbar-bg)" }}
          className="pointer-events-auto flex items-center gap-2 rounded-2xl border border-[var(--border-hairline)] px-3 py-2 backdrop-blur-md"
        >
          <a
            href="#hero"
            className="title-4 interactive-surface flex items-center gap-2 rounded-lg px-2 py-1 text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]"
            onClick={() => setMenuOpen(false)}
          >
            <span
              className="inline-block h-2 w-2 rounded-full bg-[var(--accent-signal)]"
              aria-hidden="true"
            />
            <span>OpenGP</span>
          </a>

          <span
            className="hidden h-4 w-px bg-[var(--border-hairline)] md:inline-block"
            aria-hidden="true"
          />

          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`title-4 interactive-surface rounded-lg px-3 py-1.5 ${
                      isActive
                        ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]"
                        : "text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <span
            className="h-4 w-px bg-[var(--border-hairline)]"
            aria-hidden="true"
          />

          <ThemeToggle />

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="interactive-surface flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-base)] text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] md:hidden"
          >
            <span className="relative flex h-4 w-4 flex-col items-center justify-center">
              <span
                className={`absolute h-0.5 w-4 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? "rotate-45" : "-translate-y-1.5"
                }`}
              />
              <span
                className={`absolute h-0.5 w-4 rounded-full bg-current transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute h-0.5 w-4 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? "-rotate-45" : "translate-y-1.5"
                }`}
              />
            </span>
          </button>
        </nav>
      </header>

      {/* Full-height mobile drawer with 60ms staggered link entrance (capped <= 400ms) */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!menuOpen}
        style={{ backgroundColor: "var(--drawer-bg)" }}
        className={`fixed inset-0 z-30 backdrop-blur-xl transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex h-full flex-col justify-between px-6 pb-8 pt-24">
          <ul className="flex flex-col gap-2">
            {NAV_ITEMS.map((item, index) => {
              const isActive = activeId === item.id;
              const delayMs = Math.min(index * 60, 360);
              return (
                <li
                  key={item.id}
                  style={{
                    transitionDelay: menuOpen ? `${delayMs}ms` : "0ms",
                  }}
                  className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                  }`}
                >
                  <a
                    href={item.href}
                    tabIndex={menuOpen ? 0 : -1}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`heading-5 block rounded-xl px-4 py-3 ${
                      isActive
                        ? "bg-[var(--surface-subtle)] text-[var(--accent-signal)]"
                        : "text-[var(--ink-primary)]"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="border-t border-[var(--border-hairline)] pt-6">
            <p className="caption-2 text-[var(--ink-secondary)]">
              Team OpenGP Final Year Research Project
            </p>
            <p className="caption-4 mt-1 text-[var(--ink-tertiary)]">
              Supervised by Dr. Adeesha Wijayasiri
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
