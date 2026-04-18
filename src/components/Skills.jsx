import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import SkillCard from "./SkillCard";
import { useTheme } from "../context/ThemeContext";

export default function Skills() {
  const { isDark } = useTheme();
  const skillCategories = [
    {
      title: "Frontend",
      color: "from-cyan-400 to-blue-600",
      skills: [
        "ReactJS",
        "AngularJS",
        "JavaScript",
        "TypeScript",
        "HTML",
        "CSS",
        "Tailwind CSS",
        "Bootstrap",
        "Responsive Design",
        "Tanstack",
      ],
    },
    {
      title: "UI/UX & Design",
      color: "from-purple-400 to-pink-600",
      skills: [
        "Figma",
        "UI Design",
        "Prototyping",
        "Component Design",
        "Design Systems",
      ],
    },
    {
      title: "Backend",
      color: "from-pink-400 to-orange-600",
      skills: ["Node.js", "MongoDB", "RESTful APIs"],
    },
    {
      title: "Specializations",
      color: "from-green-400 to-cyan-600",
      skills: [
        "CRM Development",
        "E-commerce",
        "Mobile Apps",
        "Product Management",
        "AI Enthusiast",
      ],
    },
    {
      title: "Professional Tools",
      color: "from-orange-400 to-red-600",
      skills: ["Git", "GitHub", "JIRA", "MS Excel", "MS Outlook", "Agile"],
    },

    {
      title: "AI Tools",
      color: "from-green-400 to-cyan-600",
      skills: ["Claude AI", "Claude Code", "Cursor", "Copilot"],
    },

    {
      title: "Languages",
      color: "from-indigo-400 to-purple-600",
      skills: ["English", "Hindi", "Assamese"],
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 max-w-6xl mx-auto relative">
      <SectionHeader title="Skills & Expertise" />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, index) => (
          <SkillCard
            key={index}
            title={category.title}
            color={category.color}
            skills={category.skills}
            delay={index * 0.1}
          />
        ))}
      </div>

      {/* Additional Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="mt-12 glass-effect p-8 text-center"
      >
        <p
          className={`text-lg transition-colors ${
            isDark ? "text-gray-300" : "text-amber-900"
          }`}
        >
          <span
            className={`font-semibold ${
              isDark ? "text-cyan-400" : "text-orange-600"
            }`}
          >
            Proficient in
          </span>{" "}
          modern development practices including responsive design, component
          architecture, API integration, and collaborative design systems.
          Always eager to learn new technologies and best practices.
        </p>
      </motion.div>
    </section>
  );
}
