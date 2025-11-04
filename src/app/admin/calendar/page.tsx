import { EventCalendar } from "@/components/app/event-calendar"
import { events } from "@/lib/data"

export default function AdminCalendarPage() {
  return (
    <div className="space-y-6">
        <h1 className="text-3xl font-headline font-bold">Event Calendar</h1>
        <EventCalendar events={events} />
    </div>
  )
}
