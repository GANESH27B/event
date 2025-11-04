
"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/hooks/use-toast"
import { Separator } from "@/components/ui/separator"
import { users as defaultUsers, students as defaultStudents } from '@/lib/data';

const loginSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z.string().min(1, { message: "Password is required." }),
})

const signupSchema = z.object({
    role: z.enum(["student", "admin", "event-manager"]),
    email: z.string().email(),
    password: z.string().min(6, { message: "Password must be at least 6 characters." }),
    name: z.string().min(2, "Name is required."),
    registrationNumber: z.string().optional(),
}).refine(data => {
    if (data.role === 'student' && !data.registrationNumber) {
        return false;
    }
    return true;
}, {
    message: "Registration number is required for students.",
    path: ["registrationNumber"],
});


const forgotPasswordSchema = z.object({
    email: z.string().email({ message: "Please enter a valid email to reset your password." }),
});

export function UnifiedLoginForm() {
  const router = useRouter()
  const { toast } = useToast()
  const [authView, setAuthView] = useState<"login" | "signup" | "forgot_password">("login")

  const loginForm = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  })

  const signupForm = useForm<z.infer<typeof signupSchema>>({
    resolver: zodResolver(signupSchema),
    defaultValues: { role: "student", email: "", password: "", name: "", registrationNumber: "" },
  })

  const forgotPasswordForm = useForm<z.infer<typeof forgotPasswordSchema>>({
      resolver: zodResolver(forgotPasswordSchema),
      defaultValues: { email: "" },
  });


  function onLogin(values: z.infer<typeof loginSchema>) {
    const storedUsersString = localStorage.getItem('users');
    const storedStudentsString = localStorage.getItem('students');
    
    // Initialize with default data if localStorage is empty
    const storedUsers = storedUsersString ? JSON.parse(storedUsersString) : defaultUsers;
    const storedStudents = storedStudentsString ? JSON.parse(storedStudentsString) : defaultStudents;

    if (!storedUsersString) {
        localStorage.setItem('users', JSON.stringify(defaultUsers));
    }
    if (!storedStudentsString) {
        localStorage.setItem('students', JSON.stringify(defaultStudents));
    }

    const allUsers = [...storedUsers, ...storedStudents];
    const account = allUsers.find((u: any) => u.email === values.email);

    if (account) {
        sessionStorage.setItem('loggedInUser', JSON.stringify(account));
        window.dispatchEvent(new CustomEvent('userLoggedIn'));

        toast({ title: "Login Successful!", description: `Welcome back, ${account.name}!` });

        switch (account.role) {
            case 'Administrator':
                router.push('/admin/dashboard');
                break;
            case 'Event Manager':
                router.push('/event-manager/dashboard');
                break;
            case 'student':
                router.push('/student/dashboard');
                break;
            default:
                router.push('/');
        }
    } else {
        toast({ variant: "destructive", title: "Login Failed", description: "No account found with that email. Please sign up." });
    }
  }

  function onSignup(values: z.infer<typeof signupSchema>) {
    let newAccount: any;
    const commonData = {
        id: new Date().toISOString(),
        name: values.name,
        email: values.email,
        role: values.role === 'admin' ? 'Administrator' : values.role === 'event-manager' ? 'Event Manager' : 'student',
    };

    if (values.role === 'student') {
        const newStudent = {
            ...commonData,
            registrationNumber: values.registrationNumber || values.email.split('@')[0],
            department: 'Not Assigned',
            registeredEvents: 0,
            attendedEvents: 0,
        };
        const existingStudents = JSON.parse(localStorage.getItem('students') || '[]');
        localStorage.setItem('students', JSON.stringify([...existingStudents, newStudent]));
        newAccount = newStudent;
    } else {
         const newUser = {
            ...commonData,
            lastLogin: new Date().toISOString().split('T')[0],
        };
        const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
        localStorage.setItem('users', JSON.stringify([...existingUsers, newUser]));
        newAccount = newUser;
    }

    sessionStorage.setItem('loggedInUser', JSON.stringify(newAccount));
    window.dispatchEvent(new CustomEvent('userLoggedIn'));

    toast({ title: "Account Created!", description: `Welcome, ${newAccount.name}! You are now logged in.` })
    
    switch (newAccount.role) {
        case 'Administrator':
            router.push('/admin/dashboard');
            break;
        case 'Event Manager':
            router.push('/event-manager/dashboard');
            break;
        case 'student':
            router.push('/student/dashboard');
            break;
        default:
            router.push('/');
    }
  }

  function onForgotPassword(values: z.infer<typeof forgotPasswordSchema>) {
    console.log("Forgot password attempt:", values);
    toast({
      title: "Password Reset Email Sent",
      description: "If an account exists with that email, a password reset link has been sent.",
    });
    setAuthView("login");
  }
  
  const handleGoogleSignIn = () => {
    toast({ title: "Signing in with Google...", description: "Please wait."});
    console.log("Google Sign-In clicked");
  }


  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-headline">
          {authView === 'login' && 'Welcome Back!'}
          {authView === 'signup' && 'Create an Account'}
          {authView === 'forgot_password' && 'Reset Your Password'}
        </CardTitle>
        <CardDescription>
          {authView === 'login' && 'Sign in to access your portal.'}
          {authView === 'signup' && 'Join EventFlow to manage and attend events.'}
          {authView === 'forgot_password' && "Enter your email and we'll send you a reset link."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {authView === 'login' && (
          <Form {...loginForm}>
            <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-4">
              <FormField control={loginForm.control} name="email" render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl><Input placeholder="name@example.com" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={loginForm.control} name="password" render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl><Input type="password" placeholder="••••••••" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <Button type="submit" className="w-full font-bold">Login</Button>
               <div className="text-right">
                    <Button variant="link" size="sm" className="px-0" onClick={() => setAuthView("forgot_password")}>
                        Forgot password?
                    </Button>
                </div>
            </form>
          </Form>
        )}

        {authView === 'signup' && (
          <Form {...signupForm}>
            <form onSubmit={signupForm.handleSubmit(onSignup)} className="space-y-4">
                <FormField
                    control={signupForm.control}
                    name="role"
                    render={({ field }) => (
                        <FormItem className="space-y-3">
                            <FormLabel>I am signing up as a...</FormLabel>
                             <Tabs defaultValue="student" className="w-full" onValueChange={(value) => field.onChange(value as "student" | "admin" | "event-manager")}>
                                <TabsList className="grid w-full grid-cols-3">
                                    <TabsTrigger value="student">Student</TabsTrigger>
                                    <TabsTrigger value="admin">Admin</TabsTrigger>
                                    <TabsTrigger value="event-manager">Manager</TabsTrigger>
                                </TabsList>
                            </Tabs>
                            <FormMessage />
                        </FormItem>
                    )}
                />
              <FormField control={signupForm.control} name="name" render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl><Input placeholder="John Doe" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
               {signupForm.watch('role') === 'student' && (
                 <FormField control={signupForm.control} name="registrationNumber" render={({ field }) => (
                    <FormItem>
                    <FormLabel>Registration Number</FormLabel>
                    <FormControl><Input placeholder="e.g., 2100030123" {...field} value={field.value ?? ''} /></FormControl>
                    <FormMessage />
                    </FormItem>
                )} />
               )}
              <FormField control={signupForm.control} name="email" render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl><Input placeholder="name@example.com" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={signupForm.control} name="password" render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl><Input type="password" placeholder="Must be 6+ characters" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <Button type="submit" className="w-full font-bold">Create Account</Button>
            </form>
          </Form>
        )}

        {authView === 'forgot_password' && (
            <Form {...forgotPasswordForm}>
                <form onSubmit={forgotPasswordForm.handleSubmit(onForgotPassword)} className="space-y-4">
                    <FormField control={forgotPasswordForm.control} name="email" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl><Input placeholder="name@example.com" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                    <Button type="submit" className="w-full font-bold">Send Reset Link</Button>
                </form>
            </Form>
        )}

        <Separator className="my-6" />

        <div className="space-y-4">
            <Button variant="outline" className="w-full" onClick={handleGoogleSignIn}>
                <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 381.5 512 244 512 109.8 512 0 402.2 0 261.8 0 120.5 109.8 8 244 8c66.8 0 126 21.5 173.5 58.2L345 150.3C320.1 127.1 286.6 113.8 244 113.8c-73.2 0-132.3 59.8-132.3 133.3 0 73.5 59.1 133.3 132.3 133.3 76.9 0 119.3-51.8 123.4-78.9H244v-64.8h243.2c1.3 12.6 3.2 25.5 3.2 39.8z"></path></svg>
                Sign {authView === 'login' ? 'in' : 'up'} with Google
            </Button>

            <p className="px-8 text-center text-sm text-muted-foreground">
                {authView === 'login' ? (
                    <>
                        Don't have an account?{" "}
                        <Button variant="link" size="sm" className="px-0" onClick={() => setAuthView("signup")}>
                            Sign up
                        </Button>
                    </>
                ) : (
                    <>
                        Already have an account?{" "}
                         <Button variant="link" size="sm" className="px-0" onClick={() => setAuthView("login")}>
                            Login
                        </Button>
                    </>
                )}
            </p>
        </div>

      </CardContent>
    </Card>
  )
}

    