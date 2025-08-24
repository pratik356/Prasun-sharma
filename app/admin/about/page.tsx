"use client"
import AdminLayout from "@/components/admin-layout"
import { AboutAdminForm } from "@/components/about-admin-form"
import { EducationAdminForm } from "@/components/education-admin-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function AboutAdminPage() {
  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">About Me Management</h1>
            <p className="text-muted-foreground mt-2">
              Edit your about section content, image, and education information.
            </p>
          </div>
        </div>

        <Tabs defaultValue="about" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="about">About Content</TabsTrigger>
            <TabsTrigger value="education">Education</TabsTrigger>
          </TabsList>

          <TabsContent value="about" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>About Section Content</CardTitle>
                <CardDescription>Customize your about section text, image, and basic information.</CardDescription>
              </CardHeader>
              <CardContent>
                <AboutAdminForm />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="education" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Education Details</CardTitle>
                <CardDescription>Manage your educational background, achievements, and coursework.</CardDescription>
              </CardHeader>
              <CardContent>
                <EducationAdminForm />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}
