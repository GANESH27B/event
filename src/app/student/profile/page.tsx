"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { useEffect, useState, useRef } from "react"
import type { students as studentType } from "@/lib/data"

type Student = (typeof studentType)[0];

export default function StudentProfilePage() {
  const avatar = PlaceHolderImages.find(img => img.id === 'profile-avatar-2');
  const { toast } = useToast();
  const [student, setStudent] = useState<Student | null>(null);
  const [name, setName] = useState('');
  const [department, setDepartment] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const loggedInUserString = sessionStorage.getItem('loggedInUser');
    if (loggedInUserString) {
      const user = JSON.parse(loggedInUserString);
      const storedStudentsString = localStorage.getItem('students');
      if (storedStudentsString) {
        const storedStudents = JSON.parse(storedStudentsString);
        const currentStudent = storedStudents.find((s: Student) => s.id === user.id);
        if (currentStudent) {
          setStudent(currentStudent);
          setName(currentStudent.name || '');
          setDepartment(currentStudent.department || '');
        }
      }
    }
  }, []);

  const handleUpdateProfile = () => {
    if (!student) return;

    const updatedStudent = { ...student, name, department };
    
    const storedStudentsString = localStorage.getItem('students');
    if (storedStudentsString) {
      let storedStudents = JSON.parse(storedStudentsString);
      storedStudents = storedStudents.map((s: Student) => s.id === student.id ? updatedStudent : s);
      localStorage.setItem('students', JSON.stringify(storedStudents));
      setStudent(updatedStudent);
      
      // Update session storage as well
      const loggedInUserString = sessionStorage.getItem('loggedInUser');
      if (loggedInUserString) {
        const loggedInUser = JSON.parse(loggedInUserString);
        if (loggedInUser.id === student.id) {
          sessionStorage.setItem('loggedInUser', JSON.stringify(updatedStudent));
        }
      }

      // Dispatch custom event to notify other components like the sidebar
      window.dispatchEvent(new CustomEvent('profileUpdated'));

      toast({
        title: "Profile Updated",
        description: "Your profile information has been successfully updated.",
      });
    }
  };

  const handleChangePassword = () => {
    if (newPassword !== confirmPassword) {
      toast({
        variant: "destructive",
        title: "Passwords do not match",
        description: "Please ensure the new password and confirmation match.",
      });
      return;
    }
    if (newPassword.length < 6) {
        toast({
            variant: "destructive",
            title: "Password too short",
            description: "Your new password must be at least 6 characters long.",
        });
        return;
    }

    // In a real app, you would make an API call here.
    // For now, we'll just simulate success.
    
    toast({
      title: "Password Changed",
      description: "Your password has been updated successfully.",
    });
    
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };
  
  const handleChangePicture = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelected = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // In a real app, you'd upload this file and update the user's avatar URL.
      // For now, we'll just log it and show a toast.
      console.log("Selected file:", file.name);
      toast({
        title: "Picture Selected",
        description: `${file.name} is ready to be uploaded.`,
      });
    }
  };


  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-headline font-bold">Profile</h1>
        <p className="text-muted-foreground">View and update your personal details.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
          <CardDescription>Manage your name, email, department, and profile picture.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20">
              {avatar && <AvatarImage src={avatar.imageUrl} />}
              <AvatarFallback>{name.substring(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <input type="file" ref={fileInputRef} onChange={handleFileSelected} className="hidden" accept="image/*" />
            <Button variant="outline" onClick={handleChangePicture}>Change Picture</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={student?.email || ''} disabled />
            </div>
            <div className="space-y-2">
              <Label htmlFor="department">Department</Label>
              <Input id="department" value={department} onChange={(e) => setDepartment(e.target.value)} />
            </div>
          </div>
          <Button onClick={handleUpdateProfile}>Update Profile</Button>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Security</CardTitle>
          <CardDescription>Change your password.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="current-password">Current Password</Label>
            <Input id="current-password" type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
                <Label htmlFor="new-password">New Password</Label>
                <Input id="new-password" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
            </div>
            <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm New Password</Label>
                <Input id="confirm-password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
            </div>
          </div>
          <Button onClick={handleChangePassword}>Change Password</Button>
        </CardContent>
      </Card>
    </div>
  )
}
