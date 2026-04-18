import { motion } from "framer-motion";
import { Phone, Mail, Briefcase, Calendar } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import SectionHeader from "./SectionHeader";
import StatCard from "./StatCard";
import ContactInfoItem from "./ContactInfoItem";

export default function About() {
  const { isDark } = useTheme();
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const stats = [
    { value: "2.5+", label: "Years Experience" },
    { value: "10+", label: "Projects Built" },
    { value: "15+", label: "Skills Mastered" },
    { value: "4", label: "Certifications" },
  ];

  return (
    <section id="about" className="py-20 px-4 max-w-6xl mx-auto relative">
      <SectionHeader title="About Me" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 gap-12 items-center"
      >
        {/* Left Side - About Text */}
        <motion.div variants={itemVariants} className="space-y-6">
          <p
            className={`text-lg leading-relaxed transition-colors ${isDark ? "text-gray-300" : "text-amber-900"}`}
          >
            I'm a passionate{" "}
            <span className="text-cyan-400 font-semibold">
              Frontend Developer
            </span>{" "}
            with 2.5+ years of experience building beautiful, responsive web
            applications. I specialize in translating Figma designs into
            pixel-perfect, scalable code.
          </p>

          <p
            className={`text-lg leading-relaxed transition-colors ${isDark ? "text-gray-300" : "text-amber-900"}`}
          >
            My expertise spans across{" "}
            <span className="text-purple-400 font-semibold">
              React js, Angular js, Javascript, TypeScript, Tailwind CSS
            </span>
            , and modern web technologies. I'm also passionate about{" "}
            <span className="text-pink-400 font-semibold">
              Product Management
            </span>{" "}
            and
            <span
              className={`font-semibold ${
                isDark ? "text-cyan-400" : "text-orange-600"
              }`}
            >
              {" "}
              AI
            </span>
            , constantly exploring how technology can solve real-world problems.
          </p>

          <p
            className={`text-lg leading-relaxed transition-colors ${isDark ? "text-gray-300" : "text-amber-900"}`}
          >
            When I'm not coding, you'll find me exploring design trends,
            learning about AI advancements, or contributing to open-source
            projects.
          </p>

          {/* Contact Info */}
          <div className="space-y-3 pt-4">
            <ContactInfoItem
              icon={Phone}
              value="+91-6350062864"
              href="tel:+91-6350062864"
              isLink={true}
            />
            <ContactInfoItem
              icon={Mail}
              value="dreamymedhi11@gmail.com"
              href="mailto:dreamymedhi11@gmail.com"
              isLink={true}
            />
            <div
              className={`flex items-center gap-3 transition-colors ${isDark ? "text-gray-300" : "text-amber-900"}`}
            >
              <Briefcase size={20} className="text-purple-400" />
              <span>2 Years 6 Months Experience</span>
            </div>
            <div
              className={`flex items-center gap-3 transition-colors ${isDark ? "text-gray-300" : "text-amber-900"}`}
            >
              <Calendar size={20} className="text-pink-400" />
              <span>Currently at BoldTek India (Oct 2024 - Present)</span>
            </div>
          </div>
        </motion.div>

        {/* Right Side - Animated Cards */}
        <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
          {stats.map((stat, idx) => (
            <StatCard
              key={idx}
              value={stat.value}
              label={stat.label}
              delay={idx * 0.1}
            />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
