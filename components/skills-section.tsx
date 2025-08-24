"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { BarChart3, Database, Code, Brain, TrendingUp, PieChart, FileSpreadsheet, Zap } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

type Skill = {
  id?: string
  name: string
  category: string
  proficiency: number
  display_order?: number
}

const categoryIcons: Record<string, any> = {
  Analytics: BarChart3,
  Programming: Code,
  Database: Database,
  Visualization: PieChart,
  "Machine Learning": Brain,
  "Business Intelligence": TrendingUp,
  Tools: FileSpreadsheet,
  Other: Zap,
}

export default function SkillsSection() {
  const [skills, setSkills] = useState<Skill[]>([])
  const [loading, setLoading] = useState(true)
  const { elementRef, isVisible, isAnimated } = useScrollAnimation({ threshold: 0.2 })

  useEffect(() => {
    async function fetchSkills() {
      try {
        console.log("[v0] Fetching skills from API...")
        const response = await fetch("/api/skills")
        console.log("[v0] Skills API response status:", response.status)

        if (!response.ok) {
          throw new Error(`Failed to fetch skills: ${response.status}`)
        }
        const data = await response.json()
        console.log("[v0] Skills data received:", data)
        setSkills(data)
      } catch (error) {
        console.error("[v0] Error fetching skills:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchSkills()
  }, [])

  // Group skills by category
  const skillsByCategory = skills.reduce(
    (acc, skill) => {
      if (!acc[skill.category]) {
        acc[skill.category] = []
      }
      acc[skill.category].push(skill)
      return acc
    },
    {} as Record<string, Skill[]>,
  )

  // Default skills if database is empty
  const defaultSkills = {
    Analytics: [
      { name: "Statistical Analysis", proficiency: 85 },
      { name: "Data Mining", proficiency: 80 },
      { name: "Predictive Modeling", proficiency: 75 },
    ],
    Programming: [
      { name: "Python", proficiency: 90 },
      { name: "R", proficiency: 85 },
      { name: "SQL", proficiency: 88 },
    ],
    Visualization: [
      { name: "Tableau", proficiency: 85 },
      { name: "Power BI", proficiency: 80 },
      { name: "Excel", proficiency: 95 },
    ],
    Tools: [
      { name: "Jupyter", proficiency: 90 },
      { name: "Git", proficiency: 75 },
      { name: "SPSS", proficiency: 70 },
    ],
  }

  const displaySkills = Object.keys(skillsByCategory).length > 0 ? skillsByCategory : defaultSkills

  if (loading) {
    return (
      <section id="skills" className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Skills & Expertise</h2>
            <div className="animate-pulse space-y-4">
              <div className="h-4 bg-muted rounded w-1/2 mx-auto"></div>
              <div className="h-4 bg-muted rounded w-1/3 mx-auto"></div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section ref={elementRef} id="skills" className="py-20 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isAnimated ? "opacity-100 translate-y-0" : "opacity-100 translate-y-4"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Skills & Expertise</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive toolkit for transforming data into strategic business value
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(displaySkills).map(([category, categorySkills], index) => {
            const IconComponent = categoryIcons[category] || Zap

            return (
              <Card
                key={category}
                className={`hover:shadow-xl hover:scale-[1.03] transition-all duration-700 border-2 hover:border-primary/20 ${
                  isAnimated ? "opacity-100 translate-y-0" : "opacity-100 translate-y-6"
                }`}
                style={{ transitionDelay: `${index * 100 + 300}ms` }}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <IconComponent className="h-5 w-5 text-primary" />
                    </div>
                    {category}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {categorySkills.map((skill, skillIndex) => (
                    <div key={skill.name || skillIndex} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-sm">{skill.name}</span>
                        <Badge variant="secondary" className="text-xs">
                          {skill.proficiency}%
                        </Badge>
                      </div>
                      <Progress value={skill.proficiency} className="h-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
