'use client'

import { useState, useEffect } from "react"
import { Github, Linkedin, Mail, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useDance } from "@/components/DanceProvider"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const { isDancing } = useDance()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const dancingClass = isDancing ? "animate-dance-glow" : ""

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/80 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20"> {/* taller nav for bigger buttons */}
          <a
            href="#home"
            className="text-2xl font-semibold text-foreground hover:text-primary transition-colors"
          >
            NAM
          </a>

          <div className="hidden md:flex items-center gap-10 text-lg font-medium"> {/* Increased gap and text size */}
            <a href="#experience" className="text-muted-foreground hover:text-foreground transition-colors">
              Experience
            </a>
            <a href="#skills" className="text-muted-foreground hover:text-foreground transition-colors">
              Skills
            </a>
            <a href="#projects" className="text-muted-foreground hover:text-foreground transition-colors">
              Projects
            </a>
            <a href="#certifications" className="text-muted-foreground hover:text-foreground transition-colors">
              Certifications
            </a>
          </div>

          <div className="flex items-center gap-6"> {/* More gap for easier clicking */}
            <Button variant="ghost" size="icon" asChild className={dancingClass}>
              <a href="https://github.com/Nowsin-crypto" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github className="h-10 w-10" /> {/* Bigger icons */}
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild className={dancingClass}>
              <a
                href="http://www.linkedin.com/in/nowsinanzummozumder"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-10 w-10" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild className={dancingClass}>
              <a 
                href="mailto:nowsin4408@gmail.com" aria-label="Email"
              >
                <Mail className="h-10 w-10" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a
                href="/resume/Resume-Nowsin-09_27_2025.pdf"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Resume"
              >
                <FileText className="h-10 w-10" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
