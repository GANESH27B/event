
"use client"

import { useEffect, useState } from "react";
import { StatsCard } from "@/components/app/stats-card";
import { studentDashboardData } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bell } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { events as eventType } from "@/lib/data"

type Event = (typeof eventType)[0];

export default function StudentDashboardPage() {
  const { activityInsights, notifications } = studentDashboardData;

  const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([]);
  const [registeredEventsCount, setRegisteredEventsCount] = useState(0);
  const [pastEventsCount, setPastEventsCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loggedInUserString = sessionStorage.getItem('loggedInUser');
    if (loggedInUserString) {
      const user = JSON.parse(loggedInUserString);
      if (user.role === 'student') {
        const allEventsString = localStorage.getItem('events');
        const allEvents: Event[] = allEventsString ? JSON.parse(allEventsString) : [];

        const registeredEventIdsString = localStorage.getItem(`registrations_${user.id}`);
        const registeredEventIds: string[] = registeredEventIdsString ? JSON.parse(registeredEventIdsString) : [];

        const registeredEvents = allEvents.filter(event => registeredEventIds.includes(event.id));
        setRegisteredEventsCount(registeredEvents.length);

        const now = new Date();
        const upcoming = registeredEvents.filter(event => new Date(event.date) >= now);
        const past = registeredEvents.filter(event => new Date(event.date) < now);

        setUpcomingEvents(upcoming.slice(0, 2)); // Show next 2 events
        setPastEventsCount(past.length);
      }
    }
    setLoading(false);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-headline font-bold">Student Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, Alex!</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="Upcoming Events" value={loading ? "..." : upcomingEvents.length.toString()} icon="CalendarClock" />
        <StatsCard title="Registered Events" value={loading ? "..." : registeredEventsCount.toString()} icon="ClipboardList" />
        <StatsCard title="Events Attended" value={loading ? "..." : pastEventsCount.toString()} icon="History" />
        <Card className="lg:col-span-1 bg-accent/50 border-accent">
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Activity Insights</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-accent-foreground/80">{activityInsights}</p>
            </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <h2 className="text-2xl font-headline font-semibold mb-4">Your Next Events</h2>
          <div className="space-y-4">
            {loading ? (
                 <p className="text-muted-foreground">Loading your events...</p>
            ) : upcomingEvents.length > 0 ? (
                upcomingEvents.map((event) => (
                <Card key={event.id} className="flex flex-col md:flex-row items-center gap-4 p-4">
                    <Image
                    src={event.image.imageUrl}
                    alt={event.title}
                    data-ai-hint={event.image.imageHint}
                    width={150}
                    height={100}
                    className="rounded-md object-cover aspect-[3/2]"
                    />
                    <div className="flex-grow">
                    <Badge variant="secondary" className="mb-1">{event.category}</Badge>
                    <h3 className="font-semibold text-lg">{event.title}</h3>
                    <p className="text-sm text-muted-foreground">{new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} at {event.time}</p>
                    </div>
                    <Button asChild variant="ghost" size="sm">
                        <Link href="/student/events">View Details <ArrowRight className="ml-2 h-4 w-4" /></Link>
                    </Button>
                </Card>
                ))
            ) : (
                <p className="text-muted-foreground">You have no upcoming registered events.</p>
            )}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-headline font-semibold mb-4">Notifications</h2>
          <Card>
            <CardContent className="p-4 space-y-4">
              {notifications.map((notification) => (
                <div key={notification.id} className="flex items-start gap-3">
                  <div className="bg-muted p-2 rounded-full">
                    <Bell className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground flex-1">{notification.text}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
