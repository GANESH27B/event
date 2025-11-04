"use client"

import { EventCalendar } from "@/components/app/event-calendar"
import { useEffect, useState } from "react"

export default function StudentCalendarPage() {
    const [events, setEvents] = useState<any[]>([])

    useEffect(() => {
        const storedEvents = localStorage.getItem('events')
        if (storedEvents) {
        setEvents(JSON.parse(storedEvents))
        }
    }, [])

  return (
    <div className="space-y-6">
        <h1 className="text-3xl font-headline font-bold">Event Calendar</h1>
        <p className="text-muted-foreground">An interactive calendar displaying all upcoming and past events.</p>
        <EventCalendar events={events} />
    </div>
  )
}
