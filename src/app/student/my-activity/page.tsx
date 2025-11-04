"use client"

import { StatsCard } from "@/components/app/stats-card"
import { studentActivityData } from "@/lib/data"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { Trophy } from "lucide-react"

export default function MyActivityPage() {
  const { eventsAttended, roles, feedbackSubmitted, achievements, participationByMonth } = studentActivityData;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-headline font-bold">My Activity</h1>
        <p className="text-muted-foreground">A summary of your participation history and achievements.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <StatsCard title="Events Attended" value={eventsAttended.toString()} icon="History" />
        <StatsCard title="Roles Played" value={roles.length.toString()} icon="Users" />
        <StatsCard title="Feedback Submitted" value={feedbackSubmitted.toString()} icon="MessageSquare" />
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>Participation by Month</CardTitle>
                </CardHeader>
                <CardContent className="pl-2">
                    {participationByMonth.length > 0 ? (
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={participationByMonth}>
                                <XAxis
                                dataKey="month"
                                stroke="#888888"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                                />
                                <YAxis
                                stroke="#888888"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(value) => `${value}`}
                                />
                                <Tooltip
                                    cursor={{ fill: 'hsl(var(--muted))' }}
                                    contentStyle={{ 
                                        backgroundColor: 'hsl(var(--background))',
                                        borderColor: 'hsl(var(--border))'
                                    }}
                                />
                                <Bar dataKey="events" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="flex items-center justify-center h-[300px] text-muted-foreground">
                            No participation data available.
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
        <div>
            <Card>
                <CardHeader>
                    <CardTitle>Achievements</CardTitle>
                    <CardDescription>Your accomplishments from events.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {achievements.length > 0 ? (
                        achievements.map((ach: {id: string, title: string}) => (
                            <div key={ach.id} className="flex items-center gap-3">
                                <Trophy className="h-5 w-5 text-yellow-500" />
                                <p className="text-sm font-medium">{ach.title}</p>
                            </div>
                        ))
                    ) : (
                        <p className="text-center text-muted-foreground pt-4">No achievements yet.</p>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  )
}
