"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, GithubLogo } from "@phosphor-icons/react";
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
      <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:px-6">
        <nav
          aria-label="Primary navigation"
          style={{ backgroundColor: "var(--navbar-bg)" }}
          className="pointer-events-auto flex items-center gap-2 sm:gap-3 rounded-full border border-[var(--border-hairline)] px-3 py-1.5 sm:px-4 sm:py-2 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.36)] transition-all duration-300 hover:border-[var(--border-strong)]"
        >
          {/* Brand Logo */}
          <a
            href="#hero"
            className="group flex items-center gap-2.5 rounded-full px-2 py-1 text-[var(--ink-primary)] transition-all"
            onClick={() => setMenuOpen(false)}
          >
            <div className="relative flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-700 shadow-sm shadow-emerald-500/20">
              {/* Custom High-Tech GPU Node Icon */}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-white transition-transform group-hover:scale-110"
              >
                <rect x="4" y="4" width="16" height="16" rx="3" />
                <rect x="9" y="9" width="6" height="6" />
                <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
              </svg>
              <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-[var(--surface-base)] animate-ping" />
            </div>

            <div className="flex items-center gap-1.5">
              <span className="font-bold tracking-tight text-base text-[var(--ink-primary)]">
                OpenGP
              </span>
              <span className="hidden sm:inline-flex items-center rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-mono font-medium text-emerald-400 border border-emerald-500/20">
                P2P
              </span>
            </div>
          </a>

          <span
            className="hidden h-4 w-px bg-[var(--border-hairline)] md:inline-block"
            aria-hidden="true"
          />

          {/* Desktop Navigation Links */}
          <ul className="hidden items-center gap-0.5 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`text-[13px] font-medium tracking-tight rounded-full px-3 py-1.5 transition-all duration-200 ${
                      isActive
                        ? "bg-white/10 text-white shadow-inner font-semibold border border-white/10"
                        : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-white/[0.04]"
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

          {/* Action Button: Explore Architecture / Progress */}
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/OpenGPOrg/Inference-System"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Repository"
              className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300 transition-all duration-200 shadow-[0_0_15px_rgba(16,185,129,0.15)] hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]"
            >
              <GithubLogo size={14} weight="fill" />
              <span>GitHub</span>
              <ArrowUpRight size={12} weight="bold" />
            </a>

            <ThemeToggle />

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="interactive-surface flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--surface-base)] text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] md:hidden"
            >
              <span className="relative flex h-4 w-4 flex-col items-center justify-center">
                <span
                  className={`absolute h-0.5 w-3.5 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen ? "rotate-45" : "-translate-y-1"
                  }`}
                />
                <span
                  className={`absolute h-0.5 w-3.5 rounded-full bg-current transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute h-0.5 w-3.5 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen ? "-rotate-45" : "translate-y-1"
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Full-height mobile drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!menuOpen}
        style={{ backgroundColor: "var(--drawer-bg)" }}
        className={`fixed inset-0 z-40 backdrop-blur-2xl transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex h-full flex-col justify-between px-6 pb-8 pt-24">
          <ul className="flex flex-col gap-2">
            {NAV_ITEMS.map((item, index) => {
              const isActive = activeId === item.id;
              const delayMs = Math.min(index * 50, 300);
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
                    className={`heading-5 block rounded-2xl px-4 py-3 border transition-all ${
                      isActive
                        ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 font-semibold"
                        : "border-transparent text-[var(--ink-primary)] hover:bg-white/[0.04]"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="border-t border-[var(--border-hairline)] pt-6 space-y-3">
            <a
              href="https://github.com/OpenGPOrg/Inference-System"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full rounded-xl bg-emerald-500 py-3 text-sm font-semibold text-emerald-950 shadow-lg shadow-emerald-500/20"
            >
              <GithubLogo size={18} weight="fill" />
              <span>Explore GitHub Repository</span>
              <ArrowUpRight size={15} weight="bold" />
            </a>
            <div className="text-center">
              <p className="caption-2 text-[var(--ink-secondary)]">
                Team OpenGP Final Year Research Project
              </p>
              <p className="caption-4 mt-0.5 text-[var(--ink-tertiary)]">
                Supervised by Dr. Adeesha Wijayasiri
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
