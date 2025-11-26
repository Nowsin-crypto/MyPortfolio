'use client'

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useDance } from "@/components/DanceProvider"

export function Hero() {
  const { setIsDancing } = useDance()

  const handleGetInTouchClick = () => {
    setIsDancing(true)
    setTimeout(() => setIsDancing(false), 4000) // Animate for 4 seconds
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 lg:px-8 pt-16">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-block mb-4 px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full">
          Available for opportunities
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">Nowsin Anzum Mozumder</h1>

        <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-balance max-w-2xl mx-auto leading-relaxed">
          Software Engineering student at the University of Texas at Dallas, graduating May 2026. Passionate about
          full-stack web development, focusing on backend development and exploring AI/ML integration in web
          applications.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button size="lg" asChild>
            <a href="#projects">
              View My Work
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button size="lg" variant="outline" onClick={handleGetInTouchClick}>
            Get In Touch
          </Button>
        </div>
      </div>
    </section>
  )
}
