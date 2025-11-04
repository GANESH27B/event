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
import { useEffect, useState } from "react"
import { students as initialStudents } from "@/lib/data"
import { PlaceHolderImages } from "@/lib/placeholder-images"

type Student = (typeof initialStudents)[0];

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

  const updateStudentData = () => {
    // Hardcoded student ID for now, as used elsewhere
    const studentId = "student-alex-johnson";
    const storedStudentsString = localStorage.getItem('students');
    if (storedStudentsString) {
      const storedStudents = JSON.parse(storedStudentsString);
      const currentStudent = storedStudents.find((s: Student) => s.id === studentId);
      if (currentStudent) {
        setStudent(currentStudent);
      }
    }
  };
  
  useEffect(() => {
    updateStudentData();

    // Listen for storage changes from other tabs
    window.addEventListener('storage', updateStudentData);
    
    // Listen for custom event from the same tab
    window.addEventListener('profileUpdated', updateStudentData);

    return () => {
      window.removeEventListener('storage', updateStudentData);
      window.removeEventListener('profileUpdated', updateStudentData);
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
        <Avatar className="mx-auto h-20 w-20 mb-2">
            <AvatarImage src={avatarImage?.imageUrl} alt={student?.name || 'Student'} />
            <AvatarFallback>{student ? getInitials(student.name) : 'ST'}</AvatarFallback>
        </Avatar>
        <p className="font-semibold">{student?.name || 'Student Name'}</p>
        <p className="text-sm text-muted-foreground">{student?.email || 'student.email@example.com'}</p>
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
