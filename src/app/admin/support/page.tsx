"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Pie, PieChart, Cell } from "recharts"
import { useEffect, useState } from "react"
import type { users as userType } from "@/lib/data"
import type { students as studentType } from "@/lib/data"

type User = (typeof userType)[0];
type Student = (typeof studentType)[0];

const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))'];

export default function AdminAnalyticsPage() {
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

  return (
    <div className="space-y-6">
        <h1 className="text-3xl font-headline font-bold">User Analytics</h1>
        <p className="text-muted-foreground">An overview of user roles in the system.</p>
        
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
    </div>
  )
}
