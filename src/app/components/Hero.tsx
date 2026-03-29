import { motion } from "motion/react";
import { ChevronDown, Sparkles, Star, Zap } from "lucide-react";

export function Hero() {
  const scrollToNext = () => {
    const nextSection = document.getElementById("overview");
    nextSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1e40af] via-[#3b82f6] to-[#1e3a8a] text-white overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        
        {/* Floating cute elements */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${10 + i * 12}%`,
              top: `${15 + (i % 3) * 25}%`
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 360],
              scale: [1, 1.3, 1]
            }}
            transition={{
              duration: 3 + i * 0.5,
              delay: i * 0.3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {i % 3 === 0 ? (
              <Star className="w-6 h-6 text-[#fbbf24] fill-[#fbbf24]" />
            ) : i % 3 === 1 ? (
              <Sparkles className="w-6 h-6 text-white" />
            ) : (
              <Zap className="w-6 h-6 text-[#fbbf24]" />
            )}
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="inline-block text-6xl mb-4"
          >
            🎓
          </motion.div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6">
            Internship Training Journey
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl mb-4 text-blue-100">
            Transforming Knowledge into Excellence
          </p>
          <p className="text-base sm:text-lg md:text-xl mb-12 text-blue-200 max-w-3xl mx-auto">
            A comprehensive showcase of skills, technologies, and growth achieved by our dynamic team of 13 talented interns
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {[
            { label: "13 Interns", emoji: "👥" },
            { label: "10+ Technologies", emoji: "💻" },
            { label: "Multiple Domains", emoji: "🚀" }
          ].map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full border border-white/30 cursor-pointer"
            >
              <span className="text-sm sm:text-base">{stat.emoji} {stat.label}</span>
            </motion.div>
          ))}
        </motion.div>

        <motion.button
          onClick={scrollToNext}
          className="mx-auto block"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          whileHover={{ scale: 1.2 }}
          aria-label="Scroll to next section"
        >
          <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full">
            <ChevronDown className="w-8 h-8 sm:w-10 sm:h-10" />
          </div>
        </motion.button>
      </div>
    </section>
  );
}