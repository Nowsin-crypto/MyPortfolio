import { Card } from "@/components/ui/card"
import { Briefcase } from "lucide-react"

const experiences = [
  {
    title: "Software Engineering Intern",
    company: "Impekable",
    period: "Jul 2025 – Sep 2025",
    description:
      "Built scalable Python systems for video data extraction and processing, optimizing workflows for large-scale content analysis.",
    achievements: [
      "Built a scalable Python system using YouTube Data API to extract metadata and transcripts from 8,000+ videos, achieving 97% extraction accuracy",
      "Optimized transcript processing time from 12 hours to under 2 minutes per video, saving over 2,400 engineering hours",
      "Implemented automated metadata and thumbnail retrieval to enhance datasets for analytics and demos",
    ],
  },
  {
    title: "Artificial Intelligence Agent Developer Intern",
    company: "NeuralSeek",
    period: "Jul 2025 – Sep 2025",
    description:
      "Conducted research on AI trends and competitive analysis to inform product strategy, exploring Agentic AI concepts for workflow orchestration.",
    achievements: [
      "Explored Agentic AI concepts like RAGs and semantic scoring for workflow orchestration",
      "Balanced innovation with ethical AI design while collaborating on live projects",
      "Conducted research on AI trends and competitive analysis to inform product strategy",
    ],
  },
  {
    title: "AI/ML Project Lead and Mentor",
    company: "Artificial Intelligence Society at UTD",
    period: "Feb 2025 – May 2025",
    description:
      "Guided a student team on EcoTrack, a machine learning project analyzing energy consumption to reduce waste.",
    achievements: [
      "Developed EcoTrack with ML model trained on 18,000+ datasets to predict future energy usage",
      "Provided mentorship in algorithm development, debugging, and ML best practices",
      "Led team to successful delivery and recognition during a 4-month competition among 17 groups",
    ],
  },
  {
    title: "Undergraduate Researcher",
    company: "Short Term Working Group at UTD",
    period: "Jan 2024 – Mar 2024",
    description:
      "Developed a cohort-based model with Engineering and Computer Science students to assist K-12 teachers in educating students about the engineering process.",
    achievements: [
      "Collaborated with cross-disciplinary student teams on educational initiatives",
      "Created resources to help K-12 teachers teach engineering concepts",
      "Facilitated knowledge transfer between university and K-12 education",
    ],
  },
  {
    title: "Quality Verifier",
    company: "Samsung Electronics America",
    period: "Jun 2022 – Aug 2022",
    description:
      "Checked software functions and verified the quality of cell phones, tablets, and other electronic devices.",
    achievements: [
      "Achieved Distinct Recognition for constantly achieving above 100% devices functionality assured on a daily basis for 3 months",
      "Fixed small troubleshooting issues to ensure product quality",
      "Verified software functions across multiple electronic device categories",
    ],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <Briefcase className="h-8 w-8 text-primary" />
          <h2 className="text-4xl font-bold">Experience</h2>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <Card key={index} className="p-6 hover:border-primary/50 transition-colors">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold mb-1">{exp.title}</h3>
                  <p className="text-primary font-medium">{exp.company}</p>
                </div>
                <span className="text-sm text-muted-foreground mt-2 md:mt-0">{exp.period}</span>
              </div>

              <p className="text-muted-foreground mb-4 leading-relaxed">{exp.description}</p>

              <ul className="space-y-2">
                {exp.achievements.map((achievement, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-1">▸</span>
                    <span className="text-muted-foreground">{achievement}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
