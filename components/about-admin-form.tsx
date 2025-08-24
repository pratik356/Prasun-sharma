"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { toast } from "sonner"
import { X } from "lucide-react"

interface AboutData {
  title: string
  subtitle: string
  description1: string
  description2: string
  image_url: string
}

export function AboutAdminForm() {
  const [aboutData, setAboutData] = useState<AboutData>({
    title: "About Me",
    subtitle:
      "Passionate Business Analytics student with a drive to transform complex data into actionable business insights",
    description1:
      "I'm a dedicated Business Analytics student with a passion for uncovering meaningful patterns in data. My journey combines analytical thinking with business acumen to solve real-world challenges.",
    description2:
      "Through my studies and projects, I've developed expertise in statistical analysis, data visualization, and business intelligence tools. I believe that every dataset tells a story, and I'm here to help organizations discover and act on those stories.",
    image_url: "/business-analytics-workspace.png",
  })

  const [loading, setLoading] = useState(false)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string>("")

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
            const parsedData = JSON.parse(data.content)
            setAboutData({ ...aboutData, ...parsedData })
            setImagePreview(parsedData.image_url || aboutData.image_url)
          } catch {
            // Handle legacy plain text format
            setAboutData({
              ...aboutData,
              description1: data.content.split("\n\n")[0] || data.content,
              description2: data.content.split("\n\n")[1] || "",
            })
            setImagePreview(aboutData.image_url)
          }
        }
      }
    } catch (error) {
      console.error("Error fetching about data:", error)
    }
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImageFile(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      let finalImageUrl = aboutData.image_url

      // Upload image if a new one was selected
      if (imageFile) {
        const formData = new FormData()
        formData.append("file", imageFile)

        const uploadResponse = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        })

        if (uploadResponse.ok) {
          const uploadData = await uploadResponse.json()
          finalImageUrl = uploadData.url
        } else {
          throw new Error("Failed to upload image")
        }
      }

      const updatedData = { ...aboutData, image_url: finalImageUrl }

      const response = await fetch("/api/about", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedData),
      })

      if (response.ok) {
        toast.success("About section updated successfully")
        setAboutData(updatedData)
        setImageFile(null)
      } else {
        toast.error("Failed to update about section")
      }
    } catch (error) {
      toast.error("Error updating about section")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Header Section</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={aboutData.title}
              onChange={(e) => setAboutData({ ...aboutData, title: e.target.value })}
              placeholder="About Me"
            />
          </div>
          <div>
            <Label htmlFor="subtitle">Subtitle</Label>
            <Textarea
              id="subtitle"
              value={aboutData.subtitle}
              onChange={(e) => setAboutData({ ...aboutData, subtitle: e.target.value })}
              placeholder="Brief description..."
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Main Content</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="description1">First Paragraph</Label>
            <Textarea
              id="description1"
              value={aboutData.description1}
              onChange={(e) => setAboutData({ ...aboutData, description1: e.target.value })}
              rows={3}
            />
          </div>
          <div>
            <Label htmlFor="description2">Second Paragraph</Label>
            <Textarea
              id="description2"
              value={aboutData.description2}
              onChange={(e) => setAboutData({ ...aboutData, description2: e.target.value })}
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Image Section</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="image">Profile Image</Label>
            <div className="flex items-center gap-4">
              <Input id="image" type="file" accept="image/*" onChange={handleImageChange} className="flex-1" />
              {imagePreview && (
                <div className="relative">
                  <img
                    src={imagePreview || "/placeholder.svg"}
                    alt="Preview"
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    className="absolute -top-2 -right-2 h-6 w-6 p-0"
                    onClick={() => {
                      setImagePreview("")
                      setImageFile(null)
                    }}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <Button type="submit" disabled={loading} className="w-full">
        {loading ? "Updating..." : "Update About Section"}
      </Button>
    </form>
  )
}
