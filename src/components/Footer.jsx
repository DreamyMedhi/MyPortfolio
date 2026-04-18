import { motion } from "framer-motion";
import { Heart, Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function Footer() {
  const { isDark } = useTheme();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-gradient-to-t from-slate-900 to-transparent">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="gradient-text text-2xl font-bold mb-2">
              Dreamy Medhi
            </h3>
            <p
              className={`text-sm transition-colors ${
                isDark ? "text-gray-400" : "text-amber-900"
              }`}
            >
              Frontend Developer • Product Manager • AI Enthusiast
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#about"
                  className={`transition-colors ${
                    isDark
                      ? "text-gray-400 hover:text-cyan-400"
                      : "text-amber-900 hover:text-orange-600"
                  }`}
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className={`transition-colors ${
                    isDark
                      ? "text-gray-400 hover:text-cyan-400"
                      : "text-amber-900 hover:text-orange-600"
                  }`}
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className={`transition-colors ${
                    isDark
                      ? "text-gray-400 hover:text-cyan-400"
                      : "text-amber-900 hover:text-orange-600"
                  }`}
                >
                  Contact
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-bold text-white mb-4">Connect</h4>
            <div className="flex gap-4">
              <motion.a
                href="mailto:dreamymedhi11@gmail.com"
                whileHover={{ scale: 1.1 }}
                className={`p-2 rounded-lg text-white transition-colors ${
                  isDark
                    ? "bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400"
                    : "bg-orange-500/20 hover:bg-orange-500/30 text-orange-600"
                }`}
              >
                <Mail size={18} />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/dreamy-medhi/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                className={`p-2 rounded-lg text-white transition-colors ${
                  isDark
                    ? "bg-blue-500/20 hover:bg-blue-500/30 text-blue-400"
                    : "bg-blue-500/20 hover:bg-blue-500/30 text-blue-600"
                }`}
              >
                <Linkedin size={18} />
              </motion.a>
              <motion.a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                className={`p-2 rounded-lg text-white transition-colors ${
                  isDark
                    ? "bg-purple-500/20 hover:bg-purple-500/30 text-purple-400"
                    : "bg-purple-500/20 hover:bg-purple-500/30 text-purple-700"
                }`}
              >
                <Github size={18} />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p
              className={`text-sm text-center md:text-left transition-colors ${
                isDark ? "text-gray-400" : "text-amber-900"
              }`}
            >
              <span
                className={`transition-colors ${
                  isDark ? "text-gray-500" : "text-amber-800"
                }`}
              >
                © {currentYear} Dreamy Medhi. All rights reserved.
              </span>
            </p>

            {/* Made with */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className={`flex items-center gap-2 text-sm transition-colors ${
                isDark ? "text-gray-400" : "text-amber-900"
              }`}
            >
              <span>Made with</span>
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className={isDark ? "text-pink-400" : "text-red-600"}
              >
                <Heart size={16} fill="currentColor" />
              </motion.span>
              <span>using React & Tailwind CSS</span>
            </motion.div>

            {/* Scroll to Top */}
            <motion.button
              onClick={scrollToTop}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className={`p-2 rounded-lg transition-all ${
                isDark
                  ? "bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400"
                  : "bg-orange-500/20 hover:bg-orange-500/30 text-orange-600"
              }`}
            >
              <ArrowUp size={18} />
            </motion.button>
          </div>
        </div>

        {/* Floating Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className={`mt-8 grid grid-cols-3 md:grid-cols-6 gap-4 text-center text-xs transition-colors ${
            isDark ? "text-gray-500" : "text-amber-800"
          }`}
        >
          <div>
            <p
              className={`font-bold transition-colors ${
                isDark ? "text-cyan-400" : "text-orange-600"
              }`}
            >
              React
            </p>
            <p>Expert</p>
          </div>
          <div>
            <p
              className={`font-bold transition-colors ${
                isDark ? "text-purple-400" : "text-orange-700"
              }`}
            >
              TypeScript
            </p>
            <p>Proficient</p>
          </div>
          <div>
            <p
              className={`font-bold transition-colors ${
                isDark ? "text-pink-400" : "text-red-600"
              }`}
            >
              Tailwind
            </p>
            <p>Expert</p>
          </div>
          <div>
            <p className="text-green-400 font-bold">Product</p>
            <p>Certified</p>
          </div>
          <div>
            <p className="text-yellow-400 font-bold">AI Tech</p>
            <p>Learning</p>
          </div>
          <div>
            <p className="text-blue-400 font-bold">Design</p>
            <p>Proficient</p>
          </div>
        </motion.div>
      </div>

      {/* Gradient Border Top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
    </footer>
  );
}
