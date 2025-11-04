
"use client"

import { StatsCard } from "@/components/app/stats-card"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Pie, PieChart, Cell } from "recharts"
import { useEffect, useState } from "react"
import { format, getMonth } from "date-fns"

type Event = {
  id: string;
  title: string;
  category: string;
  date: string;
  registrations: number;
  status: string;
};

type User = { id: string };
type Student = { id: string };

const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))', 'hsl(var(--chart-5))'];

export default function AdminDashboardPage() {
  const [stats, setStats] = useState([
    { title: "Total Events", value: "0", icon: "CalendarCheck" },
    { title: "Active Users", value: "0", icon: "Users" },
    { title: "Total Registrations", value: "0", icon: "ClipboardList" },
  ]);

  const [participationTrends, setParticipationTrends] = useState<any[]>([]);
  const [categoryDistribution, setCategoryDistribution] = useState<any[]>([]);

  useEffect(() => {
    const storedEvents = localStorage.getItem('events');
    const storedUsers = localStorage.getItem('users');
    const storedStudents = localStorage.getItem('students');
    
    const events: Event[] = storedEvents ? JSON.parse(storedEvents) : [];
    const users: User[] = storedUsers ? JSON.parse(storedUsers) : [];
    const students: Student[] = storedStudents ? JSON.parse(storedStudents) : [];

    // Calculate stats
    const totalEvents = events.length;
    const activeUsers = users.length + students.length;
    const totalRegistrations = events.reduce((sum, event) => sum + (event.registrations || 0), 0);

    setStats([
      { title: "Total Events", value: totalEvents.toString(), icon: "CalendarCheck" },
      { title: "Active Users", value: activeUsers.toString(), icon: "Users" },
      { title: "Total Registrations", value: totalRegistrations.toString(), icon: "ClipboardList" },
    ]);

    // Calculate participation trends
    const monthlyRegistrations: { [key: string]: number } = {};
    events.forEach(event => {
      const month = format(new Date(event.date), "MMM");
      monthlyRegistrations[month] = (monthlyRegistrations[month] || 0) + (event.registrations || 0);
    });
    
    const trendData = Object.entries(monthlyRegistrations).map(([month, registrations]) => ({
      month,
      registrations,
    })).sort((a, b) => {
        const monthOrder = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        return monthOrder.indexOf(a.month) - monthOrder.indexOf(b.month);
    });
    setParticipationTrends(trendData);


    // Calculate category distribution
    const categoryCounts: { [key: string]: number } = {};
    events.forEach(event => {
      categoryCounts[event.category] = (categoryCounts[event.category] || 0) + 1;
    });
    const distributionData = Object.entries(categoryCounts).map(([name, value], index) => ({
      name,
      value,
      fill: COLORS[index % COLORS.length],
    }));
    setCategoryDistribution(distributionData);

  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-headline font-bold">Admin Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <StatsCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            icon={stat.icon as any}
          />
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Event Participation Trends</CardTitle>
            <CardDescription>Trends for events conducted by managers.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            {participationTrends.length > 0 ? (
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={participationTrends}>
                  <XAxis
                    dataKey="month"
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
                    tickFormatter={(value) => `${value}`}
                    allowDecimals={false}
                  />
                  <Tooltip
                    cursor={{ fill: 'hsl(var(--muted))' }}
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--background))',
                      borderColor: 'hsl(var(--border))'
                    }}
                  />
                  <Bar dataKey="registrations" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-[350px] text-muted-foreground">
                No participation data available.
              </div>
            )}
          </CardContent>
        </Card>
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Category Distribution</CardTitle>
            <CardDescription>
              Distribution of events by category for managers.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {categoryDistribution.length > 0 ? (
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
                    data={categoryDistribution}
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
                    {categoryDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            ) : (
                <div className="flex items-center justify-center h-[350px] text-muted-foreground">
                    No category data available.
                </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
