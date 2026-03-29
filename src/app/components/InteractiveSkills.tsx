import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Users, 
  Brain, 
  Code2, 
  Database, 
  GitBranch, 
  Server,
  Sparkles,
  Star,
  Zap,
  Rocket
} from "lucide-react";

export function InteractiveSkills() {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

  const skillCategories = [
    {
      title: "Soft Skills",
      icon: Users,
      color: "from-[#1e40af] to-[#3b82f6]",
      bgColor: "bg-[#1e40af]",
      emoji: "💬",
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
      color: "from-[#7f1d1d] to-[#991b1b]",
      bgColor: "bg-[#7f1d1d]",
      emoji: "🤖",
      skills: [
        "AI-based Learning",
        "Java Programming",
        "Spring Boot",
        "RESTful APIs",
        "Microservices"
      ]
    },
    {
      title: "Frontend",
      icon: Code2,
      color: "from-[#14532d] to-[#166534]",
      bgColor: "bg-[#14532d]",
      emoji: "🎨",
      skills: [
        "React.js",
        "Vue.js",
        "HTML5 & CSS"
      ]
    },
    {
      title: "Databases",
      icon: Database,
      color: "from-[#1e40af] to-[#3b82f6]",
      bgColor: "bg-[#1e40af]",
      emoji: "💾",
      skills: [
        "PostgreSQL",
        "Database Design",
        "Data Modeling"
      ]
    },
    {
      title: "DevOps",
      icon: GitBranch,
      color: "from-[#7f1d1d] to-[#991b1b]",
      bgColor: "bg-[#7f1d1d]",
      emoji: "🚀",
      skills: [
        "CI/CD Pipelines",
        "Deployment",
        "Infrastructure"
      ]
    },
    {
      title: "Data Science",
      icon: Server,
      color: "from-[#14532d] to-[#166534]",
      bgColor: "bg-[#14532d]",
      emoji: "🏢",
      skills: [
        "Statistics",
        "Data Processing",
        "Machine Learning"
      ]
    }
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Cute floating elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{ 
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 30}%`
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 360],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 4 + i,
              delay: i * 0.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {i % 3 === 0 ? (
              <Star className="w-4 h-4 text-[#fbbf24] opacity-30" />
            ) : i % 3 === 1 ? (
              <Sparkles className="w-4 h-4 text-[#3b82f6] opacity-30" />
            ) : (
              <Zap className="w-4 h-4 text-[#7f1d1d] opacity-30" />
            )}
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Rocket className="w-8 h-8 text-[#fbbf24]" />
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-[#1e40af]">
              Skills Learnt
            </h2>
            <Rocket className="w-8 h-8 text-[#fbbf24]" />
          </div>
          <div className="w-24 h-1 bg-[#fbbf24] mx-auto mb-6"></div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto mb-4">
            Explore our expertise across multiple domains
          </p>
          <motion.p
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-base text-[#7f1d1d]"
          >
            👆 Hover over cards to see detailed skills!
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onHoverStart={() => setSelectedCategory(index)}
              onHoverEnd={() => setSelectedCategory(null)}
              className="relative perspective-1000"
            >
              <motion.div
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 5,
                  z: 50
                }}
                className={`bg-gradient-to-br ${category.color} rounded-2xl shadow-xl overflow-hidden cursor-pointer transform-style-3d`}
              >
                {/* Front view */}
                <div className="p-6 sm:p-8 text-white min-h-[320px] relative">
                  <motion.div
                    className="absolute top-4 right-4 text-4xl"
                    animate={{ 
                      rotate: selectedCategory === index ? 360 : 0,
                      scale: selectedCategory === index ? 1.2 : 1
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    {category.emoji}
                  </motion.div>

                  <category.icon className="w-12 h-12 mb-4" />
                  <h3 className="text-2xl sm:text-3xl mb-6">{category.title}</h3>

                  <AnimatePresence mode="wait">
                    {selectedCategory === index ? (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-3"
                      >
                        {category.skills.map((skill, skillIndex) => (
                          <motion.div
                            key={skillIndex}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: skillIndex * 0.1 }}
                            className="flex items-start gap-3"
                          >
                            <div className="w-2 h-2 rounded-full bg-[#fbbf24] mt-1.5 flex-shrink-0"></div>
                            <span className="text-sm leading-relaxed">{skill}</span>
                          </motion.div>
                        ))}
                      </motion.div>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-center"
                      >
                        <motion.div
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="text-sm opacity-90"
                        >
                          Hover to explore ✨
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Animated border */}
                <motion.div
                  className="absolute inset-0 rounded-2xl"
                  style={{
                    background: `linear-gradient(45deg, transparent, ${selectedCategory === index ? 'rgba(255,255,255,0.3)' : 'transparent'}, transparent)`
                  }}
                  animate={{ rotate: selectedCategory === index ? 360 : 0 }}
                  transition={{ duration: 2, ease: "linear" }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}