import { Card } from "@/components/ui/card"
import { Code2, Layers, Database, Wrench } from "lucide-react"

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["Java", "Python", "C++/C", "JavaScript", "SQL", "HTML", "CSS", "BASH"],
  },
  {
    title: "Frameworks & Libraries",
    icon: Layers,
    skills: [
      "React",
      "Node.js",
      "Flask",
      "TensorFlow",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Material UI",
      "Tailwind CSS",
      "Shadcn UI",
      "OpenCV",
      "Keras",
      "Chart.js",
      "EJS",
    ],
  },
  {
    title: "Databases & Tools",
    icon: Database,
    skills: ["Firebase", "Supabase", "MySQL", "REST APIs", "Google Cloud APIs", "NLP", "Image Classification"],
  },
  {
    title: "Tools & Technologies",
    icon: Wrench,
    skills: ["Git", "GitHub", "Figma", "Postman", "UNIX", "VS Code", "Google Generative AI", "spaCy"],
  },
]

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-12">
          <Code2 className="h-8 w-8 text-primary" />
          <h2 className="text-4xl font-bold">Technical Skills</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon
            return (
              <Card key={index} className="p-6 hover:border-primary/50 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <span key={i} className="px-3 py-1.5 bg-secondary text-secondary-foreground text-sm rounded-md">
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
