import { motion } from "motion/react";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa";
import { navLinks } from "../data/navigation.js";
import { contactInfo, personalInfo } from "../data/personalInfo.js";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#060a12]">

      {/* Top Accent Line */}

      <div
        className="absolute inset-x-0 top-0 h-px
        bg-gradient-to-r from-transparent
        via-cyan-400/50 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-6 pb-8 pt-16">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3"
        >

          {/* Personal Branding */}

          <div>
            <a
              href="#home"
              className="inline-block text-3xl font-bold tracking-wide"
            >
              {personalInfo.initials}<span className="text-cyan-400">.</span>
            </a>

            <h3 className="mt-5 text-xl font-semibold text-white">
              {personalInfo.name}
            </h3>

            <p className="mt-2 text-sm font-medium text-cyan-400">
              {personalInfo.role}
            </p>

            <p className="mt-4 max-w-sm text-sm leading-7 text-gray-400">
              Building for the web, learning every day,
              and improving with every project.
              I enjoy turning ideas into practical
              and user-friendly applications.
            </p>

            {/* Social Media Links */}

            <div className="mt-6 flex flex-wrap gap-3">

              {[
                {
                  name: "GitHub",
                  icon: Github,
                  link: contactInfo.github,
                },
                {
                  name: "LinkedIn",
                  icon: Linkedin,
                  link: contactInfo.linkedin,
                },
                {
                  name: "Email",
                  icon: Mail,
                  link: contactInfo.email
                    ? `mailto:${contactInfo.email}`
                    : "",
                },
              ].map((social) => {
                const SocialIcon = social.icon;

                const iconClass =
                  "flex h-11 w-11 items-center justify-center " +
                  "rounded-xl border border-white/10 " +
                  "bg-white/[0.03] text-gray-400 transition-all " +
                  "duration-300 hover:-translate-y-1 " +
                  "hover:border-cyan-400/50 hover:bg-cyan-400/10 " +
                  "hover:text-cyan-400";

                return social.link ? (
                  <a
                    key={social.name}
                    href={social.link}
                    target={
                      social.name === "Email"
                        ? undefined
                        : "_blank"
                    }
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className={iconClass}
                  >
                    <SocialIcon size={19} />
                  </a>
                ) : (
                  <span
                    key={social.name}
                    title={`${social.name} link not added yet`}
                    className={`${iconClass} cursor-not-allowed opacity-40`}
                  >
                    <SocialIcon size={19} />
                  </span>
                );
              })}

            </div>
          </div>

          {/* Quick Navigation */}

          <div className="lg:mx-auto">

            <h3 className="text-lg font-semibold text-white">
              Quick Links
            </h3>

            <div className="mt-6 flex flex-col items-start gap-4">

              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="group flex items-center gap-2
                  text-sm text-gray-400 transition-all
                  duration-300 hover:translate-x-1
                  hover:text-cyan-400"
                >
                  <span
                    className="h-px w-3 bg-gray-600
                    transition-all group-hover:w-5
                    group-hover:bg-cyan-400"
                  />

                  {link.name}
                </a>
              ))}

            </div>
          </div>

          {/* Contact & Availability */}

          <div>

            <h3 className="text-lg font-semibold text-white">
              Let's Connect
            </h3>

            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400">
              Open to entry-level software development roles,
              frontend opportunities, and meaningful collaborations.
            </p>

            {/* Availability Indicator */}

            <div className="mt-5 flex items-center gap-3">

              <span className="relative flex h-2.5 w-2.5">

                <span
                  className="absolute inline-flex h-full w-full
                  animate-ping rounded-full bg-green-400 opacity-50"
                />

                <span
                  className="relative inline-flex h-2.5 w-2.5
                  rounded-full bg-green-400"
                />

              </span>

              <span className="text-sm text-green-400">
                Open to opportunities
              </span>

            </div>

            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2
              rounded-xl border border-cyan-400/30
              bg-cyan-400/5 px-5 py-3 text-sm font-medium
              text-cyan-400 transition-all
              hover:bg-cyan-400 hover:text-[#080d18]"
            >
              Get In Touch
              <ArrowUpRight size={17} />
            </a>

          </div>

        </motion.div>

        {/* Footer Bottom */}

        <div
          className="mt-12 flex flex-col items-center
          justify-between gap-6 border-t border-white/10
          pt-8 text-center md:flex-row md:text-left"
        >

          {/* Copyright */}

          <div>

            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} {personalInfo.name}.
              All rights reserved.
            </p>

            <p className="mt-2 text-xs leading-6 text-gray-500">
              Built with{" "}
              <span className="text-cyan-400">React</span>
              {", "}
              <span className="text-cyan-400">Tailwind CSS</span>
              {" & "}
              <span className="text-cyan-400">Motion</span>.
            </p>

          </div>

          {/* Back To Top Button */}

          <motion.button
            type="button"
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.95 }}
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            aria-label="Back to top"
            className="group flex cursor-pointer items-center
            gap-3 rounded-xl border border-white/10
            bg-white/[0.03] px-4 py-3 text-sm text-gray-400
            transition-all hover:border-cyan-400/40
            hover:text-cyan-400"
          >
            Back to top

            <ArrowUp
              size={18}
              className="transition-transform
              group-hover:-translate-y-1"
            />

          </motion.button>

        </div>
      </div>
    </footer>
  );
}
