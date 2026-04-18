import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import ExperienceCard from "./ExperienceCard";
import StatCard from "./StatCard";

export default function Experience() {
  const experiences = [
    {
      role: "Frontend Developer",
      company: "BoldTek India Pvt Ltd",
      period: "Oct 2024 - Present",
      // location: "Remote",
      highlights: [
        "Developed front-end architecture for BoldTek CRM, enhancing UI performance",
        "Designed and implemented responsive UIs from Figma designs",
        "Engineered WhatsApp and Email Campaign core modules",
        "Collaborated with backend teams on API integration and data synchronization",
        "Tech Stack: React.js, TypeScript, Tailwind CSS, Shadcn, Bootstrap",
      ],
    },
    {
      role: "Fullstack Web Developer",
      company: "Duckman Studio",
      period: "Sep 2023 - Sep 2024",
      // location: "Remote",
      highlights: [
        "Developed e-commerce solution using React.js, Next.js, and MongoDB",
        "Designed UI in Figma and built pixel-perfect front-end implementation",
        "Integrated Stripe payment and Clerk authentication",
        "Created scalable real estate website with Next.js",
        "Increased user engagement by ~20% through improved UX design",
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 px-4 max-w-6xl mx-auto relative">
      <SectionHeader title="Work Experience" />

      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <ExperienceCard
            key={index}
            role={exp.role}
            company={exp.company}
            period={exp.period}
            location={exp.location}
            highlights={exp.highlights}
            delay={index * 0.1}
          />
        ))}
      </div>

      {/* Timeline Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="mt-12 glass-effect p-6 grid md:grid-cols-4 gap-6 text-center"
      >
        <StatCard value="2.5+" label="Years Total" />
        <StatCard value="2" label="Companies" />
        <StatCard value="10+" label="Projects" />
        <StatCard value="100+" label="Users Served" />
      </motion.div>
    </section>
  );
}
