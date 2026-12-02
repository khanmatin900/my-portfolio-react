import { motion } from "motion/react";
import { ExternalLink, Code2 } from "lucide-react";

export default function ProjectCard({ project, index }) {
  const ProjectIcon = project.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
      }}
      className={`group overflow-hidden rounded-3xl border
        bg-white/[0.03] transition-all duration-300
        hover:border-cyan-400/50
        hover:shadow-[0_0_30px_rgba(34,211,238,0.08)]
        ${
          project.featured
            ? "border-cyan-400/30 sm:col-span-2"
            : "border-white/10"
        }`}
    >

      <div
        className={
          project.featured
            ? "grid h-full lg:grid-cols-2"
            : "flex h-full flex-col"
        }
      >

        {/* Project Image */}

        <div
          className={`relative flex items-center justify-center
            overflow-hidden bg-gradient-to-br
            from-cyan-500/10 via-[#101827] to-blue-950/30
            ${
              project.featured
                ? "min-h-64 lg:min-h-full"
                : "h-52"
            }`}
        >
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full
              object-cover transition-transform duration-500
              group-hover:scale-105"
            />
          ) : (
            <div className="flex h-24 w-24 items-center
              justify-center rounded-3xl border
              border-cyan-400/20 bg-cyan-400/5
              text-cyan-400 transition-transform
              duration-300 group-hover:scale-110"
            >
              <ProjectIcon size={45} strokeWidth={1.5} />
            </div>
          )}

          {project.featured && (
            <span className="absolute left-5 top-5
              rounded-full border border-cyan-400/30
              bg-[#080d18]/90 px-4 py-2 text-xs
              font-semibold text-cyan-400"
            >
              FEATURED PROJECT
            </span>
          )}
        </div>

        {/* Project Details */}

        <div className="flex flex-1 flex-col p-6 sm:p-8">

          <p className="text-xs font-medium uppercase
            tracking-widest text-cyan-400"
          >
            {project.category}
          </p>

          <h3 className="mt-3 text-2xl font-bold
            transition-colors group-hover:text-cyan-400"
          >
            {project.title}
          </h3>

          <p className="mt-4 text-sm leading-7 text-gray-400">
            {project.description}
          </p>

          {/* Technologies */}

          {project.technologies.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border
                    border-cyan-400/15 bg-cyan-400/5
                    px-3 py-1.5 text-xs text-cyan-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {/* Project Links */}

          <div className="mt-auto pt-7">
            <div className="flex flex-wrap gap-3">

              {project.liveLink ? (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2
                    rounded-xl bg-cyan-400 px-4 py-3
                    text-sm font-semibold text-[#080d18]
                    transition hover:bg-cyan-300"
                >
                  <ExternalLink size={16} />
                  Live Demo
                </a>
              ) : (
                <span
                  title="Live demo link not added yet"
                  className="inline-flex cursor-not-allowed
                    items-center gap-2 rounded-xl
                    border border-white/10 px-4 py-3
                    text-sm text-gray-500"
                >
                  <ExternalLink size={16} />
                  Live Demo
                </span>
              )}

              {project.githubLink ? (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2
                    rounded-xl border border-white/15
                    px-4 py-3 text-sm text-gray-300
                    transition hover:border-cyan-400
                    hover:text-cyan-400"
                >
                  <Code2 size={18} />
                  Source Code
                </a>
              ) : (
                <span
                  title="GitHub link not added yet"
                  className="inline-flex cursor-not-allowed
                    items-center gap-2 rounded-xl
                    border border-white/10 px-4 py-3
                    text-sm text-gray-500"
                >
                  <Code2 size={18} />
                  Source Code
                </span>
              )}

            </div>
          </div>

        </div>
      </div>
    </motion.article>
  );
}
