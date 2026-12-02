import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa";
import { contactInfo, personalInfo } from "../data/personalInfo.js";

export default function Hero() {
  return (
          <section
            id="home"
            className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 pb-16 pt-32"
          >
            <div className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

            <div className="relative grid w-full items-center gap-14 md:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <p className="mb-5 flex items-center gap-3 text-sm font-medium tracking-[0.25em] text-cyan-400">
                  <span className="h-px w-10 bg-cyan-400" />
                  HELLO, I'M
                </p>

                <h1 className="text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
                  {personalInfo.firstName}
                  <span className="block text-cyan-400">{personalInfo.lastName}.</span>
                </h1>

                <h2 className="mt-6 text-xl font-medium text-gray-300 sm:text-2xl">
      {personalInfo.role}
    </h2>

    <p className="mt-3 text-sm font-medium tracking-wide text-cyan-400 sm:text-base">
      {personalInfo.focus}
    </p>

    <p className="mt-5 max-w-xl text-base leading-8 text-gray-400">
      I enjoy building responsive and interactive web applications
      with React and JavaScript. I'm currently expanding my skills
      in Python, backend development, and databases to become a
      more versatile developer.
    </p>

                <div className="mt-9 flex flex-wrap gap-4">
                  <a
                    href="#projects"
                    className="inline-flex items-center rounded-full bg-cyan-400 px-7 py-3 font-semibold text-[#080d18] transition hover:bg-cyan-300"
                  >
                    View My Work <ArrowUpRight size={18} className="ml-2" />
                  </a>

                  <a
                    href="#contact"
                    className="inline-flex items-center rounded-full border border-white/20 px-7 py-3 font-medium text-white transition hover:border-cyan-400 hover:text-cyan-400"
                  >
                    Contact Me
                  </a>
                </div>

                <div className="mt-10 flex items-center gap-5">
                  <a
                    href={contactInfo.github || "#contact"}
                    target={contactInfo.github ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={contactInfo.github ? "GitHub profile" : "GitHub profile (coming soon)"}
                    className="text-gray-400 transition hover:text-cyan-400"
                  >
                    <Github size={22} />
                  </a>
                  <a
                    href={contactInfo.linkedin || "#contact"}
                    target={contactInfo.linkedin ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={contactInfo.linkedin ? "LinkedIn profile" : "LinkedIn profile (coming soon)"}
                    className="text-gray-400 transition hover:text-cyan-400"
                  >
                    <Linkedin size={22} />
                  </a>
                </div>
              </motion.div>

              {/* Decorative profile graphic */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.2 }}
                className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center"
              >
                <div className="absolute inset-5 rounded-full border border-cyan-400/20" />
                <div className="absolute inset-12 rounded-full border border-cyan-400/20" />
                <div className="absolute inset-20 rounded-full bg-cyan-400/10 blur-3xl" />

                <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-cyan-300/40 bg-gradient-to-br from-cyan-400/20 to-blue-900/40 shadow-[0_0_80px_rgba(34,211,238,0.15)] sm:h-72 sm:w-72">
                  <span className="text-8xl font-bold text-cyan-300">{personalInfo.initials}</span>
                </div>

                <div className="absolute right-2 top-12 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-cyan-300 backdrop-blur-lg sm:right-0">
                  Building with React
                </div>

                <div className="absolute bottom-12 left-0 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-cyan-300 backdrop-blur-lg">
                  Learning Python
                </div>
              </motion.div>
            </div>
          </section>
  );
}
