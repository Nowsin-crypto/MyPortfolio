import { Card } from "@/components/ui/card"
import { Award } from "lucide-react"
import Image from "next/image"

const certifications = [
  {
    title: "Certification of Completion of a Figma Course",
    image: "/Figma_Certification.png",
  },
  {
    title: "Certification of Short-term Working Group",
    image: "SWG_Certification.png",
  },
  {
    title: "Certification for Completion of AI Agent Foundation Program by NeuralSeek",
    image: "/AIAgent_Certification.png",
  },
  {
    title: "Certification for Completion of Agentic AI for Business Program by NeuralSeek",
    image: "/AgenticAIBuiseness_Certification.png",
  },
]

export function Certifications() {
  return (
    <section id="certifications" className="py-24 px-6 lg:px-8 bg-muted/30">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <Award className="h-8 w-8 text-primary" />
          <h2 className="text-4xl font-bold">Certifications</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <Card key={index} className="p-6 hover:border-primary/50 transition-colors flex flex-col items-center">
              {cert.image && (
                <div className="relative w-full h-40 mb-4 rounded-md overflow-hidden">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <h3 className="text-lg font-semibold text-center">{cert.title}</h3>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
