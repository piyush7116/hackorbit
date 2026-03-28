"use client"

import { motion } from "framer-motion"
import { Rocket, Twitter, Github, Linkedin, Instagram, Mail } from "lucide-react"

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
]

const footerLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#tracks", label: "Tracks" },
  { href: "#timeline", label: "Timeline" },
  { href: "#prizes", label: "Prizes" },
  { href: "#faq", label: "FAQ" },
]

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-card/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {/* Brand */}
          <div className="space-y-4">
            <motion.a
              href="#home"
              className="inline-flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
            >
              <div className="relative">
                <Rocket className="w-8 h-8 text-neon-cyan" />
                <div className="absolute inset-0 w-8 h-8 bg-neon-cyan/30 blur-lg rounded-full" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink bg-clip-text text-transparent">
                HackOrbit
              </span>
            </motion.a>
            <p className="text-muted-foreground text-sm leading-relaxed">
              The ultimate hackathon experience. Build, innovate, and disrupt
              with the brightest minds in tech.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-lg bg-secondary/50 flex items-center justify-center text-muted-foreground hover:text-neon-cyan hover:bg-secondary transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-foreground font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-neon-cyan transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-foreground font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <a
                href="mailto:hello@hackorbit.dev"
                className="flex items-center gap-3 text-muted-foreground hover:text-neon-cyan transition-colors text-sm"
              >
                <Mail className="w-5 h-5" />
                hello@hackorbit.dev
              </a>
              <p className="text-muted-foreground text-sm">
                Have questions? Feel free to reach out. We&apos;re here to help!
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} HackOrbit. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Made with{" "}
            <span className="text-neon-pink">&hearts;</span> by the HackOrbit
            Team
          </p>
        </div>
      </div>
    </footer>
  )
}
