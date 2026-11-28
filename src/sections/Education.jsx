
import React from "react";
import { GraduationCap, CalendarDays } from "lucide-react";

const education = [
  {
    period: "2020 — 2022",
    degree: "Master of Science (Mathematics)",
    institution: "Maharaja Agrasen University, Himachal Pradesh",
    details: ["GPA: 9.52"],
  },
  {
    period: "2017 — 2020",
    degree: "Bachelor of Science (Non Medical)",
    institution:
      "Baddi University of Emerging Sciences and Technology, Himachal Pradesh",
    details: ["GPA: 9.83"],
  },
  {
    period: "2016 — 2017",
    degree: "Higher Secondary Education",
    institution: "Vivek International Public School, H.P.",
    details: ["Class XII", "Percentage: 83.8%"],
  },
  {
    period: "2015 — 2016",
    degree: "Secondary Education",
    institution: "Vivek International Public School, H.P.",
    details: ["Class X", "GPA: 9.6"],
  },
];

export const Education = () => {
  return (
    <section
      id="education"
      className="py-16 sm:py-20 lg:py-24 relative overflow-hidden"
    >

      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/4
        w-72 h-72 md:w-96 md:h-96
        bg-primary/5 rounded-full blur-3xl
        -translate-y-1/2 pointer-events-none"
      />

      <div className="container mx-auto px-5 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="max-w-5xl mx-auto mb-10 md:mb-12
          text-center animate-fade-in">

          <span className="inline-flex items-center justify-center gap-3
            text-xs sm:text-sm font-medium
            tracking-[0.2em] uppercase text-primary mb-4">
            <span className="w-7 h-px bg-primary" />
            My Education
            <span className="w-7 h-px bg-primary" />
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl
            font-bold leading-[1.15] text-foreground">
            Learning Today,
            <span className="block sm:inline font-serif italic
              font-normal text-primary sm:ml-2">
              Building Tomorrow.
            </span>
          </h2>

          <p className="mt-4 sm:mt-5 text-sm sm:text-base
            text-muted-foreground leading-relaxed
            max-w-2xl mx-auto">
            My academic journey has helped me build a strong
            foundation of knowledge, develop problem-solving
            abilities, and discover my passion for technology
            and development.
          </p>

        </div>

        {/* Education Timeline */}
        <div className="max-w-4xl mx-auto relative">

          {/* Timeline Line */}
          <div className="absolute left-[7px] md:left-1/2
            top-3 bottom-3 w-[2px]
            bg-gradient-to-b from-primary/70
            via-primary/30 to-transparent
            md:-translate-x-1/2"
          />

          <div className="space-y-5 sm:space-y-6">

            {education.map((edu, idx) => (
              <div
                key={edu.degree}
                className="relative grid md:grid-cols-2
                  gap-4 md:gap-0 animate-fade-in"
                style={{
                  animationDelay: `${idx * 120}ms`,
                }}
              >

                {/* Timeline Dot */}
                <div className="absolute left-[1px] md:left-1/2
                  top-6 w-4 h-4 rounded-full
                  bg-primary border-[3px] border-background
                  md:-translate-x-1/2 z-10
                  shadow-[0_0_12px_rgba(32,178,166,0.4)]"
                />

                {/* Education Card */}
                <div
                  className={`pl-8 md:pl-0 ${
                    idx % 2 === 0
                      ? "md:pr-10 md:text-right"
                      : "md:col-start-2 md:pl-10"
                  }`}
                >

                  <div className="group relative glass
                    rounded-2xl p-5 sm:p-6
                    border border-border/60
                    hover:border-primary/40
                    hover:-translate-y-1
                    hover:shadow-xl hover:shadow-primary/5
                    transition-all duration-300">

                    {/* Date */}
                    <div className={`flex items-center gap-2 mb-3
                      ${idx % 2 === 0 ? "md:justify-end" : ""}`}>

                      <CalendarDays className="w-4 h-4 text-primary" />

                      <span className="text-xs sm:text-sm
                        font-semibold tracking-wide text-primary">
                        {edu.period}
                      </span>

                    </div>

                    {/* Degree */}
                    <h3 className="text-lg sm:text-xl
                      font-bold text-foreground
                      leading-snug
                      group-hover:text-primary
                      transition-colors duration-300">
                      {edu.degree}
                    </h3>

                    {/* Institution */}
                    <div className={`flex items-start gap-2 mt-2
                      ${idx % 2 === 0
                        ? "md:justify-end"
                        : ""}`}>

                      <GraduationCap className="w-4 h-4
                        shrink-0 mt-0.5 text-muted-foreground" />

                      <p className="text-xs sm:text-sm
                        text-muted-foreground leading-relaxed">
                        {edu.institution}
                      </p>

                    </div>

                    {/* Academic Details */}
                    <div className={`flex flex-wrap gap-2 mt-5
                      pt-4 border-t border-border/50
                      ${idx % 2 === 0
                        ? "md:justify-end"
                        : ""}`}>

                      {edu.details.map((detail) => (
                        <span
                          key={detail}
                          className="px-3 py-1.5 rounded-lg
                            bg-primary/[0.06]
                            border border-primary/10
                            text-[11px] sm:text-xs
                            font-semibold text-primary
                            hover:bg-primary/10
                            transition-colors duration-300"
                        >
                          {detail}
                        </span>
                      ))}

                    </div>

                  </div>
                </div>

              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
};
