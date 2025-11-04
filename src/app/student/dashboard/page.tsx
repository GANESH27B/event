import { StatsCard } from "@/components/app/stats-card";
import { studentDashboardData } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bell } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export default function StudentDashboardPage() {
  const { upcomingEvents, registeredEventsCount, pastEventsCount, activityInsights, notifications } = studentDashboardData;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-headline font-bold">Student Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, Alex!</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="Upcoming Events" value={upcomingEvents.length.toString()} icon="CalendarClock" />
        <StatsCard title="Registered Events" value={registeredEventsCount.toString()} icon="ClipboardList" />
        <StatsCard title="Events Attended" value={pastEventsCount.toString()} icon="History" />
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
            {upcomingEvents.map((event) => (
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
            ))}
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
