import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Send, ArrowUpRight } from "lucide-react";
import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa";
import { contactInfo } from "../data/personalInfo.js";
import SectionHeading from "../components/SectionHeading.jsx";

export default function Contact() {
    const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setFormStatus("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Backend API integration will be added later.

    setFormStatus(
      "The contact form is not connected yet. Please reach out directly via email or LinkedIn."
    );
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden border-t
      border-white/10 py-24"
    >
      {/* Background Glow */}

      <div
        className="pointer-events-none absolute bottom-0 right-0
        h-80 w-80 rounded-full bg-cyan-500/5 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading eyebrow="LET'S CONNECT" title="Get In" accent="Touch.">
            Have a project in mind, a job opportunity, or just want to connect? I'd love to hear from you. I'm always interested in learning, collaborating, and working on meaningful ideas.
          </SectionHeading>
        </motion.div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-2">

          {/* Left Side - Contact Information */}

          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Availability */}

            <div
              className="inline-flex items-center gap-3 rounded-full
              border border-green-400/20 bg-green-400/5 px-5 py-3"
            >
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

              <span className="text-sm font-medium text-green-400">
                Open to opportunities
              </span>
            </div>

            <h3 className="text-2xl font-semibold">
              Let's build something together.
            </h3>

            <p className="max-w-lg leading-8 text-gray-400">
              I'm open to entry-level software development roles,
              frontend opportunities, and collaborative projects
              where I can contribute my skills and continue growing
              as a developer.
            </p>

            {/* Contact Cards */}

            <div className="space-y-4">
              {[
                {
                  title: "Email",
                  description:
                    contactInfo.email || "Email address to be added",
                  icon: Mail,
                  link: contactInfo.email
                    ? `mailto:${contactInfo.email}`
                    : "",
                },
                {
                  title: "LinkedIn",
                  description: "Connect with me professionally",
                  icon: Linkedin,
                  link: contactInfo.linkedin,
                },
                {
                  title: "GitHub",
                  description: "Explore my code and projects",
                  icon: Github,
                  link: contactInfo.github,
                },
              ].map((item) => {
                const ContactIcon = item.icon;

                const content = (
                  <>
                    <div
                      className="flex h-12 w-12 shrink-0 items-center
                      justify-center rounded-xl bg-cyan-400/10
                      text-cyan-400 transition
                      group-hover:bg-cyan-400 group-hover:text-[#080d18]"
                    >
                      <ContactIcon size={23} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h4 className="font-semibold text-white">
                        {item.title}
                      </h4>

                      <p className="mt-1 break-all text-sm text-gray-400">
                        {item.description}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={20}
                      className="shrink-0 text-gray-500
                      transition group-hover:text-cyan-400"
                    />
                  </>
                );

                const cardClass =
                  "group flex items-center gap-4 rounded-2xl " +
                  "border border-white/10 bg-white/[0.03] p-5 " +
                  "transition hover:border-cyan-400/40";

                return item.link ? (
                  <a
                    key={item.title}
                    href={item.link}
                    target={item.title === "Email" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className={cardClass}
                  >
                    {content}
                  </a>
                ) : (
                  <div
                    key={item.title}
                    className={`${cardClass} cursor-default`}
                  >
                    {content}
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Side - Contact Form */}

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="rounded-3xl border border-white/10
            bg-white/[0.03] p-6 backdrop-blur-lg sm:p-8"
          >
            <h3 className="text-2xl font-semibold">
              Send me a message
            </h3>

            <p className="mt-2 text-sm leading-7 text-gray-400">
              Tell me what you have in mind.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-8 space-y-6"
            >
              <div className="grid gap-5 sm:grid-cols-2">

                {/* Name */}

                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    Your Name
                  </label>

                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    autoComplete="name"
                    required
                    maxLength={100}
                    className="w-full rounded-xl border border-white/10
                    bg-[#080d18] px-4 py-3.5 text-sm text-white
                    outline-none transition placeholder:text-gray-600
                    focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
                  />
                </div>

                {/* Email */}

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    autoComplete="email"
                    required
                    maxLength={254}
                    className="w-full rounded-xl border border-white/10
                    bg-[#080d18] px-4 py-3.5 text-sm text-white
                    outline-none transition placeholder:text-gray-600
                    focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
                  />
                </div>
              </div>

              {/* Subject */}

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What's on your mind?"
                  required
                  maxLength={150}
                  className="w-full rounded-xl border border-white/10
                  bg-[#080d18] px-4 py-3.5 text-sm text-white
                  outline-none transition placeholder:text-gray-600
                  focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
                />
              </div>

              {/* Message */}

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me a little about your idea..."
                  rows={5}
                  required
                  maxLength={2000}
                  className="w-full resize-y rounded-xl border
                  border-white/10 bg-[#080d18] px-4 py-3.5
                  text-sm leading-7 text-white outline-none transition
                  placeholder:text-gray-600 focus:border-cyan-400
                  focus:ring-2 focus:ring-cyan-400/10"
                />

                <p className="mt-2 text-right text-xs text-gray-500">
                  {formData.message.length}/2000
                </p>
              </div>

              {/* Submit Button */}

              <motion.button
                type="submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="flex w-full cursor-pointer items-center
                justify-center gap-3 rounded-xl bg-cyan-400
                px-6 py-4 font-semibold text-[#080d18]
                transition hover:bg-cyan-300"
              >
                Send Message
                <Send size={18} />
              </motion.button>

              {/* Form Status */}

              {formStatus && (
                <p
                  role="status"
                  className="rounded-xl border border-amber-400/20
                  bg-amber-400/5 p-4 text-sm leading-6 text-amber-300"
                >
                  {formStatus}
                </p>
              )}

              <p className="text-center text-xs leading-6 text-gray-500">
                Direct contact is available through the links
                provided on this page.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
