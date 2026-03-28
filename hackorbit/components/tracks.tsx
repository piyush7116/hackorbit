"use client"

import { motion } from "framer-motion"
import { Brain, Coins, HeartPulse, Banknote, Lightbulb, Shield } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const tracks = [
  {
    icon: Brain,
    title: "AI/ML",
    description:
      "Build intelligent solutions using machine learning and artificial intelligence",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    icon: Coins,
    title: "Web3",
    description:
      "Create decentralized applications and blockchain-based solutions",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: HeartPulse,
    title: "HealthTech",
    description:
      "Innovate in healthcare with technology-driven medical solutions",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: Banknote,
    title: "FinTech",
    description:
      "Revolutionize finance with cutting-edge financial technology",
    gradient: "from-yellow-500 to-orange-500",
  },
  {
    icon: Lightbulb,
    title: "Open Innovation",
    description:
      "Build anything that solves a real-world problem creatively",
    gradient: "from-pink-500 to-rose-500",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description:
      "Develop tools and solutions to protect digital infrastructure",
    gradient: "from-red-500 to-orange-500",
  },
]

export function Tracks() {
  return (
    <section id="tracks" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-neon-purple/5 via-transparent to-neon-cyan/5" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Hackathon{" "}
            <span className="bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">
              Tracks
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground text-balance">
            Choose your domain and build something extraordinary. Each track
            offers unique challenges and opportunities.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tracks.map((track, index) => (
            <motion.div
              key={track.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="group relative h-full bg-card/50 border-border backdrop-blur-sm hover:border-neon-cyan/50 transition-all duration-500 overflow-hidden cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/0 to-neon-purple/0 group-hover:from-neon-cyan/10 group-hover:to-neon-purple/10 transition-all duration-500" />
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br ${track.gradient}`} />
                <CardContent className="relative p-8">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${track.gradient} mb-6`}
                  >
                    <track.icon className="w-7 h-7 text-foreground" />
                  </motion.div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-neon-cyan transition-colors">
                    {track.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {track.description}
                  </p>
                </CardContent>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-neon-cyan to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
