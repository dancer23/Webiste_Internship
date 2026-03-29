import { motion } from "motion/react";
import { BookOpen, Users, Rocket } from "lucide-react";

export function OverviewSection() {
  const overviewCards = [
    {
      icon: BookOpen,
      title: "Comprehensive Curriculum",
      description:
        "Structured learning path covering soft skills, AI-powered Java and Spring Boot, modern frontend frameworks, database systems, and DevOps practices.",
      color: "from-[#1e40af] to-[#3b82f6]",
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description:
        "Hands-on experience with 33 interns across 3 locations, fostering teamwork, communication, and real-world project development in an enterprise environment.",
      color: "from-[#7f1d1d] to-[#991b1b]",
    },
    {
      icon: Rocket,
      title: "Practical Application",
      description:
        "Applied learning through real projects, implementing enterprise solutions, and gaining exposure to company-specific internal processes and best practices.",
      color: "from-[#14532d] to-[#166534]",
    },
  ];

  return (
    <section id="overview" className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-[#1e40af] mb-4">
            Our Training Overview
          </h2>
          <div className="w-24 h-1 bg-[#fbbf24] mx-auto mb-6"></div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive journey through modern technologies, soft skills, and professional development
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {overviewCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow p-6 sm:p-8 border border-gray-100"
            >
              <div className={`${card.color} w-14 h-14 sm:w-16 sm:h-16 rounded-lg flex items-center justify-center mb-6`}>
                <card.icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl text-gray-900 mb-4">{card.title}</h3>
              <p className="text-gray-600 leading-relaxed">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}