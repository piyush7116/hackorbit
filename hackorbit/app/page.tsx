import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Tracks } from "@/components/tracks"
import { Timeline } from "@/components/timeline"
import { Prizes } from "@/components/prizes"
import { FAQ } from "@/components/faq"
import { Register } from "@/components/register"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Tracks />
      <Timeline />
      <Prizes />
      <FAQ />
      <Register />
      <Footer />
    </main>
  )
}
