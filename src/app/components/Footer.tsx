import { motion } from "motion/react";
import { Heart, Code2, Rocket } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-[#1e40af] via-[#1e3a8a] to-[#1e40af] text-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="flex justify-center items-center gap-2 mb-6">
            <Code2 className="w-8 h-8" />
            <h3 className="text-2xl sm:text-3xl">Internship Training 2026</h3>
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-6 mb-8 text-sm sm:text-base">
            <div className="flex items-center gap-2">
              <Rocket className="w-5 h-5 text-[#fbbf24]" />
              <span>Excellence in Learning</span>
            </div>
            <div className="w-1 h-1 bg-white/50 rounded-full hidden sm:block"></div>
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-[#fbbf24]" />
              <span>Built with Passion</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8 max-w-3xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-2xl sm:text-3xl mb-1">13</div>
              <div className="text-xs sm:text-sm text-blue-200">Interns</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-2xl sm:text-3xl mb-1">12+</div>
              <div className="text-xs sm:text-sm text-blue-200">Technologies</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-2xl sm:text-3xl mb-1">6</div>
              <div className="text-xs sm:text-sm text-blue-200">Skill Areas</div>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8">
            <p className="text-blue-200 text-sm sm:text-base mb-2">
              © {currentYear} Internship Training Team. All rights reserved.
            </p>
            <p className="text-blue-300 text-xs sm:text-sm">
              Transforming knowledge into excellence, one skill at a time.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}