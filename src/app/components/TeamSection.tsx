import { useState } from "react";
import { motion } from "motion/react";
import {
  Users,
  Heart,
  Award,
  Calendar,
  Sparkles,
} from "lucide-react";

export function TeamSection() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-[#1e40af] mb-4">
            Our Internship Experience
          </h2>
          <div className="w-24 h-1 bg-[#fbbf24] mx-auto mb-6"></div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto mb-4">
            13 passionate interns united through learning,
            collaboration, and growth
          </p>
          <motion.p
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-base text-[#7f1d1d] flex items-center justify-center gap-2"
          >
            <span>
              ✨ Click the card to explore our journey! ✨
            </span>
          </motion.p>
        </motion.div>

        {/* Single Flip Card */}
        <div className="max-w-4xl mx-auto">
          <div className="perspective-1000 h-[500px] sm:h-[600px]">
            <motion.div
              className="relative w-full h-full cursor-pointer"
              onClick={() => setIsFlipped(!isFlipped)}
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.6, type: "spring" }}
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Front of card - Group Photo */}
              <div
                className="absolute w-full h-full backface-hidden bg-white rounded-2xl shadow-2xl overflow-hidden border-t-8 border-[#1e40af]"
                style={{ backfaceVisibility: "hidden" }}
              >
                <div className="relative overflow-hidden group h-full">
                  <motion.img
                    src="https://i.imgur.com/mKgQJH9.jpeg"
                    alt="Internship Team"
                    className="w-full h-4/5 object-cover"
                  />

                  {/* Cute floating hearts on hover */}
                  <div className="absolute inset-0 pointer-events-none">
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute"
                        style={{
                          left: `${20 + i * 15}%`,
                          bottom: "30%",
                        }}
                        initial={{ opacity: 0, y: 0 }}
                        whileHover={{
                          opacity: [0, 1, 0],
                          y: -60,
                        }}
                        transition={{
                          duration: 2,
                          delay: i * 0.2,
                          repeat: Infinity,
                        }}
                      >
                        <Heart className="w-6 h-6 text-red-500 fill-red-500" />
                      </motion.div>
                    ))}
                  </div>

                  {/* Hover overlay with click hint */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-32 left-0 right-0 text-center">
                      <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                        }}
                        className="text-white text-lg bg-[#fbbf24] inline-block px-6 py-3 rounded-full"
                      >
                        Click to discover our story! 🎴
                      </motion.div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-r from-[#1e40af] to-[#3b82f6] text-white text-center">
                  <h3 className="text-2xl sm:text-3xl mb-2">
                    Our Amazing Team
                  </h3>
                  <p className="text-lg opacity-90">
                    13 Interns • 3 Locations • Endless
                    Possibilities
                  </p>
                </div>
              </div>

              {/* Back of card - Program Details */}
              <div
                className="absolute w-full h-full backface-hidden bg-gradient-to-br from-[#1e40af] to-[#1e3a8a] rounded-2xl shadow-2xl overflow-hidden border-t-8 border-[#fbbf24]"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                <div className="h-full flex flex-col p-8 sm:p-12 text-white relative overflow-hidden">
                  {/* Animated background pattern */}
                  <motion.div
                    className="absolute inset-0 opacity-10"
                    animate={{
                      backgroundPosition: [
                        "0% 0%",
                        "100% 100%",
                      ],
                    }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    style={{
                      backgroundImage:
                        "radial-gradient(circle, white 1px, transparent 1px)",
                      backgroundSize: "20px 20px",
                    }}
                  />

                  <div className="relative z-10 h-full flex flex-col">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: isFlipped ? 1 : 0 }}
                      transition={{
                        delay: 0.3,
                        type: "spring",
                      }}
                      className="mb-8 text-center"
                    >
                      <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Users className="w-12 h-12 text-[#fbbf24]" />
                      </div>
                      <h3 className="text-3xl sm:text-4xl mb-4">
                        Our Internship Journey
                      </h3>
                    </motion.div>

                    <div className="space-y-6 flex-1 overflow-y-auto">
                      {/* Buddy & Mentor Program */}
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{
                          opacity: isFlipped ? 1 : 0,
                          x: isFlipped ? 0 : -20,
                        }}
                        transition={{ delay: 0.4 }}
                        className="bg-white/10 backdrop-blur-sm rounded-xl p-6"
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-[#fbbf24] rounded-full flex items-center justify-center flex-shrink-0">
                            <Users className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h4 className="text-xl mb-2">
                              Buddy & Mentor Program
                            </h4>
                            <p className="text-blue-100 text-sm leading-relaxed">
                              Each intern was paired with
                              experienced buddies and mentors
                              who guided us through our learning
                              journey, provided invaluable
                              insights, and helped us navigate
                              challenges. This supportive
                              network fostered a collaborative
                              environment where we could grow
                              both professionally and
                              personally.
                            </p>
                          </div>
                        </div>
                      </motion.div>

                      {/* Engagement Mania */}
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{
                          opacity: isFlipped ? 1 : 0,
                          x: isFlipped ? 0 : -20,
                        }}
                        transition={{ delay: 0.5 }}
                        className="bg-white/10 backdrop-blur-sm rounded-xl p-6"
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-[#7f1d1d] rounded-full flex items-center justify-center flex-shrink-0">
                            <Sparkles className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h4 className="text-xl mb-2">
                              Engagement Mania Participation
                            </h4>
                            <p className="text-blue-100 text-sm leading-relaxed">
                              We actively participated in
                              Engagement Mania activities,
                              building team spirit through fun
                              challenges, competitions, and
                              interactive sessions. These events
                              strengthened our bonds, enhanced
                              our communication skills, and
                              created memorable experiences that
                              went beyond technical learning.
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    </div>

                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: isFlipped ? 1 : 0 }}
                      transition={{ delay: 1 }}
                      className="text-center mt-6 text-sm text-blue-300"
                    >
                      Click again to flip back ↩️
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}