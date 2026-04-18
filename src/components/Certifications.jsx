import { motion } from "framer-motion";
import { Award } from "lucide-react";
import SectionHeader from "./SectionHeader";
import CertificationCard from "./CertificationCard";
import { useTheme } from "../context/ThemeContext";

export default function Certifications() {
  const { isDark } = useTheme();
  const certifications = [
    {
      title: "Product Management: Building a product strategy",
      provider: "LinkedIn Learning",
      skills: ["Product Strategy", "Market Analysis", "Roadmap Planning"],
      icon: "📋",
      link: "https://www.linkedin.com/learning/certificates/a3d5333dd364f8b7b19bfd84c9c12c5af48266b03b3dcdf995751032844374c6",
    },
    {
      title: "Product Management: Building a product roadmap",
      provider: "LinkedIn Learning",
      skills: ["Roadmap Development", "Priority Setting", "Execution"],
      icon: "🗺️",
      link: "https://www.linkedin.com/learning/certificates/47f2bf71a7471a95b277982737e52862a08fbea141ce68f4cfc338c74055a039",
    },

    {
      title: "Technical Product Management",
      provider: "LinkedIn Learning",
      skills: [
        "Technical Insights",
        "Engineering Collaboration",
        "Architecture",
      ],
      icon: "⚙️",
      link: "https://www.linkedin.com/learning/certificates/6654cdabb37ff1b3983258fa1516ce5988a237a64aff1c89db73ad70ecec277c",
    },
  ];

  const educations = [
    {
      title: "Master of Computer Applications (MCA)",
      school: "CMR University, Bangalore",
      skills: ["Computers"],
      icon: "🎓",
    },
    {
      title: "Bachelor of Computer Applications (BCA)",
      school: "Sharda University, Greater Noida",
      skills: ["Computers"],
      icon: "📚",
    },
  ];

  return (
    <section
      id="certifications"
      className="py-20 px-4 max-w-6xl mx-auto relative"
    >
      <SectionHeader title="Certifications & Education" />

      <div className="grid md:grid-cols-2 gap-12">
        {/* Certifications */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-8"
          >
            <Award
              size={32}
              className={`${isDark ? "text-cyan-400" : "text-orange-600"}`}
            />
            <h3 className="text-2xl font-bold text-orange">
              Product Management Certifications
            </h3>
          </motion.div>

          <div className="space-y-4">
            {certifications.map((cert, index) => (
              <CertificationCard
                key={index}
                title={cert.title}
                provider={cert.provider}
                skills={cert.skills}
                icon={cert.icon}
                link={cert.link}
                delay={index * 0.1}
                isCertification={true}
              />
            ))}
          </div>
        </div>

        {/* Education */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="text-3xl">🎓</span>
            <h3 className="text-2xl font-bold text-orange">Education</h3>
          </motion.div>

          <div className="space-y-4">
            {educations.map((edu, index) => (
              <CertificationCard
                key={index}
                title={edu.title}
                provider={edu.school}
                skills={edu.skills}
                icon={edu.icon}
                delay={index * 0.1}
                isCertification={false}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Highlight Box */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="mt-12 glass-effect p-8 border-l-4 border-gradient-to-b from-cyan-400 to-pink-400"
      >
        <p
          className={`text-center text-lg transition-colors ${
            isDark ? "text-gray-300" : "text-amber-900"
          }`}
        >
          My{" "}
          <span
            className={`font-semibold ${
              isDark ? "text-cyan-400" : "text-orange-600"
            }`}
          >
            Product Management certifications
          </span>{" "}
          combined with
          <span
            className={`font-semibold ${
              isDark ? "text-purple-400" : "text-orange-700"
            }`}
          >
            {" "}
            technical expertise
          </span>{" "}
          enable me to bridge the gap between design, development, and business
          strategy. Always learning and exploring{" "}
          <span
            className={`font-semibold ${
              isDark ? "text-pink-400" : "text-red-600"
            }`}
          >
            AI technologies
          </span>{" "}
          to stay ahead of the curve.
        </p>
      </motion.div>
    </section>
  );
}
