"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Calendar, Building, ChevronLeft, ChevronRight } from "lucide-react"
import ExperienceDetailModal from "./experience-detail-modal"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

interface Experience {
  id: string
  company_name: string
  position: string
  duration: string
  description: string
  location: string
  is_current: boolean
  start_month: number
  start_year: number
  end_month?: number
  end_year?: number
  is_visible: boolean
  display_order: number
}

function formatDateRange(
  startMonth: number,
  startYear: number,
  endMonth?: number,
  endYear?: number,
  isCurrent?: boolean,
) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

  const startDate = `${months[startMonth - 1]} ${startYear}`

  if (isCurrent) {
    return `${startDate} - Present`
  }

  if (endMonth && endYear) {
    const endDate = `${months[endMonth - 1]} ${endYear}`
    return `${startDate} - ${endDate}`
  }

  return startDate
}

export default function ExperienceSection() {
  const [experiences, setExperiences] = useState<Experience[]>([])
  const [loading, setLoading] = useState(true)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { elementRef, isVisible, isAnimated } = useScrollAnimation({ threshold: 0.2 })

  useEffect(() => {
    fetchExperiences()
  }, [])

  const fetchExperiences = async () => {
    try {
      console.log("[v0] Fetching experiences from API...")
      const response = await fetch("/api/experience")
      console.log("[v0] Experience API response status:", response.status)

      if (response.ok) {
        const data = await response.json()
        console.log("[v0] Experience data received:", data)
        setExperiences(data.filter((exp: Experience) => exp.is_visible))
      } else {
        console.error("[v0] Experience API failed with status:", response.status)
      }
    } catch (error) {
      console.error("[v0] Error fetching experiences:", error)
    } finally {
      setLoading(false)
    }
  }

  const nextExperience = () => {
    setCurrentIndex((prev) => (prev + 1) % experiences.length)
  }

  const prevExperience = () => {
    setCurrentIndex((prev) => (prev - 1 + experiences.length) % experiences.length)
  }

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        prevExperience()
      } else if (event.key === "ArrowRight") {
        nextExperience()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [experiences.length])

  const handleExperienceClick = (experience: Experience) => {
    setSelectedExperience(experience)
    setIsModalOpen(true)
  }

  if (loading) {
    return (
      <section id="experience" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Experience</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              My professional journey and work experience in business analysis and data-driven solutions.
            </p>
          </div>
          <div className="space-y-6">
            {[1, 2].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-4 bg-muted rounded w-1/3 mb-2"></div>
                  <div className="h-3 bg-muted rounded w-1/4 mb-4"></div>
                  <div className="h-3 bg-muted rounded w-full mb-2"></div>
                  <div className="h-3 bg-muted rounded w-2/3"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (experiences.length === 0) {
    return (
      <section ref={elementRef} id="experience" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div
            className={`text-center mb-16 transition-all duration-700 ${
              isAnimated ? "opacity-100 translate-y-0" : "opacity-100 translate-y-4"
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Experience</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              My professional journey and work experience in business analysis and data-driven solutions.
            </p>
          </div>

          <div
            className={`max-w-3xl mx-auto text-center transition-all duration-1000 delay-300 ${
              isAnimated ? "opacity-100 translate-y-0" : "opacity-100 translate-y-6"
            }`}
          >
            <Card className="border-primary/20 bg-card">
              <CardContent className="p-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
                  <Building className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Fresh Graduate Ready to Excel</h3>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section ref={elementRef} id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isAnimated ? "opacity-100 translate-y-0" : "opacity-100 translate-y-4"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Experience</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            My professional journey and work experience in business analysis and data-driven solutions.
          </p>
        </div>

        <div
          className={`max-w-4xl mx-auto transition-all duration-1000 delay-300 ${
            isAnimated ? "opacity-100 translate-y-0" : "opacity-100 translate-y-6"
          }`}
        >
          <div className="relative flex items-center">
            {experiences.length > 1 && (
              <Button
                variant="outline"
                size="icon"
                onClick={prevExperience}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-12 w-12 bg-background border-2 hover:bg-accent shadow-lg -ml-6"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
            )}

            <div className="flex-1 overflow-hidden mx-12">
              <div
                className="flex transition-transform duration-300 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {experiences.map((experience, index) => (
                  <div key={experience.id} className="w-full flex-shrink-0">
                    <Card
                      className="hover:shadow-xl hover:scale-[1.02] transition-all duration-300 cursor-pointer border-2 hover:border-primary/20"
                      onClick={() => handleExperienceClick(experience)}
                    >
                      <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                          <div className="flex-1">
                            <h3 className="text-xl font-semibold mb-1">{experience.position}</h3>
                            <div className="flex items-center gap-2 text-primary font-medium mb-2">
                              <Building className="h-4 w-4" />
                              {experience.company_name}
                            </div>
                          </div>
                          <div className="flex flex-col md:items-end gap-2">
                            {experience.is_current && (
                              <Badge variant="default" className="w-fit">
                                Current
                              </Badge>
                            )}
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <Calendar className="h-4 w-4" />
                              {formatDateRange(
                                experience.start_month,
                                experience.start_year,
                                experience.end_month,
                                experience.end_year,
                                experience.is_current,
                              )}
                            </div>
                            {experience.location && (
                              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                <MapPin className="h-4 w-4" />
                                {experience.location}
                              </div>
                            )}
                          </div>
                        </div>
                        {experience.description && (
                          <p className="text-muted-foreground leading-relaxed line-clamp-3">{experience.description}</p>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>

            {experiences.length > 1 && (
              <Button
                variant="outline"
                size="icon"
                onClick={nextExperience}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-12 w-12 bg-background border-2 hover:bg-accent shadow-lg -mr-6"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            )}
          </div>

          {experiences.length > 1 && (
            <div className="flex items-center justify-center mt-8">
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">
                  {currentIndex + 1} / {experiences.length}
                </span>

                <div className="flex space-x-2">
                  {experiences.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        index === currentIndex ? "bg-primary" : "bg-muted-foreground/30"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <ExperienceDetailModal
          experience={selectedExperience}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </div>
    </section>
  )
}
