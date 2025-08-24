"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar, Building } from "lucide-react"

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

interface ExperienceDetailModalProps {
  experience: Experience | null
  isOpen: boolean
  onClose: () => void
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

export default function ExperienceDetailModal({ experience, isOpen, onClose }: ExperienceDetailModalProps) {
  if (!experience) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">{experience.position}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 text-primary font-medium">
              <Building className="h-5 w-5" />
              <span className="text-lg">{experience.company_name}</span>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 text-muted-foreground">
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
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  {experience.location}
                </div>
              )}

              {experience.is_current && <Badge variant="default">Current Position</Badge>}
            </div>
          </div>

          {experience.description && (
            <div>
              <h3 className="text-lg font-semibold mb-3">Description</h3>
              <div className="prose prose-sm max-w-none">
                <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">{experience.description}</p>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
