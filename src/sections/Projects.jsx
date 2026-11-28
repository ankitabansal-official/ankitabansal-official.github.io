
import React, { useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "Netflix Clone",
    description:
      "A responsive movie streaming platform inspired by Netflix, featuring dynamic movie listings, search functionality, movie details, and an interactive user interface.",
    image: "/projects/netflex.png",
    video: "https://drive.google.com/file/d/1AshVIEtl44xAgekovUurCQbszDUnouxB/preview",
    tags: ["React.js", "JavaScript", "Tailwind CSS"],
    github: "https://github.com/ankitabansal-official",
  },
  {
    title: "YouTube Clone",
    description:
      "A responsive video-sharing platform inspired by YouTube, featuring video search, dynamic video listings, category filtering, and an interactive video playback experience.",
    image: "/projects/yt-clone.png",
    video: "https://drive.google.com/file/d/1jLRXrZxmFSbokj2eefrQiBW__FH6zRC4/preview",
    tags: ["React", "JavaScript", "Tailwind CSS", "YouTube API"],
    github: "https://github.com/ankitabansal-official",
  },
  {
    title: "Personal Portfolio",
    description:
      "A modern, responsive portfolio website showcasing my skills, projects, certifications, and education. Built with React and styled with Tailwind CSS, featuring smooth animations and a clean UI.",
    image: "/projects/portfolio.png",
    tags: ["React", "Tailwind CSS", "Vite", "Responsive Design"],
    github: "https://github.com/ankitabansal-official",
  },
];

export const Projects = () => {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <section
      id="projects"
      className="py-16 sm:py-20 lg:py-24 relative overflow-hidden"
    >

      {/* Video Modal */}
      {activeVideo && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
          onClick={() => setActiveVideo(null)}
        >
          <div 
            className="relative w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={activeVideo}
              className="w-full h-full"
              allow="autoplay; fullscreen"
              allowFullScreen
              title="Project video preview"
            />
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-colors flex items-center justify-center"
              aria-label="Close video"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Background Glows */}
      <div className="absolute top-1/4 -right-20
        w-72 h-72 md:w-96 md:h-96
        bg-primary/5 rounded-full blur-3xl pointer-events-none"
      />

      <div className="absolute bottom-1/4 -left-20
        w-56 h-56 md:w-72 md:h-72
        bg-highlight/5 rounded-full blur-3xl pointer-events-none"
      />

      <div className="container mx-auto px-5 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="max-w-5xl mx-auto text-center
          mb-9 md:mb-12 animate-fade-in">

          <span className="inline-flex items-center gap-3
            text-xs sm:text-sm font-medium tracking-[0.2em]
            uppercase text-primary mb-4">
            <span className="w-7 h-px bg-primary" />
            Featured Projects
            <span className="w-7 h-px bg-primary" />
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl
            lg:text-5xl xl:text-6xl
            font-bold leading-tight text-foreground
            whitespace-normal lg:whitespace-nowrap">
            Inspired by
            <span className="font-serif italic font-normal text-primary">
              {" "}Real-World Products.
            </span>
          </h2>

          <p className="mt-4 sm:mt-5 text-sm sm:text-base
            text-muted-foreground leading-relaxed
            max-w-2xl mx-auto">
            A collection of frontend recreations inspired by popular
            platforms, built to sharpen my skills in UI design,
            responsive layouts, and interactive web development.
          </p>

        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2
          max-w-5xl mx-auto
          gap-4 sm:gap-5 lg:gap-6 xl:gap-7">

          {projects.map((project, idx) => (
            <div
              key={project.title}
              className="group glass rounded-2xl overflow-hidden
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

              {/* Project Image */}
              <div className="relative overflow-hidden
                aspect-[16/10] xl:aspect-[16/9]">

                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover
                    transition-transform duration-700
                    group-hover:scale-105"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t
                  from-black/60 via-black/5 to-transparent
                  opacity-80"
                />

                {/* Project Number */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4
                  px-3 py-1.5 rounded-full
                  bg-black/50 backdrop-blur-md
                  border border-white/20 text-white
                  text-xs font-semibold tracking-widest">
                  0{idx + 1}
                </div>

                {/* Play Video Button - Center (only if video exists) */}
                {project.video && (
                  <button
                    onClick={() => setActiveVideo(project.video)}
                    className="absolute inset-0 flex items-center justify-center
                      opacity-0 group-hover:opacity-100
                      transition-opacity duration-300"
                    aria-label={`Play ${project.title} video`}
                  >
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full
                      bg-primary/90 backdrop-blur-md
                      border border-white/30
                      flex items-center justify-center
                      shadow-lg shadow-primary/30
                      hover:scale-110 hover:bg-primary
                      transition-all duration-300">
                      <Play className="w-7 h-7 sm:w-8 sm:h-8 text-white fill-white" />
                    </div>
                  </button>
                )}

                {/* Project Actions */}
                <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4
                  flex gap-2 opacity-100
                  md:opacity-0 md:translate-y-2
                  md:group-hover:opacity-100
                  md:group-hover:translate-y-0
                  transition-all duration-300">

                  {/* GitHub */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} source code`}
                    className="w-10 h-10 sm:w-auto sm:h-10
                      sm:px-3.5 rounded-xl
                      flex items-center justify-center gap-2
                      bg-white/15 backdrop-blur-xl
                      border border-white/30 text-white
                      hover:bg-white hover:text-black
                      hover:scale-105 transition-all duration-300"
                  >
                    <FaGithub className="text-base" />
                    <span className="hidden sm:inline text-xs font-semibold">
                      GitHub
                    </span>
                  </a>

                </div>
              </div>

              {/* Project Content */}
              <div className="p-4 sm:p-5 lg:p-5 xl:p-6
                flex flex-col flex-1">

                {/* Project Title */}
                <div className="flex items-center
                  justify-between gap-3 mb-3">

                  <div className="min-w-0">
                    <span className="text-[10px] sm:text-xs
                      font-semibold tracking-[0.16em]
                      uppercase text-primary">
                      Featured Work
                    </span>

                    <h3 className="text-lg sm:text-xl
                      xl:text-2xl font-bold tracking-tight
                      mt-1 text-foreground
                      group-hover:text-primary
                      transition-colors duration-300">
                      {project.title}
                    </h3>
                  </div>

                  <a
                    href={project.title === "Personal Portfolio" ? "#home" : project.github}
                    target={project.title === "Personal Portfolio" ? undefined : "_blank"}
                    rel={project.title === "Personal Portfolio" ? undefined : "noopener noreferrer"}
                    aria-label={project.title === "Personal Portfolio" ? "Back to top" : `View ${project.title} on GitHub`}
                    className="w-9 h-9 sm:w-10 sm:h-10
                      shrink-0 rounded-full
                      flex items-center justify-center
                      border border-border/70 bg-primary/5
                      text-muted-foreground
                      group-hover:bg-primary
                      group-hover:text-primary-foreground
                      group-hover:border-primary
                      group-hover:rotate-45
                      transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </a>

                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm
                  text-muted-foreground
                  leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Technology Tags */}
                <div className="flex flex-wrap gap-2 mt-auto
                  pt-4 border-t border-border/50">

                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-lg
                        bg-primary/[0.06] text-[11px] sm:text-xs
                        font-medium border border-primary/10
                        text-muted-foreground
                        hover:bg-primary/10
                        hover:border-primary/30
                        hover:text-primary
                        transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}

                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};
