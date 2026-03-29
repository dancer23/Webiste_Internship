import { useState } from "react";
import { motion } from "motion/react";
import { Linkedin, Github, Mail, Award, Code, Heart } from "lucide-react";

interface FlipCardProps {
  member: {
    name: string;
    role: string;
    image: string;
    specialization: string;
    gender: string;
  };
  color: string;
}

export function FlipCard({ member, color }: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const achievements = [
    "Completed 100+ hours of training",
    "Mastered multiple technologies",
    "Built real-world projects",
    "Excellent team collaboration"
  ];

  return (
    <div className="perspective-1000 h-[400px] sm:h-[420px]">
      <motion.div
        className="relative w-full h-full cursor-pointer"
        onClick={() => setIsFlipped(!isFlipped)}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring" }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front of card */}
        <div
          className={`absolute w-full h-full backface-hidden bg-white rounded-xl shadow-lg overflow-hidden border-t-4 ${color} hover:shadow-2xl transition-shadow`}
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="relative overflow-hidden group">
            <motion.img
              src={member.image}
              alt={member.name}
              className="w-full h-64 sm:h-72 object-cover"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
            />
            
            {/* Cute floating hearts on hover */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute"
                  style={{ 
                    left: `${30 + i * 20}%`,
                    bottom: "20%"
                  }}
                  initial={{ opacity: 0, y: 0 }}
                  whileHover={{ 
                    opacity: [0, 1, 0],
                    y: -50,
                  }}
                  transition={{
                    duration: 2,
                    delay: i * 0.2,
                    repeat: Infinity
                  }}
                >
                  <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                </motion.div>
              ))}
            </div>

            {/* Hover overlay with click hint */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-4 left-0 right-0 text-center">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="text-white text-sm bg-[#fbbf24] inline-block px-4 py-2 rounded-full"
                >
                  Click to flip! 🎴
                </motion.div>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <h3 className="text-xl text-gray-900 mb-2">{member.name}</h3>
            <p className="text-[#1e40af] mb-2">{member.role}</p>
            <p className="text-sm text-gray-600">{member.specialization}</p>
          </div>
        </div>

        {/* Back of card */}
        <div
          className={`absolute w-full h-full backface-hidden bg-gradient-to-br from-[#1e40af] to-[#1e3a8a] rounded-xl shadow-lg overflow-hidden border-t-4 ${color}`}
          style={{ 
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)"
          }}
        >
          <div className="h-full flex flex-col p-6 text-white relative overflow-hidden">
            {/* Animated background pattern */}
            <motion.div
              className="absolute inset-0 opacity-10"
              animate={{
                backgroundPosition: ["0% 0%", "100% 100%"],
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              style={{
                backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
                backgroundSize: "20px 20px"
              }}
            />

            <div className="relative z-10">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: isFlipped ? 1 : 0 }}
                transition={{ delay: 0.3, type: "spring" }}
                className="mb-4"
              >
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-10 h-10 text-[#fbbf24]" />
                </div>
                <h3 className="text-2xl text-center mb-2">{member.name}</h3>
                <p className="text-blue-200 text-center text-sm mb-1">{member.role}</p>
                <p className="text-blue-300 text-center text-xs mb-6">{member.specialization}</p>
              </motion.div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-sm">
                  <Code className="w-4 h-4 text-[#fbbf24]" />
                  <span>Key Achievements:</span>
                </div>
                {achievements.map((achievement, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: isFlipped ? 1 : 0, x: isFlipped ? 0 : -20 }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="flex items-start gap-2 text-sm text-blue-100"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#fbbf24] mt-2 flex-shrink-0"></div>
                    <span>{achievement}</span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: isFlipped ? 1 : 0 }}
                transition={{ delay: 0.8 }}
                className="flex justify-center gap-4 mt-auto"
              >
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white hover:text-[#1e40af] transition-colors"
                  aria-label={`${member.name} LinkedIn`}
                >
                  <Linkedin className="w-5 h-5" />
                </motion.a>
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.2, rotate: -5 }}
                  className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white hover:text-[#1e40af] transition-colors"
                  aria-label={`${member.name} GitHub`}
                >
                  <Github className="w-5 h-5" />
                </motion.a>
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white hover:text-[#1e40af] transition-colors"
                  aria-label={`${member.name} Email`}
                >
                  <Mail className="w-5 h-5" />
                </motion.a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: isFlipped ? 1 : 0 }}
                transition={{ delay: 1 }}
                className="text-center mt-4 text-xs text-blue-300"
              >
                Click again to flip back ↩️
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
