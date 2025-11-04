import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { supportTickets } from "@/lib/data"
import { Badge } from "@/components/ui/badge"

export default function StudentSupportPage() {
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

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Support</h1>
        <p className="text-muted-foreground">Submit queries or technical issues to the admin team.</p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Submit a New Query</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="subject">Subject</Label>
            <Input id="subject" placeholder="e.g., Unable to register for an event" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" placeholder="Please describe your issue in detail." rows={5} />
          </div>
          <Button>Submit Query</Button>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Your Support Tickets</CardTitle>
          <CardDescription>View your support responses and ticket history.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            {supportTickets.filter(t => t.student === 'Alex Johnson').map((ticket) => (
                <div key={ticket.id} className="border p-4 rounded-lg flex flex-col md:flex-row gap-4 justify-between items-start">
                    <div>
                        <h3 className="font-semibold">{ticket.subject}</h3>
                        <p className="text-sm text-muted-foreground">Last updated: {new Date(ticket.lastUpdate).toLocaleDateString()}</p>
                    </div>
                    <Badge variant={getStatusVariant(ticket.status)}>{ticket.status}</Badge>
                </div>
            ))}
             {supportTickets.filter(t => t.student === 'Alex Johnson').length === 0 && (
                <p className="text-muted-foreground text-center py-4">You have no open support tickets.</p>
            )}
        </CardContent>
      </Card>
    </div>
  )
}
