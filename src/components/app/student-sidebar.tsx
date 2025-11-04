"use client"

import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar"
import {
  LayoutDashboard,
  Calendar,
  Ticket,
  LifeBuoy,
  LogOut,
  Settings,
  History,
  User,
} from "lucide-react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"

const menuItems = [
  { href: "/student/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/student/events", label: "Browse Events", icon: Ticket },
  { href: "/student/my-events", label: "My Events", icon: Calendar },
  { href: "/student/my-activity", label: "My Activity", icon: History },
  { href: "/student/profile", label: "My Profile", icon: User },
  { href: "/student/support", label: "Support", icon: LifeBuoy },
]

export function StudentSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar>
      <SidebarHeader className="font-headline text-lg justify-center">
        EventFlow
      </SidebarHeader>
      
      <div className="p-4 text-center">
        <Avatar className="mx-auto h-20 w-20 mb-2">
            <AvatarImage src="https://images.unsplash.com/photo-1529068755536-a5ade0dcb4e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxzdHVkZW50JTIwcG9ydHJhaXR8ZW58MHx8fHwxNzYyMjU0ODM1fDA&ixlib=rb-4.1.0&q=80&w=1080" alt="Student" />
            <AvatarFallback>ST</AvatarFallback>
        </Avatar>
        <p className="font-semibold">Alex Johnson</p>
        <p className="text-sm text-muted-foreground">alex.j@student.edu</p>
      </div>

      <SidebarMenu className="flex-grow">
        {menuItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith(item.href)}
            >
              <Link href={item.href}>
                <item.icon />
                {item.label}
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      <SidebarFooter>
         <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="/student/profile">
                <Settings />
                Settings
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
         <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="/">
                <LogOut />
                Logout
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
      </SidebarFooter>
    </Sidebar>
  )
}
