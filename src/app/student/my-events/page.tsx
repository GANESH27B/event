import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { studentMyEvents } from "@/lib/data"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

export default function MyEventsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-headline font-bold">My Events</h1>
        <p className="text-muted-foreground">Keep track of your upcoming and past events.</p>
      </div>
      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
          <TabsTrigger value="upcoming">Upcoming Events</TabsTrigger>
          <TabsTrigger value="past">Past Events</TabsTrigger>
        </TabsList>
        <TabsContent value="upcoming">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Events</CardTitle>
              <CardDescription>Events you are registered for.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {studentMyEvents.upcoming.length > 0 ? (
                studentMyEvents.upcoming.map((event) => (
                  <div key={event.id} className="border p-4 rounded-lg flex flex-col md:flex-row gap-4 items-center">
                    {event.image && (
                      <Image src={event.image.imageUrl} alt={event.title} data-ai-hint={event.image.imageHint} width={120} height={80} className="rounded-md object-cover aspect-[3/2]" />
                    )}
                    <div className="flex-grow">
                      <h3 className="font-semibold">{event.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {new Date(event.date).toLocaleDateString()} at {event.time}
                      </p>
                    </div>
                    <Badge variant="secondary">{event.category}</Badge>
                  </div>
                ))
              ) : (
                <p className="text-muted-foreground text-center">You have no upcoming events.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="past">
          <Card>
            <CardHeader>
              <CardTitle>Past Events</CardTitle>
              <CardDescription>Events you have attended.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {studentMyEvents.past.length > 0 ? (
                studentMyEvents.past.map((event) => (
                  <div key={event.id} className="border p-4 rounded-lg flex flex-col md:flex-row gap-4 items-center">
                    {event.image && (
                      <Image src={event.image.imageUrl} alt={event.title} data-ai-hint={event.image.imageHint} width={120} height={80} className="rounded-md object-cover aspect-[3/2] opacity-70" />
                    )}
                    <div className="flex-grow">
                      <h3 className="font-semibold">{event.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        Attended on {new Date(event.date).toLocaleDateString()}
                      </p>
                    </div>
                    {event.certificate && (
                      <Button variant="outline" size="sm">
                        <Download className="mr-2 h-4 w-4" />
                        Certificate
                      </Button>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-muted-foreground text-center">You have not attended any events yet.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
