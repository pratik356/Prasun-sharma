"use client"
import AdminLayout from "@/components/admin-layout"
import { SimpleResumeForm } from "@/components/simple-resume-form"
import { ResumeDisplay } from "@/components/resume-display"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function ResumeAdminPage() {
  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Resume Management</h1>
            <p className="text-muted-foreground mt-2">Manage your resume link for portfolio access.</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Resume Link</CardTitle>
            <CardDescription>
              Enter your resume link (Google Drive, Dropbox, etc.). This will be accessible from your portfolio.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ResumeDisplay />
            <SimpleResumeForm />
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
