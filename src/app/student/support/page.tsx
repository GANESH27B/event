
"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import type { SupportTicket, SupportMessage } from "@/lib/data"
import { supportTickets as initialTickets } from "@/lib/data"
import { Badge } from "@/components/ui/badge"
import { useEffect, useState, useRef } from "react"
import { useToast } from "@/hooks/use-toast"
import { Send, ArrowLeft } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function StudentSupportPage() {
    const [tickets, setTickets] = useState<SupportTicket[]>([]);
    const [myTickets, setMyTickets] = useState<SupportTicket[]>([]);
    const [studentId, setStudentId] = useState<string | null>(null);
    const [studentName, setStudentName] = useState<string>("");

    const [view, setView] = useState<"list" | "form" | "chat">("list");
    const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
    
    const [subject, setSubject] = useState("");
    const [description, setDescription] = useState("");
    const [replyMessage, setReplyMessage] = useState("");

    const { toast } = useToast();
    const messagesEndRef = useRef<HTMLDivElement | null>(null);
    
    useEffect(() => {
        const loggedInUser = sessionStorage.getItem('loggedInUser');
        const allTicketsString = localStorage.getItem('supportTickets');
        let allTickets: SupportTicket[];

        if (allTicketsString) {
            allTickets = JSON.parse(allTicketsString);
        } else {
            allTickets = initialTickets;
            localStorage.setItem('supportTickets', JSON.stringify(initialTickets));
        }

        setTickets(allTickets);

        if (loggedInUser) {
            const user = JSON.parse(loggedInUser);
            setStudentId(user.id);
            setStudentName(user.name);
            setMyTickets(allTickets.filter((t: SupportTicket) => t.studentId === user.id));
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

    const handleSubmitQuery = () => {
        if (!subject.trim() || !description.trim() || !studentId) return;

        const newTicket: SupportTicket = {
            id: `TKT-${Date.now()}`,
            subject,
            studentId,
            studentName,
            status: "Open",
            lastUpdate: new Date().toISOString(),
            messages: [{
                id: `msg-${Date.now()}`,
                sender: "student",
                text: description,
                timestamp: new Date().toISOString()
            }]
        };

        const updatedTickets = [...tickets, newTicket];
        setTickets(updatedTickets);
        localStorage.setItem('supportTickets', JSON.stringify(updatedTickets));
        setMyTickets(updatedTickets.filter(t => t.studentId === studentId));
        
        toast({ title: "Query Submitted", description: "Your support ticket has been created." });
        setSubject("");
        setDescription("");
        setView("list");
    };

     const handleSendReply = () => {
        if (!selectedTicket || !replyMessage.trim() || !studentId) return;

        const newMessage: SupportMessage = {
            id: `msg-${Date.now()}`,
            sender: "student",
            text: replyMessage,
            timestamp: new Date().toISOString(),
        };

        const updatedTicket: SupportTicket = {
            ...selectedTicket,
            messages: [...selectedTicket.messages, newMessage],
            status: "Open",
            lastUpdate: new Date().toISOString(),
        };

        const updatedTickets = tickets.map(ticket =>
            ticket.id === selectedTicket.id ? updatedTicket : ticket
        );

        setTickets(updatedTickets);
        setSelectedTicket(updatedTicket);
        localStorage.setItem('supportTickets', JSON.stringify(updatedTickets));
        setMyTickets(updatedTickets.filter(t => t.studentId === studentId));
        setReplyMessage("");
    };

    const getInitials = (name: string) => {
        if (!name) return "";
        return name.split(' ').map(n => n[0]).join('').substring(0,2).toUpperCase();
    }


    const renderList = () => (
        <Card>
            <CardHeader className="flex flex-row justify-between items-start">
                <div>
                    <CardTitle>Your Support Tickets</CardTitle>
                    <CardDescription>View your support responses and ticket history.</CardDescription>
                </div>
                <Button onClick={() => setView("form")}>New Query</Button>
            </CardHeader>
            <CardContent className="space-y-4">
                {myTickets.length > 0 ? myTickets.map((ticket) => (
                    <div key={ticket.id} className="border p-4 rounded-lg flex flex-col md:flex-row gap-4 justify-between items-start cursor-pointer hover:bg-muted" onClick={() => { setSelectedTicket(ticket); setView("chat"); }}>
                        <div>
                            <h3 className="font-semibold">{ticket.subject}</h3>
                            <p className="text-sm text-muted-foreground">Last updated: {new Date(ticket.lastUpdate).toLocaleDateString()}</p>
                        </div>
                        <Badge variant={getStatusVariant(ticket.status)}>{ticket.status}</Badge>
                    </div>
                )) : (
                    <p className="text-muted-foreground text-center py-4">You have no open support tickets.</p>
                )}
            </CardContent>
        </Card>
    );

    const renderForm = () => (
         <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" onClick={() => setView("list")}>
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <CardTitle>Submit a New Query</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <label htmlFor="subject">Subject</label>
                    <Input id="subject" placeholder="e.g., Unable to register for an event" value={subject} onChange={(e) => setSubject(e.target.value)} />
                </div>
                <div className="space-y-2">
                    <label htmlFor="description">Description</label>
                    <Textarea id="description" placeholder="Please describe your issue in detail." rows={5} value={description} onChange={(e) => setDescription(e.target.value)} />
                </div>
                <Button onClick={handleSubmitQuery}>Submit Query</Button>
            </CardContent>
        </Card>
    );

    const renderChat = () => {
        if (!selectedTicket) return renderList();
        
        return (
            <Card className="flex flex-col h-[calc(100vh-8rem)]">
                <CardHeader className="flex flex-row items-center border-b">
                     <Button variant="ghost" size="icon" className="mr-2" onClick={() => { setSelectedTicket(null); setView("list"); }}>
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <div className="flex-grow">
                        <CardTitle>{selectedTicket.subject}</CardTitle>
                        <CardDescription>
                            Status: <Badge variant={getStatusVariant(selectedTicket.status)}>{selectedTicket.status}</Badge>
                        </CardDescription>
                    </div>
                </CardHeader>
                <CardContent className="flex-1 p-0">
                    <ScrollArea className="h-full p-6">
                        <div className="space-y-4">
                            {selectedTicket.messages.map((message) => (
                                <div key={message.id} className={cn("flex items-end gap-2", message.sender === 'student' ? "justify-end" : "justify-start")}>
                                    {message.sender === 'admin' && (
                                        <Avatar className="h-8 w-8">
                                            <AvatarFallback>AD</AvatarFallback>
                                        </Avatar>
                                    )}
                                    <div className={cn(
                                        "max-w-xs md:max-w-md lg:max-w-lg rounded-lg px-4 py-2",
                                        message.sender === 'student' ? "bg-primary text-primary-foreground" : "bg-muted"
                                    )}>
                                        <p className="text-sm">{message.text}</p>
                                        <p className="text-xs mt-1 text-right opacity-70">
                                            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </p>
                                    </div>
                                    {message.sender === 'student' && (
                                        <Avatar className="h-8 w-8">
                                            <AvatarFallback>{getInitials(selectedTicket.studentName)}</AvatarFallback>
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
                            placeholder="Type your message..."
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
        <div className="space-y-8">
            {view === "list" && renderList()}
            {view === "form" && renderForm()}
            {view === "chat" && renderChat()}
        </div>
    )
}

    
