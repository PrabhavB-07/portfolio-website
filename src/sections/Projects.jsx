import { motion } from "framer-motion";
import tailorcv from "../assets/tailorcv.jpg";

function Projects() {
  const projects = [
    {
      title: "TailorCV — AI Resume Builder",
      description:
        "ATS-friendly AI resume builder that rewrites resumes according to job descriptions and improves interview chances.",
      tech: "React • AI • Firebase • Tailwind",
      image: tailorcv,
      featured: true,
      live: "https://ai-resume-builder-one-beige.vercel.app",
      github: "https://github.com/PrabhavB-07/ai-resume-builder.git",
    },
    {
      title: "Modern Calculator App",
      description:
        "A responsive calculator built using HTML, CSS and JavaScript with a modern glassmorphism-inspired interface.",
      tech: "HTML • CSS • JavaScript",
      image: null,
      featured: false,
      live: "https://prabhavb-07.github.io/calculator-app/",
      github: "https://github.com/PrabhavB-07/calculator-app",
    },
    {
      title: "Portfolio Website",
      description:
        "My personal portfolio website built using React, Tailwind CSS, Framer Motion and Vite. Currently under active development.",
      tech: "React • Tailwind • Framer Motion",
      image: null,
      featured: false,
      live: null,
      github: null,
    },
  ];

  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-4">
          Featured Projects
        </h2>

        <p className="text-center text-gray-400 mb-16">
          Some projects I've built using modern technologies.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
              className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl overflow-hidden"
            >
              {project.featured && (
                <div className="absolute mt-4 ml-4 px-3 py-1 rounded-full text-xs bg-purple-600 z-10">
                  Featured
                </div>
              )}

              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-52 object-cover"
                />
              ) : (
                <div className="h-52 bg-gradient-to-r from-purple-600/30 to-cyan-600/30"></div>
              )}

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3">
                  {project.title}
                </h3>

                <p className="text-gray-400 mb-4">
                  {project.description}
                </p>

                <p className="text-sm text-purple-400 mb-6">
                  {project.tech}
                </p>

                <div className="flex gap-3">
                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 text-center py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 hover:scale-105 transition"
                    >
                      Live Demo
                    </a>
                  ) : (
                    <div className="flex-1 text-center py-3 rounded-xl bg-zinc-800 text-gray-400">
                      In Progress
                    </div>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 text-center py-3 rounded-xl border border-zinc-700 hover:border-purple-500 transition"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;