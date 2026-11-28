
import {
  FaReact,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaGitAlt,
} from "react-icons/fa";

import { SiTailwindcss } from "react-icons/si";

import {
  Smartphone,
  Puzzle,
  Bug,
} from "lucide-react";

const skills = [
  { name: "React JS", icon: FaReact, color: "#61DAFB" },
  { name: "JavaScript", icon: FaJs, color: "#F7DF1E" },
  { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
  { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
  { name: "Node.js", icon: FaNodeJs, color: "#68A063" },
  { name: "Git & GitHub", icon: FaGitAlt, color: "#F05032" },
  { name: "Responsive Design", icon: Smartphone, color: "#34D399" },
  { name: "Component-Based Development", icon: Puzzle, color: "#F59E0B" },
  { name: "Debugging", icon: Bug, color: "#F87171" },
];

export const Skills = () => {
  return (
    <section
      id="skills"
      className="py-20 md:py-24 lg:py-28 relative overflow-hidden"
    >

      {/* Background Glows */}
      <div className="absolute top-1/4 right-0
        w-72 h-72 bg-primary/5 rounded-full
        blur-3xl pointer-events-none" />

      <div className="absolute bottom-1/4 left-0
        w-64 h-64 bg-highlight/5 rounded-full
        blur-3xl pointer-events-none" />

      <div className="container mx-auto px-5 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center
          mb-10 md:mb-14 animate-fade-in">

          <span className="inline-flex items-center justify-center gap-3
            text-xs sm:text-sm font-medium
            tracking-[0.2em] uppercase text-primary mb-4">
            <span className="w-7 h-px bg-primary" />
            Skills & Technologies
            <span className="w-7 h-px bg-primary" />
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl
            font-bold leading-[1.15] text-foreground">
            My Creative
            <span className="font-serif italic font-normal
              text-primary sm:ml-2">
              Toolkit.
            </span>
          </h2>

          <p className="mt-5 text-sm sm:text-base
            text-muted-foreground leading-relaxed
            max-w-2xl mx-auto">
            The technologies, tools, and development skills
            I use to build responsive interfaces, create
            interactive experiences, and bring ideas to life.
          </p>

        </div>

        {/* Skills Grid */}
        <div className="max-w-5xl mx-auto">

          <div className="grid grid-cols-2
            sm:grid-cols-2 lg:grid-cols-3
            gap-3 sm:gap-4 lg:gap-5">

            {skills.map((skill, idx) => {
              const Icon = skill.icon;

              return (
                <div
                  key={skill.name}
                  className="group relative glass rounded-2xl
                    min-h-[90px] sm:min-h-[105px] lg:min-h-[112px]
                    p-4 sm:p-5
                    flex items-center gap-3 sm:gap-4
                    border border-border/60
                    hover:border-primary/40
                    hover:bg-primary/[0.04]
                    hover:-translate-y-1
                    transition-all duration-300
                    overflow-hidden animate-fade-in"
                  style={{
                    animationDelay: `${idx * 80}ms`,
                  }}
                >

                  {/* Hover Glow */}
                  <div
                    className="absolute -right-8 -top-8
                      w-24 h-24 rounded-full blur-3xl
                      opacity-0 group-hover:opacity-20
                      transition-opacity duration-500"
                    style={{ backgroundColor: skill.color }}
                  />

                  {/* Icon */}
                  <div
                    className="relative w-11 h-11 sm:w-13 sm:h-13
                      shrink-0 rounded-xl
                      flex items-center justify-center
                      bg-background/70 border border-border/60
                      group-hover:scale-110 group-hover:rotate-3
                      transition-all duration-300"
                  >
                    <Icon
                      className="text-2xl sm:text-3xl"
                      style={{ color: skill.color }}
                    />
                  </div>

                  {/* Skill Name */}
                  <div className="relative min-w-0">

                    <h3 className="text-xs sm:text-sm lg:text-base
                      font-semibold leading-snug text-foreground
                      group-hover:text-primary
                      transition-colors duration-300">
                      {skill.name}
                    </h3>

                    <div className="mt-2 w-6 h-[2px]
                      rounded-full bg-primary/30
                      group-hover:w-10 group-hover:bg-primary
                      transition-all duration-300" />

                  </div>

                </div>
              );
            })}

          </div>
        </div>

        {/* Bottom Caption */}
        <div className="flex items-center justify-center
          gap-3 mt-8 md:mt-10 animate-fade-in">

          <div className="h-px w-8 bg-primary/40" />

          <span className="text-[10px] sm:text-xs
            tracking-[0.18em] uppercase
            text-muted-foreground">
            Always Learning · Always Building
          </span>

          <div className="h-px w-8 bg-primary/40" />

        </div>

      </div>
    </section>
  );
};
