"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, Linkedin, Github, Send } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

type ContactInfo = {
  field_name: string
  display_label: string
  field_value: string
  icon: string
}

const contactIcons: Record<string, any> = {
  email: Mail,
  phone: Phone,
  location: MapPin,
  linkedin: Linkedin,
  github: Github,
}

export default function ContactSection() {
  const [contactInfo, setContactInfo] = useState<ContactInfo[]>([])
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null
    message: string
  }>({ type: null, message: "" })

  const { elementRef, isVisible, isAnimated } = useScrollAnimation({ threshold: 0.2 })

  useEffect(() => {
    async function fetchContactInfo() {
      try {
        const response = await fetch("/api/contact")
        if (!response.ok) {
          throw new Error("Failed to fetch contact info")
        }
        const data = await response.json()
        setContactInfo(data)
      } catch (error) {
        console.error("Error fetching contact info:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchContactInfo()
  }, [])

  const defaultContactInfo = [
    {
      field_name: "email",
      display_label: "Email",
      field_value: "prasun.sharma@email.com",
      icon: "email",
    },
    {
      field_name: "phone",
      display_label: "Phone",
      field_value: "+1 (555) 123-4567",
      icon: "phone",
    },
    {
      field_name: "location",
      display_label: "Location",
      field_value: "New York, NY",
      icon: "location",
    },
    {
      field_name: "linkedin",
      display_label: "LinkedIn",
      field_value: "linkedin.com/in/prasun-sharma",
      icon: "linkedin",
    },
  ]

  const displayContactInfo = contactInfo.length > 0 ? contactInfo : defaultContactInfo

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus({ type: null, message: "" })

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Failed to send message")
      }

      setSubmitStatus({
        type: "success",
        message: "Thank you for your message! I'll get back to you soon.",
      })
      setFormData({ name: "", email: "", subject: "", message: "" })
    } catch (error) {
      setSubmitStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Failed to send message. Please try again.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const emailInfo = displayContactInfo.find((info) => info.field_name === "email")
  const linkedinInfo = displayContactInfo.find((info) => info.field_name === "linkedin")

  return (
    <section ref={elementRef} id="contact" className="py-20 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isAnimated ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Get In Touch</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to turn your data into actionable insights? Let's discuss your next project.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div
            className={`space-y-8 transition-all duration-1000 delay-300 ${
              isAnimated ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <div>
              <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
              <div className="space-y-4">
                {displayContactInfo.map((info, index) => {
                  const IconComponent = contactIcons[info.icon] || Mail

                  return (
                    <div
                      key={info.field_name || index}
                      className="flex items-center gap-4 hover:bg-background/50 p-3 rounded-lg transition-all duration-300 hover:scale-[1.02]"
                    >
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <IconComponent className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{info.display_label}</p>
                        <p className="text-muted-foreground">{info.field_value}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <Card className="hover:shadow-xl hover:scale-[1.02] transition-all duration-300 border-2 hover:border-primary/20">
              <CardHeader>
                <CardTitle>Let's Connect</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  I'm always interested in discussing new opportunities, collaborations, or just chatting about data
                  analytics and business intelligence.
                </p>
                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    size="sm"
                    asChild
                    className="hover:scale-105 transition-transform duration-200 bg-transparent"
                  >
                    <a href={`mailto:${emailInfo?.field_value || "prasun.sharma@email.com"}`}>
                      <Mail className="h-4 w-4 mr-2" />
                      Email Me
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    asChild
                    className="hover:scale-105 transition-transform duration-200 bg-transparent"
                  >
                    <a
                      href={
                        linkedinInfo?.field_value?.startsWith("http")
                          ? linkedinInfo.field_value
                          : `https://${linkedinInfo?.field_value || "linkedin.com/in/prasun-sharma"}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Linkedin className="h-4 w-4 mr-2" />
                      LinkedIn
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card
            className={`hover:shadow-xl hover:scale-[1.01] transition-all duration-1000 delay-500 border-2 hover:border-primary/20 ${
              isAnimated ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <CardHeader>
              <CardTitle>Send a Message</CardTitle>
            </CardHeader>
            <CardContent>
              {submitStatus.type && (
                <div
                  className={`mb-4 p-4 rounded-lg ${
                    submitStatus.type === "success"
                      ? "bg-green-50 text-green-800 border border-green-200"
                      : "bg-red-50 text-red-800 border border-red-200"
                  }`}
                >
                  {submitStatus.message}
                </div>
              )}
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="hover:border-primary/50 focus:border-primary transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="hover:border-primary/50 focus:border-primary transition-colors duration-200"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2">
                    Subject
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    placeholder="What's this about?"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="hover:border-primary/50 focus:border-primary transition-colors duration-200"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell me about your project or question..."
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    className="hover:border-primary/50 focus:border-primary transition-colors duration-200"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full hover:scale-[1.02] transition-transform duration-200"
                  disabled={isSubmitting}
                >
                  <Send className="h-4 w-4 mr-2" />
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
