
import React from "react";
import { Award, ExternalLink, ArrowUpRight } from "lucide-react";

const certifications = [
  {
    title: "React.js Development",
    description:
      "Gained practical knowledge of React.js, component-based architecture, state management, hooks, and building dynamic and interactive user interfaces.",
    skills: ["React", "JSX", "Hooks", "API Integration"],
    credential: "https://drive.google.com/file/d/1ku4uQMyfgm3gusRCzShCbgHFT8PME1c9/view",
  },
  {
    title: "JavaScript Programming",
    description:
      "Developed a strong understanding of JavaScript concepts, including ES6 features, functions, arrays, objects, DOM manipulation, and interactive web development.",
    skills: ["JavaScript", "ES6", "DOM", "Programming"],
    credential: "https://drive.google.com/file/d/1eYos8tSZghE0GC-10p3ah2XmbNV48r13/view",
  },
  {
    title: "HTML & CSS Web Development",
    description:
      "Learned how to structure web pages using HTML, create semantic layouts, build accessible forms, and organize content effectively.",
    skills: ["HTML5", "Semantic HTML", "Forms", "Web Structure"],
    credential: "https://drive.google.com/file/d/1RSeXnQOHFKZT5x9-MoGL6frhe7zds6mo/view",
  },
];

export const Certifications = () => {
  return (
    <section
      id="certifications"
      className="py-16 sm:py-20 lg:py-24 relative overflow-hidden"
    >

      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2
        w-[500px] h-[500px] md:w-[700px] md:h-[700px]
        bg-primary/5 rounded-full blur-3xl
        -translate-x-1/2 -translate-y-1/2
        pointer-events-none"
      />

      <div className="container mx-auto px-5 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="max-w-5xl mx-auto text-center
          mb-9 md:mb-12 animate-fade-in">

          <span className="inline-flex items-center gap-3
            text-xs sm:text-sm font-medium tracking-[0.2em]
            uppercase text-primary mb-4">
            <span className="w-7 h-px bg-primary" />
            My Achievements
            <span className="w-7 h-px bg-primary" />
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl
            font-bold leading-[1.15] text-foreground">
            Learning Never Stops,
            <span className="block sm:inline font-serif italic
              font-normal text-primary sm:ml-2">
              Growth Never Ends.
            </span>
          </h2>

          <p className="mt-4 sm:mt-5 text-sm sm:text-base
            text-muted-foreground leading-relaxed
            max-w-2xl mx-auto">
            A collection of certifications and learning milestones
            that reflect my commitment to continuous learning,
            skill development, and personal growth.
          </p>

        </div>

        {/* Certifications Grid */}
        <div className="max-w-5xl mx-auto grid
          grid-cols-1 md:grid-cols-2
          gap-4 sm:gap-5 lg:gap-6">

          {certifications.map((certification, idx) => (
            <div
              key={certification.title}
              className="group relative glass rounded-2xl
                p-5 sm:p-6
                border border-border/60
                hover:border-primary/40
                hover:-translate-y-1
                hover:shadow-xl hover:shadow-primary/10
                transition-all duration-500
                flex flex-col animate-fade-in"
              style={{
                animationDelay: `${idx * 120}ms`,
              }}
            >

              {/* Decorative Glow */}
              <div className="absolute top-0 right-0
                w-32 h-32 rounded-full bg-primary/10
                blur-3xl opacity-0
                group-hover:opacity-100
                transition-opacity duration-500
                pointer-events-none"
              />

              {/* Certificate Icon */}
              <div className="relative flex items-center
                justify-between mb-5">

                <div className="w-12 h-12 sm:w-14 sm:h-14
                  rounded-xl bg-primary/10
                  border border-primary/10
                  flex items-center justify-center
                  group-hover:bg-primary/15
                  group-hover:scale-105
                  transition-all duration-300">

                  <Award className="w-6 h-6 sm:w-7 sm:h-7
                    text-primary" />
                </div>

                <span className="text-xs font-semibold
                  tracking-widest text-muted-foreground/60">
                  0{idx + 1}
                </span>

              </div>

              {/* Certificate Details */}
              <div className="relative">

                <h3 className="text-lg sm:text-xl
                  font-bold tracking-tight
                  text-foreground
                  group-hover:text-primary
                  transition-colors duration-300">
                  {certification.title}
                </h3>

                <p className="text-xs sm:text-sm
                  text-muted-foreground
                  leading-relaxed mt-3 mb-5">
                  {certification.description}
                </p>

              </div>

              {/* Skills */}
              <div className="relative flex flex-wrap gap-2
                mb-6 mt-auto pt-4 border-t border-border/50">

                {certification.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg
                      bg-primary/[0.06]
                      text-[11px] sm:text-xs font-medium
                      border border-primary/10
                      text-muted-foreground
                      hover:bg-primary/10
                      hover:border-primary/30
                      hover:text-primary
                      transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}

              </div>

              {/* Certificate Link */}
              <a
                href={certification.credential}
                target="_blank"
                rel="noopener noreferrer"
                className="relative flex items-center
                  justify-between gap-3
                  px-4 py-3 rounded-xl
                  bg-primary/[0.06]
                  border border-primary/15
                  text-primary
                  hover:bg-primary
                  hover:text-primary-foreground
                  hover:border-primary
                  transition-all duration-300 group/link"
              >

                <span className="text-xs sm:text-sm font-semibold">
                  View Certificate
                </span>

                <div className="w-7 h-7 rounded-lg
                  flex items-center justify-center
                  bg-primary/10
                  group-hover/link:bg-white/20
                  transition-colors duration-300">

                  <ArrowUpRight className="w-4 h-4
                    group-hover/link:translate-x-0.5
                    group-hover/link:-translate-y-0.5
                    transition-transform duration-300" />

                </div>

              </a>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};
