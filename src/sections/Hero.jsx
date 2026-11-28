
import React from "react";
import { Button } from "../components/Button";
import { ArrowRight, Download, ChevronDown } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const socialLinks = [
  { icon: FaGithub, href: "https://github.com/ankitabansal-official", label: "GitHub" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/ankita-bansal-0b2690448/", label: "LinkedIn" },
];

const dots = Array.from({ length: 30 }, (_, i) => ({
  left: `${(i * 37 + 13) % 100}%`,
  top: `${(i * 53 + 17) % 100}%`,
  duration: `${15 + (i % 5) * 4}s`,
  delay: `${(i % 6) * 0.8}s`,
}));

export const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center
        overflow-hidden"
    >

      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.png"
          alt="Laptop workspace background"
          className="w-full h-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r
          from-background via-background/90
          via-55% to-background/10"
        />

        <div className="absolute inset-0 bg-gradient-to-b
          from-background/30 via-transparent
          to-background/60"
        />
      </div>

      {/* Decorative Dots */}
      <div className="absolute inset-0 overflow-hidden
        pointer-events-none">
        {dots.map((dot, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full
              bg-primary opacity-40"
            style={{
              left: dot.left,
              top: dot.top,
              animation: `slow-drift ${dot.duration}
                ease-in-out infinite`,
              animationDelay: dot.delay,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-5 sm:px-6 lg:px-8
        relative z-10 w-full
        pt-24 pb-20 sm:pt-28 sm:pb-20
        lg:pt-24 lg:pb-16">

        <div className="max-w-xl lg:max-w-[540px] xl:max-w-[590px]">

          {/* Badge */}
          <div className="animate-fade-in mb-4 sm:mb-5">
            <span className="inline-flex items-center gap-2
              px-3.5 py-2 rounded-full glass
              border border-primary/20
              text-xs sm:text-sm font-medium text-primary">
              <span className="w-2 h-2 bg-primary
                rounded-full animate-pulse" />
              Frontend Developer
              <span className="text-primary/50">·</span>
              React Specialist
            </span>
          </div>

          {/* Heading */}
          <div className="animate-fade-in animation-delay-100">
            <h1 className="text-4xl sm:text-5xl
              lg:text-[3.4rem] xl:text-6xl
              font-bold leading-[1.1]
              tracking-tight text-foreground">

              Passionate About{" "}
              <span className="text-primary glow-text">
                Code,
              </span>

              <br />

              Creative About

              <span className="block font-serif italic
                font-normal text-foreground mt-1">
                Design.
              </span>

            </h1>
          </div>

          {/* Description */}
          <p className="mt-4 sm:mt-5 max-w-lg
            text-sm sm:text-base
            text-muted-foreground
            leading-relaxed
            animate-fade-in animation-delay-200">

            Hi, I'm Ankita — a detail-oriented Frontend Developer
            focused on building modern, interactive, and user-friendly
            web interfaces. I enjoy learning new technologies and
            turning creative concepts into functional digital experiences.

          </p>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-3
            mt-6 sm:mt-7
            animate-fade-in animation-delay-300">

            <a
              href="/Ankita_Resume.pdf"
              download
              className="inline-flex items-center justify-center
                gap-2 px-5 py-2.5 rounded-xl
                bg-primary text-primary-foreground
                text-sm font-semibold
                shadow-lg shadow-primary/20
                hover:shadow-primary/30
                hover:-translate-y-1
                hover:brightness-110
                transition-all duration-300"
            >
              <Download className="w-4 h-4" />
              Download CV
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center
                gap-2 px-5 py-2.5 rounded-xl
                glass border border-border/60
                text-sm font-semibold text-foreground
                hover:border-primary/40
                hover:text-primary
                hover:-translate-y-1
                transition-all duration-300"
            >
              Let's Talk
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 mt-6
            animate-fade-in animation-delay-400">

            <span className="text-xs sm:text-sm
              font-medium text-muted-foreground">
              Find me on
            </span>

            <div className="w-8 h-px bg-border" />

            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-xl glass
                    border border-border/50
                    flex items-center justify-center
                    text-foreground
                    hover:text-primary
                    hover:border-primary/40
                    hover:bg-primary/10
                    hover:-translate-y-1
                    transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-3 sm:bottom-5
        left-1/2 -translate-x-1/2
        animate-fade-in animation-delay-800">

        <a
          href="#skills"
          className="flex flex-col items-center gap-1
            text-muted-foreground hover:text-primary
            transition-colors duration-300"
        >
          <span className="text-[10px] uppercase tracking-[0.2em]">
            Scroll to explore
          </span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </a>
      </div>

    </section>
  );
};
