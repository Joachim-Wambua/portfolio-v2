"use client";
import { useEffect } from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import Image from "next/image";

export function Studio() {
  function intro() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.querySelector(".intro")?.animate(
      [
        { opacity: 1, transform: "translateY(0)" },
        { opacity: 1, offset: 0.46, transform: "translateY(0)" },
        { opacity: 0, transform: "translateY(-100%)" },
      ],
      { duration: 540, easing: "ease-in-out" },
    );
  }
  useEffect(() => {
    try {
      if (!sessionStorage.getItem("jm-seen")) {
        intro();
        sessionStorage.setItem("jm-seen", "1");
      }
    } catch {}
  }, []);
  return (
    <>
      <div className="intro" aria-hidden="true">
        <Image
          src="/images/kim-brand.png"
          alt=""
          width={160}
          height={160}
          className="intro-logo"
        />
      </div>
      <header id="home">
        <Link className="logo" href="/" aria-label="Home">
          {/* Light Mode Logo */}
          <Image
            src="/images/kim-brand-dark.png"
            alt="Personal Logo"
            width={120}
            height={120}
            className="brand-logo logo-light"
          />

          {/* Dark Mode Logo */}
          <Image
            src="/images/kim-brand.png"
            alt="Personal Logo"
            width={120}
            height={120}
            className="brand-logo logo-dark"
          />
        </Link>
        <nav aria-label="Primary">
          <Link className="nav-link" href="/projects">Projects</Link>
          <Link className="nav-link" href="/about">About</Link>
          <ThemeToggle />
        </nav>
      </header>
    </>
  );
}
export function Reveal({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="reveal"
      ref={(node) => {
        if (!node || !("IntersectionObserver" in window)) return;
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting) return;
            observer.disconnect();
            if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            node.animate(
              [
                { opacity: 0.15, transform: "translateY(28px)" },
                { opacity: 1, transform: "translateY(0)" },
              ],
              { duration: 480, easing: "ease-out" },
            );
          },
          { threshold: 0.08 },
        );
        observer.observe(node);
        return () => observer.disconnect();
      }}
    >
      {children}
    </div>
  );
}
