"use client"

import { motion } from "framer-motion"
import { UserPlus, CheckCircle, Rocket, Trophy } from "lucide-react"

const timelineSteps = [
  {
    icon: UserPlus,
    title: "Registration",
    date: "April 1 - April 20",
    description: "Sign up and form your team",
  },
  {
    icon: CheckCircle,
    title: "Shortlisting",
    date: "April 22 - April 25",
    description: "Selected teams announced",
  },
  {
    icon: Rocket,
    title: "Hackathon",
    date: "May 1 - May 2",
    description: "48 hours of building",
  },
  {
    icon: Trophy,
    title: "Results",
    date: "May 3",
    description: "Winners announced",
  },
]

export function Timeline() {
  return (
    <section id="timeline" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-cyan/5 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Event{" "}
            <span className="bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">
              Timeline
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground text-balance">
            Mark your calendars! Here&apos;s everything you need to know about
            important dates.
          </p>
        </motion.div>

        {/* Desktop Timeline */}
        <div className="hidden md:block relative">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-border to-transparent -translate-y-1/2" />
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink -translate-y-1/2 opacity-30" />

          <div className="grid grid-cols-4 gap-8">
            {timelineSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="relative flex flex-col items-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="relative z-10 w-16 h-16 rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center mb-6 shadow-lg shadow-neon-cyan/25"
                >
                  <step.icon className="w-7 h-7 text-primary-foreground" />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple opacity-50 blur-md -z-10" />
                </motion.div>
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-foreground mb-1">
                    {step.title}
                  </h3>
                  <p className="text-sm text-neon-cyan font-medium mb-2">
                    {step.date}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="md:hidden space-y-8">
          {timelineSteps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex gap-4"
            >
              <div className="relative flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center shadow-lg shadow-neon-cyan/25">
                  <step.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                {index < timelineSteps.length - 1 && (
                  <div className="w-0.5 flex-1 mt-2 bg-gradient-to-b from-neon-cyan to-neon-purple opacity-30" />
                )}
              </div>
              <div className="flex-1 pb-8">
                <h3 className="text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="text-sm text-neon-cyan font-medium">
                  {step.date}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
