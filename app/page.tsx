import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { Experience } from "@/components/experience"
import { Skills } from "@/components/skills"
import { Projects } from "@/components/projects"
import { Certifications } from "@/components/certification"  // Fixed import path to plural 'certifications'
import { Footer } from "@/components/footer"

export default function Portfolio() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <Experience />
        <Skills />
        <Projects />        {/* Moved Projects before Certifications */}
        <Certifications />  {/* Certifications last */}
      </main>
      <Footer />
    </div>
  )
}
