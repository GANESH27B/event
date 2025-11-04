"use client"

import { useState } from "react"
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, isSameMonth, isSameDay, addMonths, subMonths } from "date-fns"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import type { events as eventType } from "@/lib/data"

type Event = (typeof eventType)[0];

interface EventCalendarProps {
  events: Event[];
}

export function EventCalendar({ events }: EventCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(new Date())

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(monthStart)
  const startDate = startOfWeek(monthStart)
  const endDate = endOfWeek(monthEnd)

  const days = []
  let day = startDate
  while (day <= endDate) {
    days.push(day)
    day = addDays(day, 1)
  }

  const selectedDayEvents = events.filter(event => isSameDay(new Date(event.date), selectedDate));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="font-headline text-2xl">
                    {format(currentMonth, "MMMM yyyy")}
                </CardTitle>
                <div className="space-x-2">
                <Button variant="outline" size="icon" onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}>
                    <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}>
                    <ChevronRight className="h-4 w-4" />
                </Button>
                </div>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-7 text-center font-semibold text-sm text-muted-foreground">
                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => <div key={day}>{day}</div>)}
                </div>
                <div className="grid grid-cols-7 mt-2">
                {days.map((day, index) => {
                    const eventsOnDay = events.filter(event => isSameDay(new Date(event.date), day))
                    return (
                    <div
                        key={index}
                        className={`border-t border-l p-2 h-24 flex flex-col cursor-pointer hover:bg-muted ${
                            !isSameMonth(day, monthStart) ? "text-muted-foreground/50" : ""
                        } ${isSameDay(day, selectedDate) ? "bg-muted" : ""}`}
                        onClick={() => setSelectedDate(day)}
                    >
                        <span className={`font-medium ${isSameDay(day, new Date()) ? "text-primary font-bold" : ""}`}>
                        {format(day, "d")}
                        </span>
                        <div className="flex-grow overflow-y-auto text-xs space-y-1 mt-1">
                            {eventsOnDay.map(event => (
                                <div key={event.id} className="bg-primary text-primary-foreground rounded-sm px-1 truncate">
                                    {event.title}
                                </div>
                            ))}
                        </div>
                    </div>
                    )
                })}
                </div>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">
                    Events on {format(selectedDate, "MMMM d")}
                </CardTitle>
            </CardHeader>
            <CardContent>
                {selectedDayEvents.length > 0 ? (
                    <div className="space-y-4">
                    {selectedDayEvents.map(event => (
                        <div key={event.id} className="p-3 rounded-lg border bg-card-foreground/5">
                            <h3 className="font-semibold">{event.title}</h3>
                            <p className="text-sm text-muted-foreground">{event.time}</p>
                            <Badge variant="outline" className="mt-2">{event.category}</Badge>
                        </div>
                    ))}
                    </div>
                ) : (
                    <p className="text-muted-foreground">No events scheduled for this day.</p>
                )}
            </CardContent>
        </Card>
    </div>
  )
}
