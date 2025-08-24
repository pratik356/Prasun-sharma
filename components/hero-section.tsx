"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { FileText, ArrowDown } from "lucide-react"
import ResumePreviewModal from "@/components/resume-preview-modal"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export default function HeroSection() {
  const [profileImage, setProfileImage] = useState<string>("")
  const [showResumeModal, setShowResumeModal] = useState(false)
  const [resumeUrl, setResumeUrl] = useState<string | null>(null)
  const [resumeLoading, setResumeLoading] = useState(true)

  const { elementRef, isVisible, isAnimated } = useScrollAnimation({ threshold: 0.2 })

  useEffect(() => {
    async function fetchProfileImage() {
      try {
        const response = await fetch("/api/profile")
        if (response.ok) {
          const data = await response.json()
          if (data.profile_image_url) {
            setProfileImage(data.profile_image_url)
          }
        }
      } catch (error) {
        console.error("Error fetching profile image:", error)
      }
    }

    async function fetchResume() {
      try {
        setResumeLoading(true)
        const response = await fetch("/api/resume")
        if (response.ok) {
          const data = await response.json()
          setResumeUrl(data.resume_url && data.resume_url.trim() ? data.resume_url : null)
        }
      } catch (error) {
        console.error("Error fetching resume:", error)
      } finally {
        setResumeLoading(false)
      }
    }

    fetchProfileImage()
    fetchResume()
  }, [])

  const handleResumeClick = () => {
    if (resumeUrl) {
      window.open(resumeUrl, "_blank")
    } else {
      setShowResumeModal(true)
    }
  }

  return (
    <>
      <section ref={elementRef} className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div
            className={`space-y-8 transition-all duration-1000 ${
              isAnimated ? "opacity-100 translate-x-0" : "opacity-100 -translate-x-8"
            }`}
          >
            <div className="space-y-4">
              <p
                className={`text-lg text-muted-foreground font-medium transition-all duration-700 delay-200 ${
                  isAnimated ? "opacity-100 translate-y-0" : "opacity-100 translate-y-4"
                }`}
              >
                Hi! I'm Prasun
              </p>
              <div className="space-y-2">
                <h1
                  className={`text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight transition-all duration-700 delay-300 ${
                    isAnimated ? "opacity-100 translate-y-0" : "opacity-100 translate-y-6"
                  }`}
                >
                  <span className="text-foreground">BUSINESS</span>
                </h1>
                <h1
                  className={`text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight transition-all duration-700 delay-500 ${
                    isAnimated ? "opacity-100 translate-y-0" : "opacity-100 translate-y-6"
                  }`}
                >
                  <span className="text-primary">ANALYST</span>
                </h1>
              </div>
            </div>

            <div
              className={`space-y-4 transition-all duration-700 delay-700 ${
                isAnimated ? "opacity-100 translate-y-0" : "opacity-100 translate-y-4"
              }`}
            >
              <h2 className="text-2xl font-semibold text-muted-foreground">Goal</h2>
              <blockquote className="text-lg leading-relaxed">
                <span className="text-muted-foreground">"The goal is to turn </span>
                <span className="font-semibold text-foreground transition-colors duration-300 hover:text-primary">
                  Data
                </span>
                <span className="text-muted-foreground"> into </span>
                <span className="font-semibold text-foreground transition-colors duration-300 hover:text-primary">
                  Information
                </span>
                <span className="text-muted-foreground"> & </span>
                <span className="font-semibold text-foreground transition-colors duration-300 hover:text-primary">
                  Information
                </span>
                <span className="text-muted-foreground"> into </span>
                <span className="font-semibold text-foreground transition-colors duration-300 hover:text-primary">
                  Insight
                </span>
                <span className="text-muted-foreground">"</span>
              </blockquote>
            </div>

            <div
              className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-1000 ${
                isAnimated ? "opacity-100 translate-y-0" : "opacity-100 translate-y-4"
              }`}
            >
              <Button
                size="lg"
                className="text-base transition-all duration-300 hover:scale-105 hover:shadow-lg"
                onClick={handleResumeClick}
                disabled={resumeLoading}
                variant={resumeUrl ? "default" : "outline"}
              >
                <FileText className="mr-2 h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                Resume
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-base bg-transparent transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                <a href="#about" className="flex items-center">
                  Learn More
                  <ArrowDown className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-y-1" />
                </a>
              </Button>
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div
            className={`flex justify-center lg:justify-end transition-all duration-1000 delay-400 ${
              isAnimated ? "opacity-100 translate-x-0" : "opacity-100 translate-x-8"
            }`}
          >
            <div className="relative group">
              <div className="w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden bg-gradient-to-br from-primary/20 to-primary/5 border-4 border-primary/20 transition-all duration-500 group-hover:scale-105 group-hover:border-primary/40 group-hover:shadow-2xl">
                {profileImage && (
                  <img
                    src={profileImage || "/placeholder.svg"}
                    alt="Prasun Sharma - Business Analyst"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="eager"
                  />
                )}
              </div>
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary rounded-full animate-pulse transition-all duration-300 group-hover:scale-125"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-primary/60 rounded-full animate-pulse delay-1000 transition-all duration-300 group-hover:scale-125"></div>
            </div>
          </div>
        </div>
      </section>

      {!resumeUrl && <ResumePreviewModal isOpen={showResumeModal} onClose={() => setShowResumeModal(false)} />}
    </>
  )
}
