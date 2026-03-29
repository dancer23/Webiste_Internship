import { motion } from "motion/react";
import { 
  Code2, 
  Database, 
  Users, 
  Brain, 
  GitBranch, 
  Server,
  Coffee,
  Leaf
} from "lucide-react";

export function SkillsSection() {
  const skillCategories = [
    {
      title: "Soft Skills",
      icon: Users,
      color: "bg-[#1e40af]",
      borderColor: "border-[#3b82f6]",
      skills: [
        "Communication & Collaboration",
        "Problem Solving",
        "Time Management",
        "Leadership & Teamwork",
        "Critical Thinking"
      ]
    },
    {
      title: "AI & Backend",
      icon: Brain,
      color: "bg-[#7f1d1d]",
      borderColor: "border-[#991b1b]",
      skills: [
        "AI-based Self-Paced Learning",
        "Java Programming",
        "Spring Boot Framework",
        "RESTful API Development",
        "Microservices Architecture"
      ]
    },
    {
      title: "Frontend Technologies",
      icon: Code2,
      color: "bg-[#14532d]",
      borderColor: "border-[#166534]",
      skills: [
        "React.js",
        "Vue.js",
        "HTML5 & CSS3",
        "Responsive Design",
        "Modern UI/UX Principles"
      ]
    },
    {
      title: "Databases",
      icon: Database,
      color: "bg-[#1e40af]",
      borderColor: "border-[#3b82f6]",
      skills: [
        "PostgreSQL",
        "MySQL",
        "Database Design",
        "Query Optimization",
        "Data Modeling"
      ]
    },
    {
      title: "DevOps",
      icon: GitBranch,
      color: "bg-[#7f1d1d]",
      borderColor: "border-[#991b1b]",
      skills: [
        "CI/CD Pipelines",
        "Version Control (Git)",
        "Containerization",
        "Deployment Strategies",
        "Infrastructure Management"
      ]
    },
    {
      title: "Company Internals",
      icon: Server,
      color: "bg-[#14532d]",
      borderColor: "border-[#166534]",
      skills: [
        "Corporate Workflows",
        "Internal Tools & Systems",
        "Business Processes",
        "Enterprise Standards",
        "Industry Best Practices"
      ]
    }
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-[#1e40af] mb-4">
            Skills & Technologies
          </h2>
          <div className="w-24 h-1 bg-[#fbbf24] mx-auto mb-6"></div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive training across multiple domains and cutting-edge technologies
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
              className={`bg-white rounded-xl shadow-lg overflow-hidden border-l-4 ${category.borderColor} hover:shadow-2xl transition-shadow`}
            >
              <div className={`${category.color} p-6`}>
                <div className="flex items-center gap-3">
                  <category.icon className="w-8 h-8 text-white" />
                  <h3 className="text-xl sm:text-2xl text-white">
                    {category.title}
                  </h3>
                </div>
              </div>
              <div className="p-6">
                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.li
                      key={skillIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: skillIndex * 0.05 }}
                      className="flex items-start gap-2 text-gray-700"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-[#fbbf24] mt-2 flex-shrink-0"></div>
                      <span>{skill}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
