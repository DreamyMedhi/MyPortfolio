import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import ExperienceCard from "./ExperienceCard";
import StatCard from "./StatCard";

export default function Internships() {
  const internships = [
    {
      role: "Frontend Flutter Developer",
      company: "Medsolu Pvt Ltd",
      period: "August 2023 - September 2023",
      location: "Remote",
      highlights: [
        "Developed mobile applications with responsive UI",
        "Created detailed Figma prototypes for design clarity",
        "Built Medsolu Main Login and Doctor's Information apps",
        "Optimized components for performance and accessibility",
      ],
    },
    {
      role: "Product Developer",
      company: "Silver Oak Health",
      period: "December 2022 - February 2023",
      location: "Remote",
      highlights: [
        "Developed Excel File Upload feature for CSV data integration",
        "Designed responsive UI with HTML, Vanilla CSS, JavaScript, Bootstrap",
        "Collaborated on RESTful API implementation",
        "Managed database interactions for data accuracy",
      ],
    },
  ];

  return (
    <section id="internships" className="py-20 px-4 max-w-6xl mx-auto relative">
      <SectionHeader title="Internships" />

      <div className="space-y-6">
        {internships.map((internship, index) => (
          <ExperienceCard
            key={index}
            role={internship.role}
            company={internship.company}
            period={internship.period}
            location={internship.location}
            highlights={internship.highlights}
            delay={index * 0.1}
          />
        ))}
      </div>

      {/* Internship Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="mt-12 glass-effect p-6 grid md:grid-cols-3 gap-6 text-center"
      >
        <StatCard value="2" label="Internships" />
        <StatCard value="3" label="Months Total" />
        <StatCard value="5+" label="Skills Gained" />
      </motion.div>
    </section>
  );
}
