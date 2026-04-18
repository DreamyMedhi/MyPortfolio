import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const projects = [
    {
      title: "BoldTek CRM Platform",
      description:
        "Enterprise CRM solution with WhatsApp and Email campaigns, built with React and TypeScript.",
      tech: ["React.js", "TypeScript", "Tailwind CSS", "Shadcn", "REST APIs"],
      category: "Frontend Development",
      highlights: [
        "UI Performance Optimization",
        "Campaign Modules",
        "Design to Code",
      ],
      image: "🏢",
    },
    {
      title: "Duckman E-commerce Store",
      description:
        "Full-stack e-commerce platform with payment integration and real estate showcase.",
      tech: ["Next.js", "React", "MongoDB", "Stripe", "Clerk", "Tailwind CSS"],
      category: "Full Stack",
      highlights: [
        "Payment Integration",
        "20% UX Improvement",
        "Responsive Design",
      ],
      image: "🛍️",
    },
    {
      title: "Real Estate Portal",
      description:
        "Scalable real estate website for property browsing with seamless user experience.",
      tech: ["Next.js", "MongoDB", "CSS", "Responsive Design"],
      category: "Web Development",
      highlights: ["Property Search", "User-Friendly", "Database Integration"],
      image: "🏠",
    },
    {
      title: "Medsolu Mobile Apps",
      description:
        "Healthcare mobile applications with doctor information and login functionality.",
      tech: ["Flutter", "Dart", "Firebase", "UI Design"],
      category: "Mobile Development",
      highlights: ["Doctor Portal", "Mobile First", "Figma Prototypes"],
      image: "📱",
    },
    {
      title: "Data Upload System",
      description:
        "Excel CSV file upload system with database integration for Silver Oak Health.",
      tech: ["JavaScript", "HTML", "CSS", "Bootstrap", "Backend APIs"],
      category: "Full Stack",
      highlights: ["30% Efficiency Gain", "Data Validation", "User-Friendly"],
      image: "📊",
    },
    {
      title: "AI Learning Hub",
      description:
        "Platform designed to showcase AI expertise and product management knowledge.",
      tech: ["React", "TypeScript", "Modern Design", "Animations"],
      category: "Portfolio",
      highlights: ["AI Focus", "Product Thinking", "Interactive"],
      image: "🤖",
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 max-w-6xl mx-auto relative">
      <SectionHeader title="Featured Projects" />

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            tech={project.tech}
            category={project.category}
            highlights={project.highlights}
            image={project.image}
            delay={index * 0.1}
          />
        ))}
      </div>

      {/* All Projects CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="text-center mt-12"
      >
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          View All Projects on GitHub
        </a>
      </motion.div>
    </section>
  );
}
