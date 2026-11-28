
import React, { useEffect, useState } from "react";
import { Button } from "../components/Button";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Certifications" },
  { href: "#education", label: "Education" },
];

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const scrollToContact = () => {
    setIsMobileMenuOpen(false);

    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50
        transition-all duration-300
        ${
          isScrolled
            ? "bg-background/85 backdrop-blur-xl border-border/40 py-3"
            : "bg-transparent py-5"
        }`}
    >
      <nav className="container mx-auto px-5 sm:px-6 lg:px-8
        relative flex items-center justify-between min-h-10">

        {/* Logo */}
        <a
          href="#home"
          className="text-2xl font-bold tracking-tight
            text-foreground hover:text-primary
            transition-colors duration-300 z-10"
        >
          AB<span className="text-primary">.</span>
        </a>

        {/* Desktop Navigation - Exactly Centered */}
        <div className="hidden md:flex items-center
          justify-center absolute left-1/2
          -translate-x-1/2">

          <div className="glass rounded-full p-1.5
            border border-border/50
            flex items-center justify-center gap-1">

            {navLinks.map((link) => (
              <a
                href={link.href}
                key={link.href}
                className="px-3 lg:px-4 py-2
                  text-xs lg:text-sm font-medium
                  text-foreground whitespace-nowrap
                  rounded-full
                  hover:text-primary
                  hover:bg-primary/10
                  transition-all duration-300"
              >
                {link.label}
              </a>
            ))}

          </div>
        </div>

        {/* Desktop Contact Button */}
        <div className="hidden md:block z-10">
          <Button size="sm" onClick={scrollToContact}>
            <span className="flex items-center gap-2">
              Contact Me
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="md:hidden w-10 h-10
            rounded-xl glass border border-border/50
            flex items-center justify-center
            text-foreground hover:text-primary
            hover:border-primary/40
            transition-all duration-300 z-10"
        >
          {isMobileMenuOpen ? (
            <X size={21} />
          ) : (
            <Menu size={21} />
          )}
        </button>

      </nav>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full
          left-0 right-0 px-4 pt-2 animate-fade-in">

          <div className="glass-strong rounded-2xl
            border border-border/60
            shadow-xl shadow-black/10 p-4">

            <div className="flex flex-col gap-1">

              {navLinks.map((link) => (
                <a
                  href={link.href}
                  key={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between
                    px-4 py-3 rounded-xl
                    text-sm font-medium text-foreground
                    hover:text-primary hover:bg-primary/10
                    transition-all duration-300"
                >
                  {link.label}
                  <ArrowUpRight className="w-4 h-4 opacity-50" />
                </a>
              ))}

            </div>

            {/* Mobile Contact */}
            <div className="border-t border-border/50 mt-3 pt-4">
              <Button block onClick={scrollToContact}>
                <span className="flex items-center justify-center gap-2">
                  Contact Me
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </Button>
            </div>

          </div>
        </div>
      )}

    </header>
  );
};
