import { EventCalendar } from "@/components/app/event-calendar"
import { events } from "@/lib/data"

export default function StudentCalendarPage() {
  return (
    <div className="space-y-6">
        <h1 className="text-3xl font-headline font-bold">Event Calendar</h1>
        <p className="text-muted-foreground">An interactive calendar displaying all upcoming and past events.</p>
        <EventCalendar events={events} />
    </div>
  )
}
