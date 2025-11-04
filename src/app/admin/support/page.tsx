
"use client"

import { useEffect, useState, useRef } from "react"
import type { SupportTicket, SupportMessage } from "@/lib/data"
import { supportTickets as initialTickets } from "@/lib/data"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Send, ArrowLeft } from "lucide-react"
import { cn } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"

export default function AdminSupportPage() {
    const [tickets, setTickets] = useState<SupportTicket[]>([]);
    const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
    const [replyMessage, setReplyMessage] = useState("");
    const { toast } = useToast();
    const messagesEndRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const storedTickets = localStorage.getItem('supportTickets');
        if (storedTickets) {
            setTickets(JSON.parse(storedTickets));
        } else {
            setTickets(initialTickets);
            localStorage.setItem('supportTickets', JSON.stringify(initialTickets));
        }
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [selectedTicket?.messages]);

    const getStatusVariant = (status: string) => {
        switch (status) {
            case "Open": return "destructive"
            case "In Progress": return "secondary"
            case "Closed": return "default"
            default: return "outline"
        }
    }

    const handleSendReply = () => {
        if (!selectedTicket || !replyMessage.trim()) return;

        const newMessage: SupportMessage = {
            id: `msg-${Date.now()}`,
            sender: "admin",
            text: replyMessage,
            timestamp: new Date().toISOString(),
        };

        const updatedTicket: SupportTicket = {
            ...selectedTicket,
            messages: [...selectedTicket.messages, newMessage],
            status: "In Progress",
            lastUpdate: new Date().toISOString(),
        };

        const updatedTickets = tickets.map(ticket =>
            ticket.id === selectedTicket.id ? updatedTicket : ticket
        );

        setTickets(updatedTickets);
        setSelectedTicket(updatedTicket);
        localStorage.setItem('supportTickets', JSON.stringify(updatedTickets));
        setReplyMessage("");

        toast({
            title: "Reply Sent",
            description: `Your reply to ticket #${selectedTicket.id} has been sent.`,
        });
    };

    const getInitials = (name: string) => {
        return name.split(' ').map(n => n[0]).join('').toUpperCase();
    }

    if (selectedTicket) {
        return (
            <Card className="flex flex-col h-[calc(100vh-8rem)]">
                <CardHeader className="flex flex-row items-center border-b">
                    <Button variant="ghost" size="icon" className="mr-2" onClick={() => setSelectedTicket(null)}>
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <div className="flex-grow">
                        <CardTitle>{selectedTicket.subject}</CardTitle>
                        <CardDescription>
                            From: {selectedTicket.studentName} | Status: <Badge variant={getStatusVariant(selectedTicket.status)}>{selectedTicket.status}</Badge>
                        </CardDescription>
                    </div>
                </CardHeader>
                <CardContent className="flex-1 p-0">
                    <ScrollArea className="h-full p-6">
                        <div className="space-y-4">
                            {selectedTicket.messages.map((message) => (
                                <div key={message.id} className={cn("flex items-end gap-2", message.sender === 'admin' ? "justify-end" : "justify-start")}>
                                    {message.sender === 'student' && (
                                        <Avatar className="h-8 w-8">
                                            <AvatarFallback>{getInitials(selectedTicket.studentName)}</AvatarFallback>
                                        </Avatar>
                                    )}
                                    <div className={cn(
                                        "max-w-xs md:max-w-md lg:max-w-lg rounded-lg px-4 py-2",
                                        message.sender === 'admin' ? "bg-primary text-primary-foreground" : "bg-muted"
                                    )}>
                                        <p className="text-sm">{message.text}</p>
                                        <p className="text-xs mt-1 text-right opacity-70">
                                            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </p>
                                    </div>
                                    {message.sender === 'admin' && (
                                        <Avatar className="h-8 w-8">
                                            <AvatarFallback>AD</AvatarFallback>
                                        </Avatar>
                                    )}
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>
                    </ScrollArea>
                </CardContent>
                <div className="p-4 border-t">
                    <div className="relative">
                        <Input
                            placeholder="Type your reply..."
                            value={replyMessage}
                            onChange={(e) => setReplyMessage(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSendReply()}
                            className="pr-12"
                        />
                        <Button size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8" onClick={handleSendReply}>
                            <Send className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Support Center</CardTitle>
                <CardDescription>View and respond to student queries or technical issues.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {tickets.length > 0 ? (
                        tickets.map((ticket) => (
                            <div key={ticket.id} className="border p-4 rounded-lg flex items-center justify-between cursor-pointer hover:bg-muted" onClick={() => setSelectedTicket(ticket)}>
                                <div>
                                    <p className="font-semibold">{ticket.subject}</p>
                                    <p className="text-sm text-muted-foreground">
                                        {ticket.studentName} &middot; Last update: {new Date(ticket.lastUpdate).toLocaleDateString()}
                                    </p>
                                </div>
                                <Badge variant={getStatusVariant(ticket.status)}>{ticket.status}</Badge>
                            </div>
                        ))
                    ) : (
                        <p className="text-center text-muted-foreground py-8">No support tickets found.</p>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}
