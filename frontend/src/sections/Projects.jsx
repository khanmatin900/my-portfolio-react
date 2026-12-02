import { motion } from "motion/react";
import { projects } from "../data/projects.js";
import ProjectCard from "../components/ProjectCard.jsx";
import SectionHeading from "../components/SectionHeading.jsx";

export default function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 border-t border-white/10 py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading eyebrow="WHAT I'VE BUILT" title="My" accent="Projects">
            A collection of projects I've built to apply my skills, explore new technologies, and improve as a developer. Each project reflects something I've learned along the way.
          </SectionHeading>
        </motion.div>

        {/* Project Cards */}

        <div className="mt-12 grid gap-6 sm:grid-cols-2">

          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
