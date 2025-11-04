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
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Pie, PieChart, Cell } from "recharts"
import type { users as userType } from "@/lib/data"
import type { students as studentType } from "@/lib/data"

type Ticket = typeof initialTickets[0];
type User = (typeof userType)[0];
type Student = (typeof studentType)[0];

const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))'];

export default function AdminSupportPage() {
    const [tickets, setTickets] = useState<Ticket[]>(initialTickets);
    const [userRoleData, setUserRoleData] = useState<any[]>([]);
    
    useEffect(() => {
        const storedUsers = localStorage.getItem('users');
        const storedStudents = localStorage.getItem('students');
        
        const users: User[] = storedUsers ? JSON.parse(storedUsers) : [];
        const students: Student[] = storedStudents ? JSON.parse(storedStudents) : [];

        const managers = users.filter(u => u.role === 'Event Manager').length;
        const admins = users.filter(u => u.role === 'Administrator').length;
        
        setUserRoleData([
            { name: 'Students', value: students.length, fill: COLORS[0] },
            { name: 'Event Managers', value: managers, fill: COLORS[1] },
            { name: 'Admins', value: admins, fill: COLORS[2] },
        ]);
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

  return (
    <div className="space-y-8">
        <div className="grid gap-8 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>User Role Distribution</CardTitle>
                    <CardDescription>Number of users by role.</CardDescription>
                </CardHeader>
                <CardContent>
                {userRoleData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={350}>
                        <BarChart data={userRoleData}>
                            <XAxis
                                dataKey="name"
                                stroke="hsl(var(--muted-foreground))"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                stroke="hsl(var(--muted-foreground))"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                                allowDecimals={false}
                            />
                            <Tooltip
                                cursor={{ fill: 'hsl(var(--muted))' }}
                                contentStyle={{ 
                                backgroundColor: 'hsl(var(--background))',
                                borderColor: 'hsl(var(--border))'
                                }}
                            />
                            <Bar dataKey="value" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]}>
                                {userRoleData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="flex items-center justify-center h-[350px] text-muted-foreground">
                        No user data available.
                    </div>
                )}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>User Role Percentage</CardTitle>
                    <CardDescription>Percentage of each user role.</CardDescription>
                </CardHeader>
                <CardContent>
                {userRoleData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={350}>
                        <PieChart>
                            <Tooltip
                                cursor={{ fill: 'hsl(var(--muted))' }}
                                contentStyle={{ 
                                backgroundColor: 'hsl(var(--background))',
                                borderColor: 'hsl(var(--border))'
                                }}
                            />
                            <Pie
                                data={userRoleData}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                outerRadius={120}
                                labelLine={false}
                                label={({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }) => {
                                const radius = innerRadius + (outerRadius - innerRadius) * 1.2;
                                const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
                                const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));
                                return (
                                    <text x={x} y={y} fill="hsl(var(--foreground))" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" fontSize={12}>
                                    {`${name} (${(percent * 100).toFixed(0)}%)`}
                                    </text>
                                );
                                }}
                            >
                                {userRoleData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="flex items-center justify-center h-[350px] text-muted-foreground">
                        No user data available.
                    </div>
                )}
                </CardContent>
            </Card>
        </div>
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
                            <DropdownMenuItem>View Details</DropdownMenuItem>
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
    </div>
  )
}
