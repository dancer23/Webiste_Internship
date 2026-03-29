import { motion } from "motion/react";
import { BookOpen, Brain, Code, Database, GitBranch, Award, Sparkles } from "lucide-react";

export function LearningRoadmap() {
  const roadmapStages = [
    {
      icon: BookOpen,
      title: "Soft Skills",
      week: "Days 1-5",
      description: "Communication, teamwork, and leadership fundamentals",
      color: "bg-[#1e40af]",
      position: "left"
    },
    {
      icon: Brain,
      title: "AI & Java Basics",
      week: "Days 6-9",
      description: "AI-based self-paced learning and Java programming",
      color: "bg-[#7f1d1d]",
      position: "right"
    },
    {
      icon: Code,
      title: "Spring Boot & Backend",
      week: "Days 10-12",
      description: "Building robust backend systems with Spring Boot",
      color: "bg-[#14532d]",
      position: "left"
    },
    {
      icon: Code,
      title: "Frontend Mastery",
      week: "Days 13-15",
      description: "React, Vue.js, HTML & CSS for modern UIs",
      color: "bg-[#1e40af]",
      position: "right"
    },
    {
      icon: Database,
      title: "Database Systems",
      week: "Days 16-18",
      description: "PostgreSQL",
      color: "bg-[#7f1d1d]",
      position: "left"
    },
    {
      icon: GitBranch,
      title: "DevOps & Deployment",
      week: "Days 19-20",
      description: "CI/CD pipelines and infrastructure",
      color: "bg-[#14532d]",
      position: "right"
    },
    {
      icon: Award,
      title: "Excellence Achieved",
      week: "20+ Days",
      description: "Continuous learning and real-world projects",
      color: "bg-[#fbbf24]",
      position: "center"
    }
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-8 h-8 text-[#fbbf24]" />
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-[#1e40af]">
              Our Learning Journey
            </h2>
            <Sparkles className="w-8 h-8 text-[#fbbf24]" />
          </div>
          <div className="w-24 h-1 bg-[#fbbf24] mx-auto mb-6"></div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Follow the roadmap of our incredible learning adventure
          </p>
        </motion.div>

        {/* Roadmap */}
        <div className="relative">
          {/* Central Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-[#1e40af] via-[#7f1d1d] to-[#fbbf24] h-full"></div>

          {/* Mobile Line */}
          <div className="md:hidden absolute left-8 w-1 bg-gradient-to-b from-[#1e40af] via-[#7f1d1d] to-[#fbbf24] h-full"></div>

          <div className="space-y-12 md:space-y-24">
            {roadmapStages.map((stage, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: stage.position === "left" ? -100 : stage.position === "right" ? 100 : 0, y: 50 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative ${
                  stage.position === "center" 
                    ? "flex justify-center" 
                    : "md:grid md:grid-cols-2 md:gap-8"
                }`}
              >
                {/* Left Side Card */}
                {stage.position === "left" && (
                  <>
                    <motion.div
                      whileHover={{ scale: 1.05, rotate: 2 }}
                      className="md:text-right mb-4 md:mb-0 ml-16 md:ml-0"
                    >
                      <div className="inline-block md:block">
                        <div className={`${stage.color} text-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow relative`}>
                          <motion.div
                            className="absolute -top-3 -right-3 bg-[#fbbf24] rounded-full p-2"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                          >
                            <stage.icon className="w-6 h-6 text-white" />
                          </motion.div>
                          <div className="mb-2 text-sm opacity-90">{stage.week}</div>
                          <h3 className="text-xl sm:text-2xl mb-2">{stage.title}</h3>
                          <p className="text-sm opacity-90">{stage.description}</p>
                        </div>
                      </div>
                    </motion.div>
                    <div className="hidden md:block"></div>
                  </>
                )}

                {/* Center Dot */}
                <motion.div
                  className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 -translate-y-1 z-10"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className={`w-6 h-6 ${stage.color} rounded-full border-4 border-white shadow-lg`}></div>
                </motion.div>

                {/* Right Side Card */}
                {stage.position === "right" && (
                  <>
                    <div className="hidden md:block"></div>
                    <motion.div
                      whileHover={{ scale: 1.05, rotate: -2 }}
                      className="ml-16 md:ml-0"
                    >
                      <div className={`${stage.color} text-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow relative`}>
                        <motion.div
                          className="absolute -top-3 -left-3 bg-[#fbbf24] rounded-full p-2"
                          animate={{ rotate: -360 }}
                          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        >
                          <stage.icon className="w-6 h-6 text-white" />
                        </motion.div>
                        <div className="mb-2 text-sm opacity-90">{stage.week}</div>
                        <h3 className="text-xl sm:text-2xl mb-2">{stage.title}</h3>
                        <p className="text-sm opacity-90">{stage.description}</p>
                      </div>
                    </motion.div>
                  </>
                )}

                {/* Center Card (Final) */}
                {stage.position === "center" && (
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: [0, 5, -5, 0] }}
                    className="ml-16 md:ml-0 max-w-md"
                  >
                    <div className={`${stage.color} text-gray-900 p-8 rounded-2xl shadow-2xl relative overflow-hidden`}>
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        animate={{ x: [-100, 400] }}
                        transition={{ duration: 3, repeat: Infinity, repeatDelay: 1 }}
                      />
                      <motion.div
                        className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-white rounded-full p-3"
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <stage.icon className="w-8 h-8 text-[#fbbf24]" />
                      </motion.div>
                      <div className="mt-6 text-center">
                        <div className="mb-2 text-sm opacity-90">{stage.week}</div>
                        <h3 className="text-2xl sm:text-3xl mb-2">{stage.title}</h3>
                        <p className="text-sm opacity-90">{stage.description}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Cute floating stars */}
        <div className="relative mt-12 h-20">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{ left: `${20 + i * 15}%`, top: "50%" }}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 180, 360],
                scale: [1, 1.2, 1]
              }}
              transition={{
                duration: 3,
                delay: i * 0.2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Sparkles className="w-6 h-6 text-[#fbbf24]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}