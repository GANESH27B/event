import Image from "next/image"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, UserPlus } from "lucide-react"
import type { events as eventType } from "@/lib/data"
import { useToast } from "@/hooks/use-toast"

type Event = (typeof eventType)[0];

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  const { toast } = useToast()

  const handleRegister = () => {
    toast({
      title: "Registration Successful!",
      description: `You have successfully registered for ${event.title}.`,
    })
  }

  return (
    <Card className="flex flex-col">
      <CardHeader className="p-0">
        {event.image && (
            <Image
            src={event.image.imageUrl}
            alt={event.title}
            data-ai-hint={event.image.imageHint}
            width={600}
            height={400}
            className="rounded-t-lg object-cover aspect-[3/2]"
            />
        )}
      </CardHeader>
      <CardContent className="p-4 flex-grow space-y-2">
        <div className="flex justify-between items-center">
            <Badge variant="secondary">{event.category}</Badge>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>{new Date(event.date).toLocaleDateString()}</span>
            </div>
        </div>
        <CardTitle className="text-lg font-headline">{event.title}</CardTitle>
        <p className="text-sm text-muted-foreground line-clamp-2">{event.description}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex flex-col items-start gap-4">
        <div className="flex items-center text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 mr-2" />
            <span>{event.location}</span>
        </div>
        <Button className="w-full" onClick={handleRegister}>
          <UserPlus className="mr-2 h-4 w-4" />
          Register
        </Button>
      </CardFooter>
    </Card>
  )
}
