
import React from "react";
import { FaLinkedin } from "react-icons/fa";
import {
  Mail,
  Briefcase,
  ArrowUpRight,
} from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "ankitabansal648@gmail.com",
    href: "mailto:ankitabansal648@gmail.com",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "Connect with me",
    href: "https://www.linkedin.com/in/ankita-bansal-0b2690448/",
  },
];

export const Contact = () => {
  return (
    <section
      id="contact"
      className="py-20 md:py-24 lg:py-28 relative overflow-hidden"
    >

      {/* Background Glows */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-1/4
          w-72 h-72 bg-primary/5 rounded-full blur-3xl" />

        <div className="absolute bottom-1/4 right-1/4
          w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-5 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="max-w-3xl mx-auto text-center
          mb-10 md:mb-12 animate-fade-in">

          <span className="inline-flex items-center justify-center gap-3
            text-xs sm:text-sm font-medium
            tracking-[0.2em] uppercase text-primary mb-4">
            <span className="w-7 h-px bg-primary" />
            Get In Touch
            <span className="w-7 h-px bg-primary" />
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl
            font-bold leading-[1.15] text-foreground">
            Let's Work
            <span className="font-serif italic font-normal
              text-primary sm:ml-2">
              Together.
            </span>
          </h2>

          <p className="mt-5 text-sm sm:text-base
            text-muted-foreground leading-relaxed
            max-w-2xl mx-auto">
            Looking for a dedicated developer for your team?
            I'm open to exciting job opportunities, internships,
            and projects where I can contribute my skills
            and continue growing.
          </p>

        </div>

        {/* Main Contact Card */}
        <div className="max-w-4xl mx-auto glass rounded-3xl
          border border-border/60 overflow-hidden
          animate-fade-in">

          <div className="grid md:grid-cols-[1.1fr_0.9fr]">

            {/* Contact Details */}
            <div className="p-6 sm:p-8 lg:p-10">

              <div className="mb-6">
                <span className="text-xs font-semibold
                  tracking-[0.18em] uppercase text-primary">
                  Let's Connect
                </span>

                <h3 className="text-xl sm:text-2xl
                  font-bold text-foreground mt-2">
                  Contact Information
                </h3>

                <p className="text-sm text-muted-foreground mt-2">
                  Feel free to reach out. I'd love to hear from you!
                </p>
              </div>

              {/* Contact Links */}
              <div className="space-y-3">

                {contactInfo.map((item, i) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.label === "LinkedIn" ? "_blank" : undefined}
                      rel={item.label === "LinkedIn"
                        ? "noopener noreferrer"
                        : undefined}
                      className="group flex items-center gap-4
                        p-4 rounded-2xl
                        bg-background/50 border border-border/50
                        hover:border-primary/40 hover:bg-primary/[0.04]
                        hover:-translate-y-0.5
                        transition-all duration-300"
                    >

                      <div className="w-11 h-11 shrink-0
                        rounded-xl bg-primary/10
                        flex items-center justify-center
                        group-hover:bg-primary/15
                        group-hover:scale-105
                        transition-all duration-300">

                        <Icon className="w-5 h-5 text-primary" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-muted-foreground mb-1">
                          {item.label}
                        </p>

                        <p className="text-sm sm:text-base
                          font-semibold text-foreground
                          group-hover:text-primary
                          transition-colors break-all">
                          {item.value}
                        </p>
                      </div>

                      <ArrowUpRight className="w-4 h-4 shrink-0
                        text-muted-foreground
                        group-hover:text-primary
                        group-hover:translate-x-0.5
                        group-hover:-translate-y-0.5
                        transition-all duration-300" />

                    </a>
                  );
                })}

              </div>
            </div>

            {/* Availability */}
            <div className="relative p-6 sm:p-8 lg:p-10
              bg-primary/[0.04] border-t md:border-t-0
              md:border-l border-border/50
              flex flex-col justify-center">

              {/* Decorative Glow */}
              <div className="absolute top-0 right-0
                w-40 h-40 bg-primary/10
                rounded-full blur-3xl pointer-events-none" />

              <div className="relative">

                {/* Availability Status */}
                <div className="inline-flex items-center gap-2
                  px-3 py-2 rounded-full
                  bg-green-500/10 border border-green-500/20
                  mb-6">

                  <span className="w-2 h-2 bg-green-500
                    rounded-full animate-pulse" />

                  <span className="text-xs font-semibold
                    text-green-600 dark:text-green-400">
                    Open to Opportunities
                  </span>

                </div>

                <h3 className="text-2xl sm:text-3xl
                  font-bold text-foreground leading-tight">
                  Let's build something
                  <span className="block font-serif italic
                    font-normal text-primary mt-1">
                    meaningful.
                  </span>
                </h3>

                <p className="text-sm text-muted-foreground
                  leading-relaxed mt-4">
                  I'm looking for opportunities to apply my
                  technical skills, collaborate with experienced
                  professionals, and contribute to real-world projects.
                </p>

                {/* Availability Tags */}
                <div className="flex flex-wrap gap-2 mt-6">

                  <span className="px-3 py-2 rounded-lg
                    bg-background/70 border border-border/60
                    text-xs font-medium text-foreground">
                    Full-Time Roles
                  </span>

                  <span className="px-3 py-2 rounded-lg
                    bg-background/70 border border-border/60
                    text-xs font-medium text-foreground">
                    Internships
                  </span>

                </div>

                <div className="flex items-center gap-2
                  mt-7 pt-5 border-t border-border/50
                  text-primary">

                  <Briefcase className="w-4 h-4" />

                  <span className="text-xs font-semibold
                    tracking-wide">
                    Available for New Opportunities
                  </span>

                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
