import { motion } from "motion/react";

export function TechnologiesSection() {
  const technologies = [
    // Frontend
    { name: "React", category: "Frontend", color: "bg-[#61DAFB]", textColor: "text-[#000000]" },
    { name: "Vue.js", category: "Frontend", color: "bg-[#42B883]", textColor: "text-white" },
    { name: "HTML5", category: "Frontend", color: "bg-[#E34F26]", textColor: "text-white" },
    { name: "CSS3", category: "Frontend", color: "bg-[#1572B6]", textColor: "text-white" },
    
    // Backend
    { name: "Java", category: "Backend", color: "bg-[#007396]", textColor: "text-white" },
    { name: "Spring Boot", category: "Backend", color: "bg-[#6DB33F]", textColor: "text-white" },
    
    // Database
    { name: "PostgreSQL", category: "Database", color: "bg-[#336791]", textColor: "text-white" },
    { name: "MySQL", category: "Database", color: "bg-[#4479A1]", textColor: "text-white" },
    
    // DevOps & Others
    { name: "DevOps", category: "Operations", color: "bg-[#1e40af]", textColor: "text-white" },
    { name: "Data Science", category: "Operations", color: "bg-[#F05032]", textColor: "text-white" },
    { name: "CI/CD", category: "Operations", color: "bg-[#7f1d1d]", textColor: "text-white" },
    { name: "AI Learning", category: "Special", color: "bg-[#14532d]", textColor: "text-white" },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-[#1e40af] mb-4">
            Technology Stack
          </h2>
          <div className="w-24 h-1 bg-[#fbbf24] mx-auto mb-6"></div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Mastering a diverse range of modern technologies and frameworks
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ 
                scale: 1.15,
                rotate: [0, -5, 5, 0],
                transition: { duration: 0.3 }
              }}
              className={`${tech.color} ${tech.textColor} px-6 py-3 rounded-lg shadow-lg hover:shadow-2xl transition-all cursor-pointer`}
            >
              <div className="text-center">
                <span className="text-base sm:text-lg">{tech.name}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
        >
          {[
            { number: "4", label: "Frontend Technologies", color: "text-[#1e40af]", icon: "🎨" },
            { number: "2", label: "Backend Frameworks", color: "text-[#7f1d1d]", icon: "⚙️" },
            { number: "2", label: "Database Systems", color: "text-[#14532d]", icon: "💾" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="text-center p-8 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="text-5xl mb-3">{stat.icon}</div>
              <div className={`text-5xl sm:text-6xl ${stat.color} mb-3`}>
                {stat.number}
              </div>
              <div className="text-gray-600 text-base sm:text-lg">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}