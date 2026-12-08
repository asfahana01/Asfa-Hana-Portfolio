import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import { CheckCircle2, Github, Linkedin, Mail, Send, X } from "lucide-react";
import { personalInfo } from "../../data/personalInfo";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // { type: 'success' | 'error' | 'placeholder', message: string }

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const isEmailServiceConfigured =
    Boolean(serviceId && templateId && publicKey) &&
    !serviceId.includes("your_") &&
    !templateId.includes("your_") &&
    !publicKey.includes("your_");

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      nextErrors.subject = "Please enter a subject (at least 3 characters).";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus(null);
    if (!validate()) return;

    setIsSubmitting(true);

    if (!isEmailServiceConfigured) {
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitStatus({
          type: "placeholder",
          message:
            "Form validated! Email delivery is currently in placeholder mode until EmailJS credentials are configured in .env. Please reach out via LinkedIn or GitHub in the meantime.",
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
      }, 650);
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name.trim(),
          from_email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        },
        publicKey
      );
      setSubmitStatus({
        type: "success",
        message: "Thank you for reaching out! Your message has been sent.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error("EmailJS send error:", err);
      setSubmitStatus({
        type: "error",
        message:
          "Failed to send message right now. Please try again or connect via LinkedIn.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 mt-16 border-b border-[#806C79]/35 pb-20"
    >
      <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start mt-6">
        {/* Left Side: Heading & Info */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.25 }}
          variants={{
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="flex flex-col gap-7"
        >
          <motion.h2
            variants={{
              hidden: { opacity: 0, x: -30 },
              visible: { opacity: 1, x: 0 },
            }}
            className="font-bebas text-6xl md:text-8xl text-white leading-none"
          >
            LET&apos;S <span className="text-[#F0D9E4]">CONNECT</span>
          </motion.h2>

          <motion.p
            variants={{
              hidden: { opacity: 0, x: -30 },
              visible: { opacity: 1, x: 0 },
            }}
            className="font-outfit text-[#C1A0AC] text-base md:text-lg max-w-md leading-relaxed"
          >
            Have a software engineering opportunity, full-stack collaboration, or AI project in mind? Feel free to reach out—I&apos;d love to connect and discuss impactful ideas.
          </motion.p>

          <div className="flex flex-col gap-5">
            <motion.div
              variants={{
                hidden: { opacity: 0, x: -30 },
                visible: { opacity: 1, x: 0 },
              }}
              className="flex items-center gap-4 group"
            >
              <div className="p-3 bg-[#4A3F4B]/50 border border-[#806C79]/50 rounded-xl text-[#F0D9E4] group-hover:bg-[#F0D9E4] group-hover:text-[#16131F] transition-all duration-300">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[#806C79] text-xs font-outfit uppercase tracking-wider">
                  Email (Configuration Placeholder)
                </p>
                <p className="text-white font-medium font-outfit text-sm sm:text-base">
                  {personalInfo.emailPlaceholder}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Social Buttons */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: { opacity: 1, y: 0 },
            }}
            className="flex flex-wrap gap-3 mt-2"
          >
            <motion.a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-[#4A3F4B]/40 border border-[#806C79]/50 rounded-full text-[#F0D9E4] hover:bg-[#F0D9E4] hover:text-[#16131F] transition-all duration-300 font-outfit text-sm font-medium"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </motion.a>
            <motion.a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-[#4A3F4B]/40 border border-[#806C79]/50 rounded-full text-[#F0D9E4] hover:bg-[#F0D9E4] hover:text-[#16131F] transition-all duration-300 font-outfit text-sm font-medium"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right Side: Contact Form Card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="bg-[#4A3F4B]/25 border border-[#806C79]/45 p-6 sm:p-8 md:p-10 rounded-2xl relative shadow-xl"
        >
          <div className="absolute -inset-1 bg-[#F0D9E4]/5 blur-3xl rounded-full -z-10" />

          {!isEmailServiceConfigured && (
            <div className="mb-6 px-4 py-3 rounded-xl bg-[#16131F]/80 border border-[#806C79]/45 text-xs font-outfit text-[#C1A0AC]">
              Email integration placeholder active — configure{" "}
              <code className="text-[#F0D9E4]">VITE_EMAILJS_*</code> in{" "}
              <code className="text-[#F0D9E4]">.env</code> to enable live email dispatch.
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-name"
                className="text-[#C1A0AC] text-xs font-outfit uppercase tracking-widest ml-1"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your full name"
                className="bg-[#16131F]/80 border border-[#806C79]/50 rounded-xl px-4 py-3 text-white outline-none focus:border-[#F0D9E4] transition-all duration-300 font-outfit placeholder:text-[#806C79]"
              />
              {errors.name && (
                <p className="text-xs text-[#F0D9E4] font-outfit ml-1">{errors.name}</p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-email"
                className="text-[#C1A0AC] text-xs font-outfit uppercase tracking-widest ml-1"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
                className="bg-[#16131F]/80 border border-[#806C79]/50 rounded-xl px-4 py-3 text-white outline-none focus:border-[#F0D9E4] transition-all duration-300 font-outfit placeholder:text-[#806C79]"
              />
              {errors.email && (
                <p className="text-xs text-[#F0D9E4] font-outfit ml-1">{errors.email}</p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-subject"
                className="text-[#C1A0AC] text-xs font-outfit uppercase tracking-widest ml-1"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="Project collaboration or role inquiry"
                className="bg-[#16131F]/80 border border-[#806C79]/50 rounded-xl px-4 py-3 text-white outline-none focus:border-[#F0D9E4] transition-all duration-300 font-outfit placeholder:text-[#806C79]"
              />
              {errors.subject && (
                <p className="text-xs text-[#F0D9E4] font-outfit ml-1">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-message"
                className="text-[#C1A0AC] text-xs font-outfit uppercase tracking-widest ml-1"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Write your message..."
                className="bg-[#16131F]/80 border border-[#806C79]/50 rounded-xl px-4 py-3 text-white outline-none focus:border-[#F0D9E4] transition-all duration-300 font-outfit placeholder:text-[#806C79] resize-none"
              />
              {errors.message && (
                <p className="text-xs text-[#F0D9E4] font-outfit ml-1">
                  {errors.message}
                </p>
              )}
            </div>

            <motion.button
              whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
              whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
              type="submit"
              disabled={isSubmitting}
              className={`bg-[#F0D9E4] text-[#16131F] font-bold py-3.5 rounded-xl mt-2 font-outfit transition-all duration-300 flex items-center justify-center gap-2 hover:bg-white cursor-pointer ${
                isSubmitting ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              {isSubmitting ? (
                <>
                  <span className="animate-spin rounded-full h-4 w-4 border-2 border-[#16131F] border-t-transparent" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </motion.button>

            <AnimatePresence>
              {submitStatus && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="mt-2 p-4 rounded-xl bg-[#16131F] border border-[#F0D9E4]/45 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#F0D9E4] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm font-outfit text-[#F0D9E4] flex-1 leading-relaxed">
                    {submitStatus.message}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitStatus(null)}
                    aria-label="Dismiss notification"
                    className="text-[#C1A0AC] hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
