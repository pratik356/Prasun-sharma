"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react"

interface EducationData {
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

interface EducationDetailModalProps {
  isOpen: boolean
  onClose: () => void
  educationData: EducationData
}

export function EducationDetailModal({ isOpen, onClose, educationData }: EducationDetailModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5" />
            {educationData.education_title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-2">
              {educationData.education_degree || educationData.education_description}
            </h3>
            {educationData.education_institution && (
              <p className="text-muted-foreground mb-2">{educationData.education_institution}</p>
            )}

            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              {educationData.education_duration && (
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {educationData.education_duration}
                </div>
              )}
              {educationData.education_location && (
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {educationData.education_location}
                </div>
              )}
              {educationData.education_gpa && (
                <div className="flex items-center gap-1">
                  <Award className="h-4 w-4" />
                  GPA: {educationData.education_gpa}
                </div>
              )}
            </div>
          </div>

          {educationData.education_courses && educationData.education_courses.length > 0 && (
            <div>
              <h4 className="font-semibold mb-3">Relevant Coursework</h4>
              <div className="flex flex-wrap gap-2">
                {educationData.education_courses.map((course, index) => (
                  <Badge key={index} variant="secondary">
                    {course}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {educationData.education_achievements && educationData.education_achievements.length > 0 && (
            <div>
              <h4 className="font-semibold mb-3">Achievements</h4>
              <ul className="space-y-2">
                {educationData.education_achievements.map((achievement, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Award className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
                    <span className="text-sm">{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
