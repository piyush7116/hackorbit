"use client"

import { motion } from "framer-motion"
import { Trophy, Medal, Award, Gift } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const prizes = [
  {
    place: "1st Place",
    amount: "$25,000",
    icon: Trophy,
    gradient: "from-yellow-400 to-amber-500",
    glow: "shadow-yellow-500/30",
    perks: ["Internship Opportunities", "Mentorship Program", "Swag Kit"],
  },
  {
    place: "2nd Place",
    amount: "$15,000",
    icon: Medal,
    gradient: "from-slate-300 to-slate-400",
    glow: "shadow-slate-400/30",
    perks: ["Interview Fast-Track", "Cloud Credits", "Swag Kit"],
  },
  {
    place: "3rd Place",
    amount: "$10,000",
    icon: Award,
    gradient: "from-amber-600 to-amber-700",
    glow: "shadow-amber-600/30",
    perks: ["Resume Review", "Course Access", "Swag Kit"],
  },
]

export function Prizes() {
  return (
    <section id="prizes" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-neon-cyan/5 via-transparent to-neon-purple/5" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Amazing{" "}
            <span className="bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">
              Prizes
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-8 text-balance">
            Compete for incredible rewards and recognition. Your innovation
            deserves to be celebrated.
          </p>

          {/* Total Prize Pool */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 border border-neon-cyan/30"
          >
            <Gift className="w-8 h-8 text-neon-cyan" />
            <div className="text-left">
              <p className="text-sm text-muted-foreground">Total Prize Pool</p>
              <p className="text-3xl font-bold bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">
                $50,000+
              </p>
            </div>
          </motion.div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {prizes.map((prize, index) => (
            <motion.div
              key={prize.place}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              className={index === 0 ? "md:-mt-8" : ""}
            >
              <Card
                className={`group relative h-full bg-card/50 border-border backdrop-blur-sm hover:border-neon-cyan/50 transition-all duration-500 overflow-hidden ${prize.glow} hover:shadow-lg`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/0 to-neon-purple/0 group-hover:from-neon-cyan/5 group-hover:to-neon-purple/5 transition-all duration-500" />
                <CardContent className="relative p-8 text-center">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${prize.gradient} mb-6 shadow-lg ${prize.glow}`}
                  >
                    <prize.icon className="w-10 h-10 text-primary-foreground" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    {prize.place}
                  </h3>
                  <p className="text-4xl font-bold bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent mb-6">
                    {prize.amount}
                  </p>
                  <ul className="space-y-2">
                    {prize.perks.map((perk) => (
                      <li
                        key={perk}
                        className="text-sm text-muted-foreground flex items-center justify-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan" />
                        {perk}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                {index === 0 && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink" />
                )}
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
