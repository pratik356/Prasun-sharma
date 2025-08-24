"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Link, FileText, Trash2, CheckCircle, AlertCircle } from "lucide-react"
import { useFormStatus } from "react-dom"

function SubmitButton({ hasLink }: { hasLink: boolean }) {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" disabled={pending || !hasLink} className="w-full">
      {pending ? (
        <>
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
          Saving...
        </>
      ) : (
        <>
          <Link className="mr-2 h-4 w-4" />
          Save Resume Link
        </>
      )}
    </Button>
  )
}

export default function ResumeUploadForm() {
  const [currentResume, setCurrentResume] = useState<string | null>(null)
  const [resumeLink, setResumeLink] = useState<string>("")
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCurrentResume()
  }, [])

  const fetchCurrentResume = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/resume")
      if (response.ok) {
        const data = await response.json()
        setCurrentResume(data.resume_url)
        setResumeLink(data.resume_url || "")
      }
    } catch (error) {
      console.error("Error fetching current resume:", error)
      setError("Failed to load current resume")
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete the current resume link? This action cannot be undone.")) {
      try {
        const response = await fetch("/api/resume", {
          method: "DELETE",
        })

        if (response.ok) {
          setCurrentResume(null)
          setResumeLink("")
          setSuccess("Resume link deleted successfully")
        } else {
          setError("Failed to delete resume link")
        }
      } catch (error) {
        console.error("Error deleting resume:", error)
        setError("Failed to delete resume link")
      }
    }
  }

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Form submission started")

    if (!resumeLink.trim()) {
      console.log("[v0] Error: Empty resume link")
      setError("Please enter a resume link")
      return
    }

    try {
      new URL(resumeLink)
      console.log("[v0] URL validation passed:", resumeLink)
    } catch {
      console.log("[v0] Error: Invalid URL format")
      setError("Please enter a valid URL")
      return
    }

    try {
      setError(null)
      console.log("[v0] Making POST request to /api/resume")
      console.log("[v0] Request body:", { resume_url: resumeLink })

      const response = await fetch("/api/resume", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ resume_url: resumeLink }),
      })

      console.log("[v0] Response status:", response.status)
      console.log("[v0] Response ok:", response.ok)

      if (response.ok) {
        console.log("[v0] Success! Fetching updated resume")
        setSuccess("Resume link saved successfully!")
        await fetchCurrentResume()
      } else {
        const data = await response.json()
        console.log("[v0] Error response data:", data)
        setError(data.error || "Failed to save resume link")
      }
    } catch (error) {
      console.error("[v0] Network error:", error)
      setError("Failed to save resume link. Please try again.")
    }
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-muted rounded w-1/4"></div>
          <div className="h-10 bg-muted rounded"></div>
          <div className="h-10 bg-muted rounded w-1/3"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Status Messages */}
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert>
          <CheckCircle className="h-4 w-4" />
          <AlertDescription>{success}</AlertDescription>
        </Alert>
      )}

      {/* Current Resume */}
      {currentResume && (
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Current Resume Link</p>
                  <p className="text-sm text-muted-foreground truncate max-w-md">{currentResume}</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" onClick={() => window.open(currentResume, "_blank")}>
                  Open Link
                </Button>
                <Button variant="destructive" size="sm" onClick={handleDelete}>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Link Input Form */}
      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div>
              <Label htmlFor="resumeLink">Resume Link</Label>
              <Input
                id="resumeLink"
                type="url"
                placeholder="https://example.com/resume.pdf"
                value={resumeLink}
                onChange={(e) => setResumeLink(e.target.value)}
                className="mt-2"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Enter a direct link to your resume (PDF, Google Drive, etc.)
              </p>
            </div>

            <SubmitButton hasLink={!!resumeLink.trim()} />
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
