import { Code2, BookOpen, Smartphone, Brain } from "lucide-react";
import React from "react";

const highlights = [
  {
    icon: Code2,
    title: "Role",
    description: "Frontend Developer",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning",
    description:
      "Always exploring new tools, technologies, and development practices to improve my technical knowledge.",
  },
  {
    icon: Smartphone,
    title: "Responsive Web Design",
    description:
      "Developing websites that provide a smooth and consistent experience across mobile, tablet, and desktop devices.",
  },
  {
    icon: Brain,
    title: "Problem-Solving Mindset",
    description:
      "Enjoy solving coding challenges, debugging errors, and finding effective solutions to development problems.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* {Left Column} */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
                </span>
            </div>

           <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Building My 
              <span className="font-serif font-normal text-foreground">
                {" "}
                Digital Journey.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
                <p>I believe great websites are built with a combination of creativity, curiosity, and clean code. I enjoy finding the perfect balance between beautiful designs and meaningful functionality.</p>
                <p>As a Frontend Developer, I enjoy bringing ideas to life through interactive designs and smooth user experiences. My focus is on creating responsive interfaces that look great and work seamlessly across all devices.</p>
                <p>I'm constantly learning, exploring modern development tools, and improving my ability to turn concepts into reality. I love experimenting with new technologies and discovering better ways to approach development.</p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
                <p className="text-lg font-medium italic text-foreground">
                    Every project I build teaches me something new and motivates me to become better than yesterday. I see every challenge as an opportunity to grow, improve my skills, and become a better developer.
                </p>
            </div>
          </div>

          {/* Right Column - Hilights */}
            <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
                 ))}
          </div>
        </div>
      </div>
    </section>
  );
};
