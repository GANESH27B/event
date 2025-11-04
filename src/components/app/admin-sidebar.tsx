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
  Users,
  GraduationCap,
  LifeBuoy,
  PlusCircle,
  LogOut,
  Settings
} from "lucide-react"
import { usePathname } from "next/navigation"
import Link from "next/link"

const menuItems = [
  { href: "/admin/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/events", label: "Events", icon: Ticket },
  { href: "/admin/calendar", label: "Calendar", icon: Calendar },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/students", label: "Students", icon: GraduationCap },
  { href: "/admin/support", label: "Support", icon: LifeBuoy },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar>
      <SidebarHeader className="font-headline text-lg justify-center">
        EventFlow
      </SidebarHeader>
      <SidebarMenu className="flex-grow">
        <SidebarMenuItem>
          <Button asChild className="w-full justify-start">
             <Link href="/admin/events/new">
                <PlusCircle className="mr-2 h-4 w-4" />
                New Event
             </Link>
          </Button>
        </SidebarMenuItem>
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
              <Link href="#">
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

// Dummy Button component for sidebar, replace with your actual Button
const Button = ({ children, asChild, ...props }: any) => {
    if (asChild) return <div {...props}>{children}</div>
    return <button {...props}>{children}</button>
}
