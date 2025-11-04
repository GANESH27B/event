
"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Calendar, Clock, MapPin, Users, Tag, User, Mail, Phone, ArrowLeft, Building, CheckCircle, UserCheck2, UserCog, UserSquare } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import type { events as eventType } from "@/lib/data"

type Event = (typeof eventType)[number] & {
    eventCoordinator?: string;
    facultyCoordinator?: string;
    studentCoordinator?: string;
};

interface EventViewProps {
  eventId: string;
}

export function EventView({ eventId }: EventViewProps) {
  const [event, setEvent] = useState<Event | null>(null);
  const router = useRouter();

  useEffect(() => {
    const storedEvents = localStorage.getItem('events');
    if (storedEvents) {
      const eventsList = JSON.parse(storedEvents);
      const foundEvent = eventsList.find((e: Event) => e.id === eventId);
      setEvent(foundEvent || null);
    }
  }, [eventId]);

  if (!event) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-muted-foreground">Event not found or loading...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={() => router.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Events
        </Button>
        <Badge variant={event.status === 'Published' ? 'default' : 'secondary'}>{event.status}</Badge>
      </div>

      <div className="relative h-96 w-full rounded-lg overflow-hidden">
        <Image
          src={event.image.imageUrl}
          alt={event.title}
          data-ai-hint={event.image.imageHint}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 p-6">
            <h1 className="text-4xl font-headline font-bold text-white">{event.title}</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
           <Card>
                <CardHeader>
                    <CardTitle>About the Event</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{event.description}</p>
                </CardContent>
            </Card>
            
            <Card>
                <CardHeader>
                    <CardTitle>Event Information</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                   <div className="flex items-center gap-3">
                        <Calendar className="h-5 w-5 text-muted-foreground" />
                        <div>
                            <p className="font-semibold">Date</p>
                            <p className="text-muted-foreground">{new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                        </div>
                   </div>
                   <div className="flex items-center gap-3">
                        <Clock className="h-5 w-5 text-muted-foreground" />
                        <div>
                            <p className="font-semibold">Time</p>
                            <p className="text-muted-foreground">{event.time}</p>
                        </div>
                   </div>
                   <div className="flex items-center gap-3">
                        <MapPin className="h-5 w-5 text-muted-foreground" />
                        <div>
                            <p className="font-semibold">Location</p>
                            <p className="text-muted-foreground">{event.location}</p>
                        </div>
                   </div>
                   <div className="flex items-center gap-3">
                        <Users className="h-5 w-5 text-muted-foreground" />
                        <div>
                            <p className="font-semibold">Capacity</p>
                            <p className="text-muted-foreground">{event.capacity}</p>
                        </div>
                   </div>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle>Coordinators</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
                   <div className="flex items-center gap-3">
                        <UserCog className="h-5 w-5 text-muted-foreground" />
                        <div>
                            <p className="font-semibold">Event Coordinator</p>
                            <p className="text-muted-foreground">{event.eventCoordinator || "N/A"}</p>
                        </div>
                   </div>
                   <div className="flex items-center gap-3">
                        <UserCheck2 className="h-5 w-5 text-muted-foreground" />
                        <div>
                            <p className="font-semibold">Faculty Coordinator</p>
                            <p className="text-muted-foreground">{event.facultyCoordinator || "N/A"}</p>
                        </div>
                   </div>
                   <div className="flex items-center gap-3">
                        <UserSquare className="h-5 w-5 text-muted-foreground" />
                        <div>
                            <p className="font-semibold">Student Coordinator</p>
                            <p className="text-muted-foreground">{event.studentCoordinator || "N/A"}</p>
                        </div>
                   </div>
                </CardContent>
            </Card>
        </div>

        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Organization Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                    <div className="flex items-center gap-3">
                        <Building className="h-5 w-5 text-muted-foreground" />
                        <div>
                            <p className="font-semibold">Organizer</p>
                            <p className="text-muted-foreground">{event.organizers}</p>
                        </div>
                   </div>
                   <div className="flex items-center gap-3">
                        <Tag className="h-5 w-5 text-muted-foreground" />
                        <div>
                            <p className="font-semibold">Category</p>
                            <p className="text-muted-foreground">{event.category}</p>
                        </div>
                   </div>
                   {event.brochure && (
                     <div className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-muted-foreground" />
                        <div>
                            <p className="font-semibold">Brochure</p>
                            <p className="text-muted-foreground">{event.brochure}</p>
                        </div>
                   </div>
                   )}
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle>Contact Person</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                   <div className="flex items-center gap-3">
                        <User className="h-5 w-5 text-muted-foreground" />
                        <div>
                            <p className="font-semibold">In-Charge Name</p>
                            <p className="text-muted-foreground">{event.inChargeName}</p>
                        </div>
                   </div>
                   <div className="flex items-center gap-3">
                        <Mail className="h-5 w-5 text-muted-foreground" />
                        <div>
                            <p className="font-semibold">Email</p>
                            <p className="text-muted-foreground">{event.inChargeEmail}</p>
                        </div>
                   </div>
                   <div className="flex items-center gap-3">
                        <Phone className="h-5 w-5 text-muted-foreground" />
                        <div>
                            <p className="font-semibold">Contact</p>
                            <p className="text-muted-foreground">{event.inChargeContact}</p>
                        </div>
                   </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
