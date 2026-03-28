"use client"

import { motion } from "framer-motion"
import { Clock, Users, Globe } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    icon: Clock,
    title: "48 Hours",
    description: "Two full days of non-stop innovation and coding",
  },
  {
    icon: Users,
    title: "Team Size: 2-4",
    description: "Collaborate with fellow innovators and build together",
  },
  {
    icon: Globe,
    title: "Hybrid Mode",
    description: "Participate online or join us at our physical venue",
  },
]

export function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-purple/5 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            About{" "}
            <span className="bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">
              HackOrbit
            </span>
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-muted-foreground text-balance">
            HackOrbit is more than just a hackathon—it&apos;s a launchpad for
            the next generation of innovators. Whether you&apos;re a seasoned
            developer or just starting your coding journey, this is your chance
            to turn bold ideas into reality, connect with like-minded creators,
            and compete for incredible prizes.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
            >
              <Card className="group relative h-full bg-card/50 border-border backdrop-blur-sm hover:border-neon-cyan/50 transition-all duration-300 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-neon-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <CardContent className="relative p-8 text-center">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 mb-6"
                  >
                    <feature.icon className="w-8 h-8 text-neon-cyan" />
                  </motion.div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
