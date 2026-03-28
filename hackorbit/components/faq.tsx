"use client"

import { motion } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Who can participate in HackOrbit?",
    answer:
      "HackOrbit is open to all students, developers, designers, and tech enthusiasts. Whether you're a beginner or an experienced professional, you're welcome to join and showcase your skills.",
  },
  {
    question: "Do I need a team to participate?",
    answer:
      "You can register as an individual or with a team of 2-4 members. If you register individually, we'll help you find teammates during our team formation session before the hackathon begins.",
  },
  {
    question: "Is there a registration fee?",
    answer:
      "No! HackOrbit is completely free to participate in. We believe in making innovation accessible to everyone.",
  },
  {
    question: "What should I bring to the hackathon?",
    answer:
      "Bring your laptop, charger, and any hardware you might need for your project. We'll provide food, drinks, and a comfortable working environment throughout the event.",
  },
  {
    question: "Can I start working on my project before the hackathon?",
    answer:
      "No, all coding and project work must begin after the hackathon officially starts. However, you can brainstorm ideas and plan your approach beforehand.",
  },
  {
    question: "What are the judging criteria?",
    answer:
      "Projects will be judged based on innovation, technical complexity, design and user experience, impact potential, and presentation quality. Our expert panel will evaluate each submission fairly.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-neon-purple/5 via-transparent to-neon-cyan/5" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground text-balance">
            Got questions? We&apos;ve got answers. If you don&apos;t find what
            you&apos;re looking for, feel free to reach out to us.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <AccordionItem
                  value={`item-${index}`}
                  className="border border-border rounded-xl px-6 bg-card/50 backdrop-blur-sm hover:border-neon-cyan/30 transition-colors data-[state=open]:border-neon-cyan/50"
                >
                  <AccordionTrigger className="text-left hover:no-underline py-5 text-foreground hover:text-neon-cyan transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
