
"use client"

import Image from "next/image"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, UploadCloud, CheckCircle, XCircle } from "lucide-react"
import Link from "next/link"
import { useEffect, useState, useMemo } from "react"
import type { events as eventType } from "@/lib/data"
import { useSearchParams } from "next/navigation"

type Event = (typeof eventType)[number] & { brochure?: string | null };

export default function AdminEventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const searchParams = useSearchParams();
  const query = searchParams.get('query') || '';

  useEffect(() => {
    const storedEvents = localStorage.getItem('events');
    if (storedEvents) {
      setEvents(JSON.parse(storedEvents));
    }
  }, []);

  const filteredEvents = useMemo(() => {
    if (!query) {
      return events;
    }
    return events.filter((event) =>
      event.title.toLowerCase().includes(query.toLowerCase())
    );
  }, [events, query]);

  const deleteEvent = (eventId: string) => {
    const updatedEvents = events.filter(event => event.id !== eventId);
    setEvents(updatedEvents);
    localStorage.setItem('events', JSON.stringify(updatedEvents));
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle>Events</CardTitle>
                <CardDescription>Manage all events in the system.</CardDescription>
            </div>
            <Button asChild>
                <Link href="/admin/events/new">Create New Event</Link>
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="hidden w-[100px] sm:table-cell">
                <span className="sr-only">Image</span>
              </TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="hidden md:table-cell">Manager</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden md:table-cell">
                Registrations
              </TableHead>
              <TableHead className="hidden md:table-cell">Brochure</TableHead>
              <TableHead className="hidden md:table-cell">Date</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredEvents.length > 0 ? (
              filteredEvents.map((event) => (
                <TableRow key={event.id}>
                  <TableCell className="hidden sm:table-cell">
                    <Image
                      alt={event.title}
                      className="aspect-square rounded-md object-cover"
                      data-ai-hint={event.image.imageHint}
                      height="64"
                      src={event.image.imageUrl}
                      width="64"
                    />
                  </TableCell>
                  <TableCell className="font-medium">{event.title}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{event.category}</Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {event.eventManager}
                  </TableCell>
                  <TableCell>
                    <Badge variant={event.status === 'Published' ? 'default' : 'secondary'}>{event.status}</Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {event.registrations}
                  </TableCell>
                   <TableCell className="hidden md:table-cell">
                    {event.brochure ? <CheckCircle className="h-5 w-5 text-green-500" /> : <XCircle className="h-5 w-5 text-red-500" />}
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {new Date(event.date).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Duplicate</DropdownMenuItem>
                        <DropdownMenuItem>
                          <UploadCloud className="mr-2 h-4 w-4" />
                          Upload Participants
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600" onClick={() => deleteEvent(event.id)}>Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={9} className="h-24 text-center">
                  No events found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
