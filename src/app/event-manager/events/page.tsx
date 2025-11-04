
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
import { MoreHorizontal, UploadCloud, CheckCircle, XCircle, Users, Copy, Edit, Trash2 } from "lucide-react"
import Link from "next/link"
import { useEffect, useState, useMemo } from "react"
import type { events as eventType } from "@/lib/data"
import { useSearchParams } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"

type Event = (typeof eventType)[number] & { brochure?: string | null };

export default function EventManagerEventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const searchParams = useSearchParams();
  const query = searchParams.get('query') || '';
  const { toast } = useToast();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [viewParticipantsOpen, setViewParticipantsOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  useEffect(() => {
    const storedEvents = localStorage.getItem('events');
    if (storedEvents) {
      // For a manager, we might filter events they manage. For now, showing all.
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

  const handleOpenDeleteDialog = (event: Event) => {
    setSelectedEvent(event);
    setDialogOpen(true);
  };

  const deleteEvent = () => {
    if (!selectedEvent) return;

    const updatedEvents = events.filter(event => event.id !== selectedEvent.id);
    setEvents(updatedEvents);
    localStorage.setItem('events', JSON.stringify(updatedEvents));

    toast({
      title: "Event Deleted",
      description: `"${selectedEvent.title}" has been removed.`,
    });

    setDialogOpen(false);
    setSelectedEvent(null);
  };

  const duplicateEvent = (eventToDuplicate: Event) => {
    const newEvent = {
        ...eventToDuplicate,
        id: new Date().toISOString(),
        title: `Copy of ${eventToDuplicate.title}`,
        status: 'Draft',
        registrations: 0,
    };
    const updatedEvents = [...events, newEvent];
    setEvents(updatedEvents);
    localStorage.setItem('events', JSON.stringify(updatedEvents));
    toast({
        title: "Event Duplicated",
        description: `"${eventToDuplicate.title}" has been duplicated.`,
    });
  }

  const handleViewParticipants = (event: Event) => {
    setSelectedEvent(event);
    setViewParticipantsOpen(true);
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
              <div>
                  <CardTitle>Your Events</CardTitle>
                  <CardDescription>Manage all events you have created.</CardDescription>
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
                    <TableCell>
                      <Badge variant={event.status === 'Published' ? 'default' : event.status === 'Draft' ? 'secondary' : 'outline'}>{event.status}</Badge>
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
                           <DropdownMenuItem>
                                <Link href={`/admin/events/edit/${event.id}`} className="flex items-center w-full">
                                    <Edit className="mr-2 h-4 w-4" /> Edit
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => duplicateEvent(event)}>
                              <Copy className="mr-2 h-4 w-4" />
                              Duplicate
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleViewParticipants(event)}>
                              <Users className="mr-2 h-4 w-4" />
                              View Participants
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <UploadCloud className="mr-2 h-4 w-4" />
                              Upload Participants
                            </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-red-600" onClick={() => handleOpenDeleteDialog(event)}>
                            <Trash2 className="mr-2 h-4 w-4" /> Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} className="h-24 text-center">
                    No events found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      <AlertDialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <AlertDialogContent>
            <AlertDialogHeader>
            <AlertDialogTitle>Are you sure you want to delete this event?</AlertDialogTitle>
            <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the event
                "{selectedEvent?.title}".
            </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setSelectedEvent(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={deleteEvent}>Delete</AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
    </AlertDialog>
    
    {selectedEvent && (
        <Dialog open={viewParticipantsOpen} onOpenChange={setViewParticipantsOpen}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Participants for {selectedEvent.title}</DialogTitle>
                    <DialogDescription>
                        A total of {selectedEvent.registrations} participants have registered for this event.
                    </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                  {selectedEvent.registrations > 0 ? (
                    <ul className="space-y-2 h-64 overflow-y-auto">
                        {Array.from({ length: selectedEvent.registrations }).map((_, i) => (
                            <li key={i} className="text-sm">participant{i+1}@example.com</li>
                        ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-muted-foreground text-center">No participants have registered yet.</p>
                  )}
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setViewParticipantsOpen(false)}>Close</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )}
    </>
  )
}
