import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Github, Twitter, Send } from "lucide-react";
import { useState } from "react";
import SectionHeader from "./SectionHeader";
import ContactMethodCard from "./ContactMethodCard";
import FormInput from "./FormInput";
import { useTheme } from "../context/ThemeContext";

export default function Contact() {
  const { isDark } = useTheme();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 3000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: "dreamymedhi11@gmail.com",
      href: "mailto:dreamymedhi11@gmail.com",
      color: "text-cyan-400",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91-6350062864",
      href: "tel:+91-6350062864",
      color: "text-purple-400",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "dreamy-medhi",
      href: "https://www.linkedin.com/in/dreamy-medhi/",
      color: "text-blue-400",
    },
    // {
    //   icon: Github,
    //   label: "GitHub",
    //   value: "View Projects",
    //   href: "https://github.com",
    //   color: "text-pink-400",
    // },
  ];

  return (
    <section id="contact" className="py-20 px-4 max-w-6xl mx-auto relative">
      <SectionHeader title="Get In Touch" />

      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Left Side - Contact Methods */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <p
            className={`text-lg leading-relaxed transition-colors ${
              isDark ? "text-gray-300" : "text-amber-900"
            }`}
          >
            I'd love to hear from you! Whether you have a project in mind, want
            to collaborate, or just want to chat about web development and
            product management, feel free to reach out. I'll get back to you as
            soon as possible.
          </p>

          <div className="space-y-4">
            {contactMethods.map((method, index) => (
              <ContactMethodCard
                key={index}
                icon={method.icon}
                label={method.label}
                value={method.value}
                href={method.href}
                color={method.color}
                delay={index * 0.1}
              />
            ))}
          </div>

          {/* Social Links */}
          <div className="pt-6 border-t border-white/20">
            <p className="text-sm text-gray-400 mb-4">
              Follow me on social media
            </p>
            <div className="flex gap-4">
              <motion.a
                href="https://linkedin.com/in/dreamy-medhi"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 bg-blue-500/20 hover:bg-blue-500/30 rounded-lg text-blue-400 transition-colors"
              >
                <Linkedin size={20} />
              </motion.a>
              <motion.a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 bg-purple-500/20 hover:bg-purple-500/30 rounded-lg text-purple-400 transition-colors"
              >
                <Github size={20} />
              </motion.a>
              <motion.a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 bg-cyan-500/20 hover:bg-cyan-500/30 rounded-lg text-cyan-400 transition-colors"
              >
                <Twitter size={20} />
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* Right Side - Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-effect p-8 h-fit"
        >
          <h3
            className={`text-2xl font-bold mb-6 transition-colors ${
              isDark ? "text-cyan-400" : "text-orange-600"
            }`}
          >
            Send Me a Message
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <FormInput
              label="Your Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              required
            />

            <FormInput
              label="Your Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />

            <FormInput
              label="Message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell me about your project or just say hello..."
              required
              isTextarea
            />

            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full btn-primary flex items-center justify-center gap-2 group"
            >
              <span>Send Message</span>
              <Send
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </motion.button>

            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-300 text-center font-semibold"
              >
                ✓ Message sent successfully! I'll get back to you soon.
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="mt-16 text-center glass-effect p-8"
      >
        <h3
          className={`text-2xl font-bold mb-4 transition-colors ${
            isDark ? "text-cyan-400" : "text-orange-600"
          }`}
        >
          Ready to Create Something Amazing?
        </h3>
        <p
          className={`mb-6 transition-colors ${
            isDark ? "text-gray-300" : "text-amber-900"
          }`}
        >
          Let's collaborate and build exceptional digital experiences together.
        </p>
        <a
          href="mailto:dreamymedhi11@gmail.com"
          className="btn-primary inline-block"
        >
          Start a Project
        </a>
      </motion.div>
    </section>
  );
}
