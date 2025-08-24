"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Eye } from "lucide-react"
import ProjectDetailModal from "./project-detail-modal"
import AllProjectsModal from "./all-projects-modal"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

type Project = {
  id: string
  title: string
  description: string
  long_description?: string
  technologies: string[]
  image_url?: string
  github_url?: string
  live_url?: string
  category?: string
}

export default function ProjectsSection() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false)
  const [isAllProjectsModalOpen, setIsAllProjectsModalOpen] = useState(false)

  const { elementRef, isVisible, isAnimated } = useScrollAnimation({ threshold: 0.2 })

  useEffect(() => {
    async function fetchProjects() {
      try {
        console.log("[v0] Fetching projects from API...")
        const response = await fetch("/api/projects")
        console.log("[v0] Projects API response status:", response.status)
        if (!response.ok) {
          throw new Error("Failed to fetch projects")
        }
        const data = await response.json()
        console.log("[v0] Projects data received:", data)
        setProjects(data)
      } catch (error) {
        console.error("[v0] Error fetching projects:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [])

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project)
    setIsProjectModalOpen(true)
  }

  const handleViewAllProjects = () => {
    setIsAllProjectsModalOpen(true)
  }

  if (loading) {
    return (
      <section id="projects" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
            <div className="animate-pulse space-y-4">
              <div className="h-4 bg-muted rounded w-1/2 mx-auto"></div>
              <div className="h-4 bg-muted rounded w-1/3 mx-auto"></div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (projects.length === 0) {
    return (
      <section id="projects" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Real-world applications of data analytics and business intelligence
            </p>
          </div>
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Eye className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No projects to display</h3>
            <p className="text-muted-foreground">Projects will appear here once they are added and made visible.</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section ref={elementRef} id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isAnimated ? "opacity-100 translate-y-0" : "opacity-100 translate-y-4"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real-world applications of data analytics and business intelligence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={project.id}
              className={`group hover:shadow-xl hover:scale-[1.02] transition-all duration-700 overflow-hidden cursor-pointer border-2 hover:border-primary/20 ${
                isAnimated ? "opacity-100 translate-y-0" : "opacity-100 translate-y-6"
              }`}
              style={{ transitionDelay: `${index * 150 + 300}ms` }}
              onClick={() => handleProjectClick(project)}
            >
              <div className="relative overflow-hidden">
                {project.image_url && (
                  <img
                    src={project.image_url || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="eager"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                    {project.github_url && project.github_url !== "#" && (
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={(e) => {
                          e.stopPropagation()
                          window.open(project.github_url, "_blank")
                        }}
                      >
                        <Github className="h-4 w-4 mr-1" />
                        Code
                      </Button>
                    )}
                    {project.live_url && project.live_url !== "#" && (
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={(e) => {
                          e.stopPropagation()
                          window.open(project.live_url, "_blank")
                        }}
                      >
                        <ExternalLink className="h-4 w-4 mr-1" />
                        Live
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">{project.title}</CardTitle>
                  <Badge variant="outline" className="text-xs">
                    {project.category}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {projects.length > 0 && (
          <div
            className={`text-center mt-12 transition-all duration-700 delay-700 ${
              isAnimated ? "opacity-100 translate-y-0" : "opacity-100 translate-y-4"
            }`}
          >
            <Button variant="outline" size="lg" onClick={handleViewAllProjects}>
              <Eye className="mr-2 h-4 w-4" />
              View All Projects
            </Button>
          </div>
        )}

        <ProjectDetailModal
          project={selectedProject}
          isOpen={isProjectModalOpen}
          onClose={() => setIsProjectModalOpen(false)}
        />

        <AllProjectsModal
          projects={projects}
          isOpen={isAllProjectsModalOpen}
          onClose={() => setIsAllProjectsModalOpen(false)}
          onProjectClick={handleProjectClick}
        />
      </div>
    </section>
  )
}
