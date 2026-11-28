
import React from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

const socialLinks = [
  {
    icon: FaGithub,
    href: "https://github.com/ankitabansal-official",
    label: "GitHub",
  },
  {
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/ankita-bansal-0b2690448/",
    label: "LinkedIn",
  },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border/60 overflow-hidden">

      {/* Subtle Background Glow */}
      <div className="absolute bottom-0 left-1/2
        -translate-x-1/2 w-96 h-40
        bg-primary/5 rounded-full blur-3xl
        pointer-events-none"
      />

      <div className="container mx-auto px-5 sm:px-6 lg:px-8
        relative z-10">

        <div className="max-w-6xl mx-auto py-10 sm:py-12">

          {/* Main Footer Content */}
          <div className="flex flex-col sm:flex-row
            items-center justify-between gap-7">

            {/* Logo and Description */}
            <div className="text-center sm:text-left">

              <a
                href="#"
                className="inline-flex items-center gap-2
                  text-2xl font-bold tracking-tight
                  text-foreground hover:text-primary
                  transition-colors duration-300"
              >
                AB<span className="text-primary">.</span>
              </a>

              <p className="text-xs sm:text-sm
                text-muted-foreground mt-2">
                Building digital experiences with creativity and code.
              </p>

            </div>

            {/* Social and Back to Top */}
            <div className="flex items-center gap-3">

              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-11 h-11 rounded-xl glass
                      border border-border/60
                      flex items-center justify-center
                      text-muted-foreground
                      hover:text-primary
                      hover:border-primary/40
                      hover:bg-primary/10
                      hover:-translate-y-1
                      transition-all duration-300"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}

              <a
                href="#home"
                aria-label="Back to top"
                className="w-11 h-11 rounded-xl
                  bg-primary text-primary-foreground
                  flex items-center justify-center
                  shadow-lg shadow-primary/20
                  hover:scale-105 hover:-translate-y-1
                  hover:brightness-110
                  transition-all duration-300"
              >
                <ArrowUp className="w-5 h-5" />
              </a>

            </div>

          </div>

          {/* Divider */}
          <div className="h-px bg-border/60 my-7" />

          {/* Bottom Footer */}
          <div className="flex flex-col sm:flex-row
            items-center justify-between gap-3">

            <p className="text-xs text-muted-foreground text-center">
              © {currentYear} Ankita Bansal. All rights reserved.
            </p>

            <p className="text-xs text-muted-foreground
              flex items-center gap-1.5">
              Designed & built with
              <span className="text-primary">♥</span>
              using React
            </p>

          </div>

        </div>
      </div>
    </footer>
  );
};
