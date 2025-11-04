
"use client"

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
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuLabel, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { MoreHorizontal } from "lucide-react"
import { useEffect, useState } from "react"
import { supportTickets as initialTickets } from "@/lib/data"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Label } from "@/components/ui/label"


type Ticket = typeof initialTickets[0];

export default function AdminSupportPage() {
    const [tickets, setTickets] = useState<Ticket[]>([]);
    const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        setTickets(initialTickets);
    }, []);

    const getStatusVariant = (status: string) => {
        switch (status) {
          case "Open":
            return "destructive"
          case "In Progress":
            return "secondary"
          case "Closed":
            return "default"
          default:
            return "outline"
        }
    }

    const updateTicketStatus = (ticketId: string, newStatus: "Open" | "In Progress" | "Closed") => {
        setTickets(currentTickets => 
            currentTickets.map(ticket => 
                ticket.id === ticketId ? { ...ticket, status: newStatus, lastUpdate: new Date().toISOString() } : ticket
            )
        );
    }
    
    const handleViewDetails = (ticket: Ticket) => {
        setSelectedTicket(ticket);
        setIsDialogOpen(true);
    }

    const handleSendReply = () => {
        if (selectedTicket) {
            updateTicketStatus(selectedTicket.id, "Closed");
            toast({
                title: "Reply Sent",
                description: `Your reply to ticket #${selectedTicket.id} has been sent.`,
            });
            setIsDialogOpen(false);
            setSelectedTicket(null);
        }
    }

  return (
    <div className="space-y-8">
        <Card>
        <CardHeader>
            <CardTitle>Support Center</CardTitle>
            <CardDescription>View and respond to student queries or technical issues.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Subject</TableHead>
                <TableHead className="hidden md:table-cell">Student</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden md:table-cell">Last Update</TableHead>
                <TableHead>
                    <span className="sr-only">Actions</span>
                </TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {tickets.length > 0 ? (
                tickets.map((ticket) => (
                    <TableRow key={ticket.id}>
                    <TableCell className="font-medium">{ticket.subject}</TableCell>
                    <TableCell className="hidden md:table-cell">{ticket.student}</TableCell>
                    <TableCell>
                        <Badge variant={getStatusVariant(ticket.status)}>{ticket.status}</Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                        {new Date(ticket.lastUpdate).toLocaleDateString()}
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
                            <DropdownMenuItem onClick={() => handleViewDetails(ticket)}>View Details</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuLabel>Update Status</DropdownMenuLabel>
                            <DropdownMenuRadioGroup value={ticket.status} onValueChange={(value) => updateTicketStatus(ticket.id, value as any)}>
                                <DropdownMenuRadioItem value="Open">Open</DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="In Progress">In Progress</DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="Closed">Closed</DropdownMenuRadioItem>
                            </DropdownMenuRadioGroup>
                        </DropdownMenuContent>
                        </DropdownMenu>
                    </TableCell>
                    </TableRow>
                ))
                ) : (
                    <TableRow>
                        <TableCell colSpan={5} className="h-24 text-center">
                        No support tickets found.
                        </TableCell>
                    </TableRow>
                )}
            </TableBody>
            </Table>
        </CardContent>
        </Card>

        {selectedTicket && (
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="sm:max-w-[625px]">
                    <DialogHeader>
                        <DialogTitle>Ticket Details: {selectedTicket.subject}</DialogTitle>
                        <DialogDescription>
                            From: {selectedTicket.student} | Status: <Badge variant={getStatusVariant(selectedTicket.status)}>{selectedTicket.status}</Badge>
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="space-y-2">
                           <p className="text-sm font-medium">Student's Message:</p>
                           <p className="text-sm text-muted-foreground p-4 bg-muted rounded-md">{selectedTicket.description}</p>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="reply-message">Your Reply</Label>
                            <Textarea id="reply-message" placeholder="Type your reply here..." rows={5} />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                        <Button onClick={handleSendReply}>Send Reply</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        )}
    </div>
  )
}
