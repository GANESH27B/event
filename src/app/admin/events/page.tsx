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
import { MoreHorizontal, UploadCloud } from "lucide-react"
import { events } from "@/lib/data"
import Link from "next/link"

export default function AdminEventsPage() {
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
              <TableHead className="hidden md:table-cell">Date</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {events.map((event) => (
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
                      <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
