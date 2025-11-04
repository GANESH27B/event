
import type { ReactNode } from "react"
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { StudentSidebar } from "@/components/app/student-sidebar"
import { Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import React from "react"

export default function StudentLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <StudentSidebar />
      <SidebarInset className="flex flex-col">
        <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
          <SidebarTrigger className="md/hidden" />
          <div className="flex-1" />
          <Button variant="ghost" size="icon">
            <Bell className="h-5 w-5" />
            <span className="sr-only">Notifications</span>
          </Button>
        </header>
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <React.Suspense fallback={<div>Loading...</div>}>
            {children}
          </React.Suspense>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
