"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ExternalLink, Trash2 } from "lucide-react"
import { toast } from "sonner"

export function ResumeDisplay() {
  const [resumeUrl, setResumeUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchResumeUrl()
  }, [])

  const fetchResumeUrl = async () => {
    try {
      const response = await fetch("/api/resume")
      if (response.ok) {
        const data = await response.json()
        setResumeUrl(data.resume_url)
      }
    } catch (error) {
      console.error("Error fetching resume:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    try {
      const response = await fetch("/api/resume", {
        method: "DELETE",
      })

      if (response.ok) {
        setResumeUrl(null)
        toast.success("Resume link removed successfully")
      } else {
        toast.error("Failed to remove resume link")
      }
    } catch (error) {
      toast.error("Error removing resume link")
    }
  }

  if (loading) {
    return <div className="text-sm text-muted-foreground">Loading current resume...</div>
  }

  if (!resumeUrl) {
    return <div className="text-sm text-muted-foreground">No resume link currently set</div>
  }

  return (
    <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
      <div className="flex items-center gap-3">
        <ExternalLink className="h-4 w-4 text-primary" />
        <div>
          <p className="font-medium">Current Resume</p>
          <p className="text-sm text-muted-foreground truncate max-w-md">{resumeUrl}</p>
        </div>
      </div>
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={() => window.open(resumeUrl, "_blank")}>
          <ExternalLink className="h-4 w-4 mr-1" />
          View
        </Button>
        <Button variant="destructive" size="sm" onClick={handleDelete}>
          <Trash2 className="h-4 w-4 mr-1" />
          Remove
        </Button>
      </div>
    </div>
  )
}
