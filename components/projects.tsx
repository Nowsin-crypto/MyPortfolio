import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, FolderGit2 } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    title: "LesionCare",
    description:
      "AI-powered mobile app that analyzes skin lesion images and provides personalized care suggestions. Trained ML models using 60,000+ datasets to classify lesions by shape, color, and texture. Achieved 1st Place among 17 groups!",
    image: "/lesioncare-project.png",
    tech: ["Python", "JavaScript", "Flask", "TensorFlow", "OpenCV", "Keras", "scikit-learn", "Firebase"],
    demo: "https://github.com/AIMD-UTD/LesionCare",
    github: "https://github.com/AIMD-UTD/LesionCare",
  },
  {
    title: "EcoTrack",
    description:
      "Energy tracking app that continuously monitors usage patterns for households and businesses, identifying inefficiencies and trends. Predicts future energy usage based on ML analysis of 18,000+ datasets and generates cost-saving recommendations.",
    image: "/ecotrack-project.png",
    tech: ["React", "Node.js", "JavaScript", "Material UI", "Chart.js", "Python", "Scikit-learn", "TensorFlow"],
    demo: "https://lnkd.in/gGvs59M2",
    github: "https://bit.ly/3Z7HSZE",
  },
  {
    title: "InvestAssure",
    description:
      "AI-powered investment suggestion app that analyzes 110+ stock data points and 55+ news articles across companies. Implemented NLP-driven news sentiment analysis with VADER, achieving 92% accuracy in flagging negative headlines. Built in under 24 hours!",
    image: "/investassure-project.png",
    tech: ["React", "Flask", "Python", "spaCy", "HTML/CSS", "JavaScript", "REST APIs", "NLP", "Firebase"],
    demo: "https://devpost.com/software/investment-fdmab8",
    github: "https://bit.ly/3H68LXG",
  },
  {
    title: "TravelMedic",
    description:
      "AI-powered travel planning app tailored for patients with ongoing health conditions. Implemented advanced mapping algorithms to locate nearby pharmacies, hospitals, and doctors. Includes virtual health diary for long-term travelers.",
    image: "/travelmedic-project.png",
    tech: ["JavaScript", "CSS", "React", "Tailwind CSS", "Firebase", "Gemini", "Google Maps API"],
    demo: "https://drive.google.com/file/d/1I8Wm1O1-U_M-i6svR2dlMs8bgULDCfIV/view?resourcekey",
    github: "https://github.com/hewzCode/TravelMedic",
  },
  {
    title: "Aeroscope",
    description:
      "Real-time flight tracking web application providing detailed flight information including status, delays, arrivals, and routes. Features interactive flight paths on a map and ability to save favorite flights. Recognized for exceptional interface design.",
    image: "/aeroscope-project.png",
    tech: ["JavaScript", "React", "CSS", "AviationStack API", "Firebase"],
    demo: "https://cometmail-my.sharepoint.com/:p:/r/personal/rmw210001_utdallas_edu/_layouts/15/Doc.aspx?sourcedoc=%7B52E2FC03-A062-4594-AB48-A091B9553E08%7D&file=Group05_SE_Presentation_Assignment%206%20_%20Fall2024.pptx&action=edit&mobileredirect=true&wdOrigin=APPHOME-WEB.DIRECT%2CAPPHOME-WEB.FILEBROWSER.RECENT&wdPreviousSession=a12f7ba8-e2a9-4c0e-bb04-fa1e373674d8&wdPreviousSessionSrc=AppHomeWeb&ct=1749792311757",
    github: "https://github.com/CS-3354-Srimathi-Group-5/FlightTracker-/tree/main",
  },
  {
    title: "Radiant Recommendation",
    description:
      "Personalized product recommendation app developed for Frontier sponsors within 24 hours. Enhanced user experience by providing recommendations based on customer data from past 3 months using Firebase Firestore for real-time updates.",
    image: "/radiant-recommendation-project.png",
    tech: ["JavaScript", "CSS", "React", "HTML", "Tailwind CSS", "Firebase"],
    demo: "https://youtu.be/1AnrHxiSbwg?si=yWG74aavzBXhixE0",
    github: "https://github.com/sxmar05/hack-utd",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <FolderGit2 className="h-8 w-8 text-primary" />
          <h2 className="text-4xl font-bold">Projects</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden hover:border-primary/50 transition-all group">
              <div className="relative h-48 bg-muted overflow-hidden">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed text-sm">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="px-2.5 py-1 bg-primary/10 text-primary text-xs font-medium rounded">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Button size="sm" variant="outline" asChild className="group/btn bg-transparent">
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="relative">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Demo
                      <span className="ml-1.5 text-base group-hover/btn:scale-110 transition-transform">👆</span>
                    </a>
                  </Button>
                  <Button size="sm" variant="outline" asChild className="group/btn bg-transparent">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="relative">
                      <Github className="mr-2 h-4 w-4" />
                      Code
                      <span className="ml-1.5 text-base group-hover/btn:scale-110 transition-transform">👆</span>
                    </a>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
