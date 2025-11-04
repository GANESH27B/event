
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
import { MoreHorizontal, UploadCloud, CheckCircle, XCircle, Users, Copy, Edit, Trash2, Search, Eye } from "lucide-react"
import Link from "next/link"
import { useEffect, useState, useMemo } from "react"
import type { events as eventType } from "@/lib/data"
import { useSearchParams } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import * as XLSX from "xlsx"
import { ScrollArea } from "@/components/ui/scroll-area"

type Event = (typeof eventType)[number] & { brochure?: string | null; participants?: any[] };

export default function EventManagerEventsPage() {
  const [allEvents, setAllEvents] = useState<Event[]>([]);
  const [managedEvents, setManagedEvents] = useState<Event[]>([]);
  const searchParams = useSearchParams();
  const query = searchParams.get('query') || '';
  const { toast } = useToast();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [viewParticipantsOpen, setViewParticipantsOpen] = useState(false);
  const [uploadParticipantsOpen, setUploadParticipantsOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [participantFile, setParticipantFile] = useState<File | null>(null);
  const [participantSearch, setParticipantSearch] = useState('');

  useEffect(() => {
    const storedEvents = localStorage.getItem('events');
    const loggedInUserString = sessionStorage.getItem('loggedInUser');

    if (storedEvents) {
      const eventsList: Event[] = JSON.parse(storedEvents);
      setAllEvents(eventsList);

      if (loggedInUserString) {
        const user = JSON.parse(loggedInUserString);
        // Filter events created by the logged-in manager
        const userManagedEvents = eventsList.filter(event => event.eventManager === user.name);
        setManagedEvents(userManagedEvents);
      } else {
        // If no one is logged in, show no events for a manager.
        setManagedEvents([]);
      }
    }
  }, []);

  const filteredEvents = useMemo(() => {
    const sourceEvents = managedEvents;
    if (!query) {
      return sourceEvents;
    }
    return sourceEvents.filter((event) =>
      event.title.toLowerCase().includes(query.toLowerCase())
    );
  }, [managedEvents, query]);
  
  const filteredParticipants = useMemo(() => {
    if (!selectedEvent?.participants) return [];
    if (!participantSearch) return selectedEvent.participants;

    return selectedEvent.participants.filter(participant => {
        const registrationNumber = participant['Reg No']?.toString().toLowerCase() || '';
        const email = participant['Email']?.toString().toLowerCase() || '';
        const searchTerm = participantSearch.toLowerCase();
        return registrationNumber.includes(searchTerm) || email.includes(searchTerm);
    });
  }, [selectedEvent, participantSearch]);

  const handleOpenDeleteDialog = (event: Event) => {
    setSelectedEvent(event);
    setDialogOpen(true);
  };

  const deleteEvent = () => {
    if (!selectedEvent) return;

    const updatedEvents = allEvents.filter(event => event.id !== selectedEvent.id);
    setAllEvents(updatedEvents);
    localStorage.setItem('events', JSON.stringify(updatedEvents));
    
    // Also update the managed events view
    const updatedManagedEvents = managedEvents.filter(event => event.id !== selectedEvent.id);
    setManagedEvents(updatedManagedEvents);


    toast({
      title: "Event Deleted",
      description: `"${selectedEvent.title}" has been removed.`,
    });

    setDialogOpen(false);
    setSelectedEvent(null);
  };

  const duplicateEvent = (eventToDuplicate: Event) => {
     const loggedInUserString = sessionStorage.getItem('loggedInUser');
    if (!loggedInUserString) return;
    const user = JSON.parse(loggedInUserString);

    const newEvent = {
        ...eventToDuplicate,
        id: new Date().toISOString(),
        title: `Copy of ${eventToDuplicate.title}`,
        status: 'Draft',
        registrations: 0,
        participants: [],
        eventManager: user.name, // Assign to current user
    };
    const updatedEvents = [...allEvents, newEvent];
    setAllEvents(updatedEvents);
    localStorage.setItem('events', JSON.stringify(updatedEvents));
    
    // Also update the managed events view
    setManagedEvents([...managedEvents, newEvent]);

    toast({
        title: "Event Duplicated",
        description: `"${eventToDuplicate.title}" has been duplicated.`,
    });
  }

  const handleViewParticipants = (event: Event) => {
    setSelectedEvent(event);
    setParticipantSearch('');
    setViewParticipantsOpen(true);
  }

  const handleUploadParticipants = (event: Event) => {
    setSelectedEvent(event);
    setUploadParticipantsOpen(true);
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setParticipantFile(e.target.files[0]);
    }
  };

  const processAndSaveFile = () => {
    if (!participantFile || !selectedEvent) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const data = e.target?.result;
      if(data){
        const workbook = XLSX.read(data, { type: 'binary' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const json = XLSX.utils.sheet_to_json(worksheet);

        const updatedEvents = allEvents.map(event => {
          if (event.id === selectedEvent.id) {
            const newParticipants = [...(event.participants || []), ...json];
            return {
              ...event,
              participants: newParticipants,
              registrations: newParticipants.length,
            };
          }
          return event;
        });

        setAllEvents(updatedEvents);
        localStorage.setItem('events', JSON.stringify(updatedEvents));
        
        // Refresh managed events view with updated data
        const loggedInUserString = sessionStorage.getItem('loggedInUser');
        if(loggedInUserString) {
            const user = JSON.parse(loggedInUserString);
            setManagedEvents(updatedEvents.filter(e => e.eventManager === user.name));
        }

        toast({
          title: "Participants Uploaded",
          description: `${json.length} participants added to "${selectedEvent.title}".`,
        });
        setUploadParticipantsOpen(false);
        setParticipantFile(null);
        setSelectedEvent(null);
      }
    };
    reader.readAsBinaryString(participantFile);
  };
  
  const participantTableHeaders = useMemo(() => {
    if (!selectedEvent?.participants || selectedEvent.participants.length === 0) return [];
    return Object.keys(selectedEvent.participants[0]);
  }, [selectedEvent]);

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
                                <Link href={`/admin/events/view/${event.id}`} className="flex items-center w-full">
                                    <Eye className="mr-2 h-4 w-4" /> View
                                </Link>
                            </DropdownMenuItem>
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
                            <DropdownMenuItem onClick={() => handleUploadParticipants(event)}>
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
                    You have not created any events yet.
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
             <DialogContent className="sm:max-w-4xl">
                <DialogHeader>
                    <DialogTitle>Participants for {selectedEvent.title}</DialogTitle>
                    <DialogDescription>
                        A total of {selectedEvent.registrations} participants have registered for this event.
                    </DialogDescription>
                </DialogHeader>
                <div className="py-4 space-y-4">
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input 
                            placeholder="Search by Registration No. or Email..."
                            value={participantSearch}
                            onChange={(e) => setParticipantSearch(e.target.value)}
                            className="pl-8"
                        />
                    </div>
                    <ScrollArea className="h-72 w-full rounded-md border">
                        <Table>
                            <TableHeader className="sticky top-0 bg-background">
                                <TableRow>
                                    {participantTableHeaders.map(header => (
                                        <TableHead key={header}>{header}</TableHead>
                                    ))}
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredParticipants.length > 0 ? (
                                    filteredParticipants.map((participant, index) => (
                                        <TableRow key={index}>
                                            {participantTableHeaders.map(header => (
                                                <TableCell key={header}>{participant[header]}</TableCell>
                                            ))}
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={participantTableHeaders.length} className="h-24 text-center">
                                            No participants found.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </ScrollArea>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setViewParticipantsOpen(false)}>Close</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )}

    {selectedEvent && (
        <Dialog open={uploadParticipantsOpen} onOpenChange={setUploadParticipantsOpen}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Upload Participants for {selectedEvent.title}</DialogTitle>
                    <DialogDescription>
                       Select an Excel or CSV file to bulk upload participants.
                    </DialogDescription>
                </DialogHeader>
                <div className="py-4 space-y-4">
                    <Input type="file" onChange={handleFileChange} accept=".xlsx, .xls, .csv" />
                    {participantFile && <p className="text-sm text-muted-foreground">Selected file: {participantFile.name}</p>}
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => {setUploadParticipantsOpen(false); setParticipantFile(null);}}>Cancel</Button>
                    <Button onClick={processAndSaveFile} disabled={!participantFile}>Upload</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )}
    </>
  )
}
