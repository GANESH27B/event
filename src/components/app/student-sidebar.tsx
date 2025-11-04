"use client"

import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarMenuSkeleton,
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
import { useEffect, useState } from "react"
import type { students as studentType } from "@/lib/data"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Skeleton } from "../ui/skeleton"

type Student = (typeof studentType)[0];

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
  const avatarImage = PlaceHolderImages.find(img => img.id === 'profile-avatar-2');
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);

  const updateStudentData = () => {
    const loggedInUserString = sessionStorage.getItem('loggedInUser');
    if (loggedInUserString) {
      const loggedInUser = JSON.parse(loggedInUserString);
      const storedStudentsString = localStorage.getItem('students');
      if (storedStudentsString) {
        const storedStudents = JSON.parse(storedStudentsString);
        const currentStudent = storedStudents.find((s: Student) => s.id === loggedInUser.id);
        if (currentStudent) {
          setStudent(currentStudent);
        }
      }
    }
    setLoading(false);
  };
  
  useEffect(() => {
    updateStudentData();

    const handleStorageChange = () => {
        updateStudentData();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('profileUpdated', handleStorageChange);
    window.addEventListener('userLoggedIn', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('profileUpdated', handleStorageChange);
      window.removeEventListener('userLoggedIn', handleStorageChange);
    };
  }, []);
  
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  }

  return (
    <Sidebar>
      <SidebarHeader className="font-headline text-lg justify-center">
        EventFlow
      </SidebarHeader>
      
      <div className="p-4 text-center">
        {loading ? (
          <div className="space-y-2 flex flex-col items-center">
            <Skeleton className="h-20 w-20 rounded-full" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-40" />
          </div>
        ) : (
          <>
            <Avatar className="mx-auto h-20 w-20 mb-2">
                <AvatarImage src={avatarImage?.imageUrl} alt={student?.name || 'Student'} />
                <AvatarFallback>{student ? getInitials(student.name) : 'ST'}</AvatarFallback>
            </Avatar>
            <p className="font-semibold">{student?.name || 'Student Name'}</p>
            <p className="text-sm text-muted-foreground">{student?.email || 'student.email@example.com'}</p>
          </>
        )}
      </div>

      <SidebarMenu className="flex-grow">
        {loading ? (
          <>
            <SidebarMenuSkeleton showIcon />
            <SidebarMenuSkeleton showIcon />
            <SidebarMenuSkeleton showIcon />
            <SidebarMenuSkeleton showIcon />
          </>
        ) : (
          menuItems.map((item) => (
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
          ))
        )}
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
