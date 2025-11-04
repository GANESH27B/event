

"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { format } from "date-fns"
import { Calendar as CalendarIcon, Upload, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"

const eventFormSchema = z.object({
  eventTitle: z.string().min(5, "Title must be at least 5 characters."),
  eventDescription: z.string().min(20, "Description must be at least 20 characters."),
  eventDate: z.date({ required_error: "Event date is required." }),
  eventTime: z.string().nonempty("Event time is required."),
  location: z.string().nonempty("Location is required."),
  capacity: z.coerce.number().min(1, "Capacity must be at least 1."),
  eventCategory: z.string({ required_error: "Please select a category." }),
  eventOrganizers: z.string().nonempty("Organizer is required."),
  eventBrochure: z.any().optional(),
  inChargeName: z.string().nonempty("In-charge name is required."),
  contactNumber: z.string().nonempty("Contact number is required."),
  inChargeEmail: z.string().email(),
  eventCoordinator: z.string().nonempty("Event coordinator is required."),
  facultyCoordinator: z.string().nonempty("Faculty coordinator is required."),
  studentCoordinator: z.string().nonempty("Student coordinator is required."),
})

type EventFormValues = z.infer<typeof eventFormSchema>

export default function NewEventPage() {
    const { toast } = useToast()
    const router = useRouter()
  const form = useForm<EventFormValues>({
    resolver: zodResolver(eventFormSchema),
    defaultValues: {
        eventTitle: "",
        eventDescription: "",
        eventDate: undefined,
        eventTime: "",
        location: "",
        capacity: 100,
        eventCategory: "",
        eventOrganizers: "",
        eventBrochure: undefined,
        inChargeName: "",
        contactNumber: "",
        inChargeEmail: "",
        eventCoordinator: "",
        facultyCoordinator: "",
        studentCoordinator: "",
    }
  })

  function onSubmit(data: EventFormValues) {
    const loggedInUserString = sessionStorage.getItem('loggedInUser');
    if (!loggedInUserString) {
        toast({
            variant: "destructive",
            title: "Authentication Error",
            description: "You must be logged in to create an event.",
        });
        return;
    }
    const user = JSON.parse(loggedInUserString);

    const newEvent = {
        id: new Date().toISOString(),
        title: data.eventTitle,
        description: data.eventDescription,
        date: data.eventDate.toISOString(),
        time: data.eventTime,
        location: data.location,
        capacity: data.capacity,
        category: data.eventCategory,
        organizers: data.eventOrganizers,
        inChargeName: data.inChargeName,
        inChargeEmail: data.inChargeEmail,
        inChargeContact: data.contactNumber,
        eventManager: user.name, // Set the creator's name
        registrations: 0,
        status: 'Published',
        brochure: data.eventBrochure?.[0]?.name || null,
        eventCoordinator: data.eventCoordinator,
        facultyCoordinator: data.facultyCoordinator,
        studentCoordinator: data.studentCoordinator,
        image: {
            id: `event-${Math.random()}`,
            description: 'A placeholder for the event image',
            imageUrl: 'https://picsum.photos/seed/picsum/600/400',
            imageHint: 'event image'
        }
    };
    
    const existingEvents = JSON.parse(localStorage.getItem('events') || '[]');
    localStorage.setItem('events', JSON.stringify([...existingEvents, newEvent]));

    toast({
      title: "Event Created Successfully!",
      description: `${data.eventTitle} has been added to the system.`,
    })

    if (user.role === 'Administrator') {
        router.push('/admin/events');
    } else if (user.role === 'Event Manager') {
        router.push('/event-manager/events');
    } else {
        router.push('/');
    }
  }

  const brochureRef = form.register("eventBrochure");

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="flex items-center justify-between">
            <h1 className="text-3xl font-headline font-bold">Create New Event</h1>
            <div className="flex gap-2">
                <Button variant="outline" type="button" onClick={() => router.back()}>Cancel</Button>
                <Button type="submit">Publish Event</Button>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Event Details</CardTitle>
                        <CardDescription>Provide the main details for your event.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <FormField control={form.control} name="eventTitle" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Event Title</FormLabel>
                                <FormControl><Input placeholder="e.g., Annual Tech Summit" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="eventDescription" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Event Description</FormLabel>
                                <FormControl><Textarea placeholder="Describe your event in detail..." {...field} rows={5} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FormField control={form.control} name="eventDate" render={({ field }) => (
                                <FormItem className="flex flex-col">
                                    <FormLabel>Event Date</FormLabel>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <FormControl>
                                                <Button variant={"outline"} className={cn("pl-3 text-left font-normal", !field.value && "text-muted-foreground")}>
                                                    {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                                </Button>
                                            </FormControl>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0" align="start">
                                            <Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={(date) => date < new Date()} initialFocus />
                                        </PopoverContent>
                                    </Popover>
                                    <FormMessage />
                                </FormItem>
                            )} />
                             <FormField control={form.control} name="eventTime" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Event Time</FormLabel>
                                    <FormControl><Input type="time" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FormField control={form.control} name="location" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Location</FormLabel>
                                    <FormControl><Input placeholder="e.g., Main Auditorium" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="capacity" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Capacity</FormLabel>
                                    <FormControl><Input type="number" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                        </div>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Event In-Charge Details</CardTitle>
                        <CardDescription>Contact person for this event.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <FormField control={form.control} name="inChargeName" render={({ field }) => (
                            <FormItem>
                                <FormLabel>In-Charge Name</FormLabel>
                                <FormControl><Input placeholder="John Doe" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FormField control={form.control} name="contactNumber" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Contact Number</FormLabel>
                                    <FormControl><Input placeholder="123-456-7890" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="inChargeEmail" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>In-Charge Email</FormLabel>
                                    <FormControl><Input type="email" placeholder="john.doe@example.com" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Coordinators</CardTitle>
                        <CardDescription>Assign coordinators for the event.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         <FormField control={form.control} name="eventCoordinator" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Event Coordinator</FormLabel>
                                <FormControl><Input placeholder="Name" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                         <FormField control={form.control} name="facultyCoordinator" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Faculty Coordinator</FormLabel>
                                <FormControl><Input placeholder="Name" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                         <FormField control={form.control} name="studentCoordinator" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Student Coordinator</FormLabel>
                                <FormControl><Input placeholder="Name" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                    </CardContent>
                </Card>
            </div>
            <div className="space-y-8">
                <Card>
                     <CardHeader>
                        <CardTitle>Organization</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <FormField control={form.control} name="eventCategory" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Event Category</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Select a category" /></SelectTrigger></FormControl>
                                    <SelectContent>
                                        <SelectItem value="Workshop">Workshop</SelectItem>
                                        <SelectItem value="Seminar">Seminar</SelectItem>
                                        <SelectItem value="Technical">Technical</SelectItem>
                                        <SelectItem value="Cultural">Cultural</SelectItem>
                                        <SelectItem value="Sports">Sports</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="eventOrganizers" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Event Organizers</FormLabel>
                                <FormControl><Input placeholder="e.g., Tech Club" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField
                            control={form.control}
                            name="eventBrochure"
                            render={({ field }) => {
                                const file = field.value?.[0];
                                return (
                                    <FormItem>
                                        <FormLabel>Event Brochure</FormLabel>
                                        <FormControl>
                                            <div>
                                                <Input
                                                    type="file"
                                                    className="sr-only"
                                                    {...brochureRef}
                                                    accept="application/pdf,image/png,image/jpeg"
                                                    id="brochure-upload"
                                                />
                                                <label
                                                    htmlFor="brochure-upload"
                                                    className={cn(
                                                        "w-full cursor-pointer",
                                                        !file && "block"
                                                    )}
                                                >
                                                    {!file && (
                                                        <div className="flex items-center justify-center w-full border-2 border-dashed rounded-lg p-6 text-muted-foreground hover:bg-muted/50">
                                                            <div className="text-center">
                                                                <Upload className="mx-auto h-8 w-8" />
                                                                <p className="mt-2">Click to upload PDF/Image</p>
                                                            </div>
                                                        </div>
                                                    )}
                                                </label>
                                            </div>
                                        </FormControl>
                                        {file && (
                                            <div className="flex items-center justify-between p-2 border rounded-md bg-muted/50">
                                                <span className="text-sm font-medium text-foreground truncate">
                                                    {file.name}
                                                </span>
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-6 w-6"
                                                    onClick={() => form.setValue("eventBrochure", undefined)}
                                                >
                                                    <X className="h-4 w-4" />
                                                    <span className="sr-only">Remove file</span>
                                                </Button>
                                            </div>
                                        )}
                                        <FormDescription>Upload a brochure for your event (PDF, PNG, JPG).</FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )
                            }}
                        />
                    </CardContent>
                </Card>
            </div>
        </div>
      </form>
    </Form>
  )
}
