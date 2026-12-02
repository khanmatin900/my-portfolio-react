import { motion } from "motion/react";
import { ArrowUpRight, Download } from "lucide-react";
import { personalInfo } from "../data/personalInfo.js";
import SectionHeading from "../components/SectionHeading.jsx";

export default function About() {
  return (
    <section id="about" className="relative border-t border-white/10 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading eyebrow="GET TO KNOW ME" title="About" accent="Me" />

          <div className="mt-12 grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="text-2xl font-semibold">
                I'm a {personalInfo.role}
              </h3>

              <p className="mt-6 leading-8 text-gray-400">
                I'm {personalInfo.name}, a BCA graduate from Integral University, Lucknow. I enjoy building websites and small applications, especially figuring out how an interface works and making it easier to use.
              </p>

              <p className="mt-4 leading-8 text-gray-400">
                Most of my hands-on practice has been with JavaScript, React and Tailwind CSS. I'm also learning Python and databases to understand how applications work beyond the frontend.
              </p>

              <a
                href="#contact"
                className="mt-8 inline-flex items-center rounded-full bg-cyan-400 px-6 py-3 font-semibold text-[#080d18] transition hover:bg-cyan-300"
              >
                Let's Connect <ArrowUpRight size={18} className="ml-2" />
              </a>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-400">
                  <Download size={23} />
                </div>
                <div>
                  <p className="text-lg font-semibold">Education</p>
                  <p className="text-sm text-gray-500">Academic Background</p>
                </div>
              </div>

              <div className="border-l-2 border-cyan-400/50 pl-5">
                <p className="text-sm text-cyan-400">{personalInfo.education.period}</p>
                <h3 className="mt-2 text-xl font-semibold">
                  {personalInfo.education.degree}
                </h3>
                <p className="mt-2 text-gray-400">
                  {personalInfo.education.university}
                </p>
                <p className="mt-4 text-sm leading-7 text-gray-500">
                  CGPI: {personalInfo.education.cgpi}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
