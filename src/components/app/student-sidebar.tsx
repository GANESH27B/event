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
  User,
  Activity,
  LifeBuoy,
  LogOut,
  Settings,
} from "lucide-react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import { PlaceHolderImages } from "@/lib/placeholder-images"

const menuItems = [
  { href: "/student/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/student/events", label: "Browse Events", icon: Ticket },
  { href: "/student/calendar", label: "Calendar", icon: Calendar },
  { href: "/student/my-events", label: "My Events", icon: Calendar },
  { href: "/student/my-activity", label: "My Activity", icon: Activity },
  { href: "/student/profile", label: "Profile", icon: User },
  { href: "/student/support", label: "Support", icon: LifeBuoy },
]

export function StudentSidebar() {
  const pathname = usePathname()
  const avatar = PlaceHolderImages.find(img => img.id === 'profile-avatar-2');

  return (
    <Sidebar>
      <SidebarHeader className="font-headline text-lg justify-center">
        EventFlow
      </SidebarHeader>
      
      <div className="p-4 text-center">
        <Avatar className="mx-auto h-20 w-20 mb-2">
            {avatar && <AvatarImage src={avatar.imageUrl} alt="Student" />}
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
