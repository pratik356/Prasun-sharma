"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, X } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface EducationData {
  education_institution?: string
  education_degree?: string
  education_duration?: string
  education_location?: string
  education_gpa?: string
  education_achievements?: string[]
  education_courses?: string[]
}

export function EducationAdminForm() {
  const [educationData, setEducationData] = useState<EducationData>({
    education_institution: "",
    education_degree: "",
    education_duration: "",
    education_location: "",
    education_gpa: "",
    education_achievements: [],
    education_courses: [],
  })
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    fetchEducationData()
  }, [])

  const fetchEducationData = async () => {
    try {
      const response = await fetch("/api/about")
      if (response.ok) {
        const data = await response.json()
        if (data.content) {
          try {
            const parsedData = JSON.parse(data.content)
            setEducationData({
              education_institution: parsedData.education_institution || "",
              education_degree: parsedData.education_degree || "",
              education_duration: parsedData.education_duration || "",
              education_location: parsedData.education_location || "",
              education_gpa: parsedData.education_gpa || "",
              education_achievements: parsedData.education_achievements || [],
              education_courses: parsedData.education_courses || [],
            })
          } catch {
            // Handle legacy format
          }
        }
      }
    } catch (error) {
      console.error("Error fetching education data:", error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // First fetch existing data
      const getResponse = await fetch("/api/about")
      let existingData = {}

      if (getResponse.ok) {
        const data = await getResponse.json()
        if (data.content) {
          try {
            existingData = JSON.parse(data.content)
          } catch {
            // Handle legacy format
          }
        }
      }

      // Merge with education data
      const updatedData = {
        ...existingData,
        ...educationData,
      }

      const response = await fetch("/api/about", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedData),
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Education details updated successfully!",
        })
      } else {
        throw new Error("Failed to update education details")
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update education details. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const addAchievement = () => {
    setEducationData({
      ...educationData,
      education_achievements: [...(educationData.education_achievements || []), ""],
    })
  }

  const removeAchievement = (index: number) => {
    const achievements = [...(educationData.education_achievements || [])]
    achievements.splice(index, 1)
    setEducationData({ ...educationData, education_achievements: achievements })
  }

  const updateAchievement = (index: number, value: string) => {
    const achievements = [...(educationData.education_achievements || [])]
    achievements[index] = value
    setEducationData({ ...educationData, education_achievements: achievements })
  }

  const addCourse = () => {
    setEducationData({
      ...educationData,
      education_courses: [...(educationData.education_courses || []), ""],
    })
  }

  const removeCourse = (index: number) => {
    const courses = [...(educationData.education_courses || [])]
    courses.splice(index, 1)
    setEducationData({ ...educationData, education_courses: courses })
  }

  const updateCourse = (index: number, value: string) => {
    const courses = [...(educationData.education_courses || [])]
    courses[index] = value
    setEducationData({ ...educationData, education_courses: courses })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="institution">Institution</Label>
          <Input
            id="institution"
            value={educationData.education_institution}
            onChange={(e) => setEducationData({ ...educationData, education_institution: e.target.value })}
            placeholder="University/College name"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="degree">Degree</Label>
          <Input
            id="degree"
            value={educationData.education_degree}
            onChange={(e) => setEducationData({ ...educationData, education_degree: e.target.value })}
            placeholder="Bachelor's in Business Analytics"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="duration">Duration</Label>
          <Input
            id="duration"
            value={educationData.education_duration}
            onChange={(e) => setEducationData({ ...educationData, education_duration: e.target.value })}
            placeholder="2021 - 2025"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            value={educationData.education_location}
            onChange={(e) => setEducationData({ ...educationData, education_location: e.target.value })}
            placeholder="City, Country"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="gpa">GPA</Label>
          <Input
            id="gpa"
            value={educationData.education_gpa}
            onChange={(e) => setEducationData({ ...educationData, education_gpa: e.target.value })}
            placeholder="3.8/4.0"
          />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Achievements
            <Button type="button" onClick={addAchievement} size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Achievement
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {educationData.education_achievements?.map((achievement, index) => (
            <div key={index} className="flex gap-2">
              <Input
                value={achievement}
                onChange={(e) => updateAchievement(index, e.target.value)}
                placeholder="Achievement description"
              />
              <Button type="button" variant="outline" size="sm" onClick={() => removeAchievement(index)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Relevant Courses
            <Button type="button" onClick={addCourse} size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Course
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {educationData.education_courses?.map((course, index) => (
            <div key={index} className="flex gap-2">
              <Input value={course} onChange={(e) => updateCourse(index, e.target.value)} placeholder="Course name" />
              <Button type="button" variant="outline" size="sm" onClick={() => removeCourse(index)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      <Button type="submit" disabled={isLoading} className="w-full">
        {isLoading ? "Updating..." : "Update Education Details"}
      </Button>
    </form>
  )
}
