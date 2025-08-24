"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap } from "lucide-react"
import { EducationDetailModal } from "./education-detail-modal"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

interface AboutData {
  title: string
  subtitle: string
  description1: string
  description2: string
  image_url: string
  education_title: string
  education_description: string
  education_institution?: string
  education_degree?: string
  education_duration?: string
  education_location?: string
  education_gpa?: string
  education_achievements?: string[]
  education_courses?: string[]
}

export default function AboutSection() {
  const [aboutData, setAboutData] = useState<AboutData>({
    title: "About Me",
    subtitle:
      "Passionate Business Analytics student with a drive to transform complex data into actionable business insights",
    description1:
      "I'm a dedicated Business Analytics student with a passion for uncovering meaningful patterns in data. My journey combines analytical thinking with business acumen to solve real-world challenges.",
    description2:
      "Through my studies and projects, I've developed expertise in statistical analysis, data visualization, and business intelligence tools. I believe that every dataset tells a story, and I'm here to help organizations discover and act on those stories.",
    image_url: "",
    education_title: "Education",
    education_description: "Business Analytics Student",
  })

  const [isEducationModalOpen, setIsEducationModalOpen] = useState(false)
  const { elementRef, isVisible, isAnimated } = useScrollAnimation({ threshold: 0.3 })

  useEffect(() => {
    fetchAboutData()
  }, [])

  const fetchAboutData = async () => {
    try {
      const response = await fetch("/api/about")
      if (response.ok) {
        const data = await response.json()
        if (data.content) {
          try {
            // Try to parse as JSON first (new format)
            const parsedData = JSON.parse(data.content)
            setAboutData({ ...aboutData, ...parsedData })
          } catch {
            // If parsing fails, treat as plain text (legacy format)
            setAboutData({
              ...aboutData,
              description1: data.content.split("\n\n")[0] || data.content,
              description2: data.content.split("\n\n")[1] || "",
            })
          }
        }
      }
    } catch (error) {
      console.error("Error fetching about data:", error)
    }
  }

  return (
    <section ref={elementRef} id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isAnimated ? "opacity-100 translate-y-0" : "opacity-100 translate-y-4"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{aboutData.title}</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{aboutData.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div
            className={`space-y-6 transition-all duration-1000 delay-200 ${
              isAnimated ? "opacity-100 translate-x-0" : "opacity-100 -translate-x-6"
            }`}
          >
            <p className="text-lg leading-relaxed">{aboutData.description1}</p>
            <p className="text-lg leading-relaxed">{aboutData.description2}</p>

            <div className="flex justify-center pt-6">
              <Card
                className="w-full max-w-md md:max-w-lg cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105 hover:-translate-y-1"
                onClick={() => setIsEducationModalOpen(true)}
              >
                <CardContent className="p-8 text-center">
                  <GraduationCap className="h-12 w-12 mx-auto mb-4 text-primary transition-transform duration-300 hover:scale-110" />
                  <h3 className="text-xl font-semibold mb-2">{aboutData.education_title}</h3>
                  <p className="text-base text-muted-foreground leading-relaxed">{aboutData.education_description}</p>
                  {aboutData.education_institution && (
                    <p className="text-sm text-muted-foreground mt-2 font-medium">{aboutData.education_institution}</p>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>

          <div
            className={`flex justify-center transition-all duration-1000 delay-300 ${
              isAnimated ? "opacity-100 translate-x-0" : "opacity-100 translate-x-6"
            }`}
          >
            <div className="relative group">
              {aboutData.image_url && (
                <img
                  src={aboutData.image_url || "/placeholder.svg"}
                  alt="Business Analytics Workspace"
                  className="rounded-lg shadow-2xl transition-all duration-500 group-hover:scale-105 group-hover:shadow-3xl"
                  loading="eager"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent rounded-lg transition-opacity duration-300 group-hover:opacity-75"></div>
            </div>
          </div>
        </div>
      </div>

      <EducationDetailModal
        isOpen={isEducationModalOpen}
        onClose={() => setIsEducationModalOpen(false)}
        educationData={aboutData}
      />
    </section>
  )
}
