

import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string): ImagePlaceholder | undefined => PlaceHolderImages.find(img => img.id === id);

export const adminDashboardStats: { title: string, value: string, change?: string, icon: string }[] = [];

export const participationTrends: { month: string, registrations: number }[] = [
    { month: "Jan", registrations: 120 },
    { month: "Feb", registrations: 210 },
    { month: "Mar", registrations: 150 },
    { month: "Apr", registrations: 320 },
    { month: "May", registrations: 250 },
    { month: "Jun", registrations: 180 },
];

export const categoryDistribution: { name: string, value: number, fill: string }[] = [
    { name: 'Technical', value: 45, fill: 'hsl(var(--chart-1))' },
    { name: 'Cultural', value: 30, fill: 'hsl(var(--chart-2))' },
    { name: 'Workshop', value: 25, fill: 'hsl(var(--chart-3))' },
];

type Event = {
    id: string;
    title: string;
    category: string;
    date: string;
    registrations: number;
    status: string;
    image: ImagePlaceholder;
    description: string;
    time: string;
    location: string;
    capacity: number;
    organizers: string;
    inChargeName: string;
    inChargeEmail: string;
    inChargeContact: string;
    eventManager: string;
    certificate?: boolean;
    brochure?: string | null;
}
export const events: Event[] = [
    {
        id: "1",
        title: "Introduction to AI",
        category: "Technical",
        date: "2025-11-04T10:00:00Z",
        registrations: 150,
        status: "Published",
        image: getImage('event-1')!,
        description: "A comprehensive workshop on the fundamentals of Artificial Intelligence and Machine Learning, featuring hands-on sessions.",
        time: "10:00 AM",
        location: "Main Auditorium",
        capacity: 200,
        organizers: "Tech Club",
        inChargeName: "Dr. Alan Turing",
        inChargeEmail: "alan.t@example.com",
        inChargeContact: "123-456-7890",
        eventManager: "Admin User",
    },
    {
        id: "2",
        title: "Campus Music Fest",
        category: "Cultural",
        date: "2025-11-12T17:00:00Z",
        registrations: 450,
        status: "Published",
        image: getImage('event-2')!,
        description: "An evening of live music, food stalls, and cultural performances. Get ready to groove!",
        time: "5:00 PM",
        location: "University Grounds",
        capacity: 1000,
        organizers: "Student Council",
        inChargeName: "Ms. Melody",
        inChargeEmail: "melody.m@example.com",
        inChargeContact: "123-456-7890",
        eventManager: "Admin User",
    },
    {
        id: "3",
        title: "Professional Development Seminar",
        category: "Seminar",
        date: "2025-11-18T14:00:00Z",
        registrations: 80,
        status: "Published",
        image: getImage('event-3')!,
        description: "A seminar focused on resume building, interview skills, and networking for final year students.",
        time: "2:00 PM",
        location: "Seminar Hall 1",
        capacity: 100,
        organizers: "Career Development Cell",
        inChargeName: "Mr. John Smith",
        inChargeEmail: "john.s@example.com",
        inChargeContact: "123-456-7890",
        eventManager: "Event Manager",
    },
    {
        id: "4",
        title: "Abstract Art Workshop",
        category: "Workshop",
        date: "2025-11-22T11:00:00Z",
        registrations: 40,
        status: "Published",
        image: getImage('event-4')!,
        description: "Unleash your creativity in this hands-on workshop on abstract painting techniques.",
        time: "11:00 AM",
        location: "Fine Arts Studio",
        capacity: 50,
        organizers: "Art Club",
        inChargeName: "Ms. Picasso",
        inChargeEmail: "picasso.p@example.com",
        inChargeContact: "123-456-7890",
        eventManager: "Event Manager",
    },
    {
        id: "5",
        title: "24-Hour Hackathon",
        category: "Technical",
        date: "2025-12-01T09:00:00Z",
        registrations: 120,
        status: "Published",
        image: getImage('event-5')!,
        description: "The annual hackathon is back! Form your teams and build something amazing in 24 hours.",
        time: "9:00 AM",
        location: "Innovation Center",
        capacity: 150,
        organizers: "Coding Club",
        inChargeName: "Mr. Robot",
        inChargeEmail: "mr.robot@example.com",
        inChargeContact: "123-456-7890",
        eventManager: "Admin User",
    },
    {
        id: "6",
        title: "Guest Lecture on Space Exploration",
        category: "Seminar",
        date: "2025-12-05T15:00:00Z",
        registrations: 250,
        status: "Published",
        image: getImage('event-6')!,
        description: "A fascinating lecture by a renowned astrophysicist on the future of space travel.",
        time: "3:00 PM",
        location: "Main Auditorium",
        capacity: 500,
        organizers: "Physics Department",
        inChargeName: "Dr. Cosmos",
        inChargeEmail: "dr.cosmos@example.com",
        inChargeContact: "123-456-7890",
        eventManager: "Admin User",
    }
];

export const users: { id: string, name: string, email: string, role: string, lastLogin: string }[] = [
    { id: "user-admin", name: "Admin User", email: "admin@gmail.com", role: "Administrator", lastLogin: "2024-07-10" },
    { id: "user-manager", name: "Event Manager", email: "manager@gmail.com", role: "Event Manager", lastLogin: "2024-07-11" },
];

export const students: { id: string, name: string, email: string, registrationNumber: string, department: string, registeredEvents: number, attendedEvents: number }[] = [
    { id: "student-alex-johnson", name: "Alex Johnson", email: "alex.j@student.edu", registrationNumber: "2100030123", department: 'Computer Science', registeredEvents: 0, attendedEvents: 0 }
];

export type SupportMessage = {
    id: string;
    sender: "student" | "admin";
    text: string;
    timestamp: string;
};

export type SupportTicket = {
    id: string;
    subject: string;
    studentName: string;
    studentId: string;
    status: "Open" | "In Progress" | "Closed";
    lastUpdate: string;
    messages: SupportMessage[];
};

export const supportTickets: SupportTicket[] = [
    {
        id: "TKT-001",
        subject: "Unable to register for 'Introduction to AI'",
        studentName: "Alex Johnson",
        studentId: "student-alex-johnson",
        status: "Open",
        lastUpdate: "2024-07-15T10:00:00Z",
        messages: [
            { id: "msg-1", sender: "student", text: "I am trying to register for the 'Introduction to AI' workshop, but I keep getting an error message. Can you please help?", timestamp: "2024-07-15T10:00:00Z" }
        ]
    },
    {
        id: "TKT-002",
        subject: "Certificate not received for 'Art Workshop'",
        studentName: "Jane Doe",
        studentId: "student-jane-doe",
        status: "In Progress",
        lastUpdate: "2024-07-14T14:30:00Z",
        messages: [
            { id: "msg-2", sender: "student", text: "I attended the 'Abstract Art Workshop' last month but I haven't received my participation certificate yet.", timestamp: "2024-07-14T14:30:00Z" },
            { id: "msg-3", sender: "admin", text: "We are looking into this and will get back to you shortly.", timestamp: "2024-07-14T15:00:00Z" }
        ]
    },
    {
        id: "TKT-003",
        subject: "Query about Music Fest timings",
        studentName: "Sam Wilson",
        studentId: "student-sam-wilson",
        status: "Closed",
        lastUpdate: "2024-07-13T18:00:00Z",
        messages: [
            { id: "msg-4", sender: "student", text: "Could you please confirm the start and end times for the Campus Music Fest? The poster has conflicting information.", timestamp: "2024-07-13T17:45:00Z" },
            { id: "msg-5", sender: "admin", text: "The event starts at 5:00 PM and will conclude by 10:00 PM. The information has been updated on the event page.", timestamp: "2024-07-13T18:00:00Z" }
        ]
    },
];


export const studentDashboardData = {
  upcomingEvents: events.slice(0, 2),
  registeredEventsCount: 5,
  pastEventsCount: 12,
  activityInsights: "You've been most active in Technical events this semester. Keep it up!",
  notifications: [
    { id: 1, text: "Your registration for 'Introduction to AI' is confirmed." },
    { id: 2, text: "A new event 'Guest Lecture on Space Exploration' has been posted." },
    { id: 3, text: "Reminder: 'Campus Music Fest' is tomorrow!" },
  ]
};

export const studentMyEvents = {
    upcoming: events.slice(0, 3),
    past: [
        { ...events[3], certificate: true },
        { ...events[4], certificate: false }
    ]
}

export const studentActivityData = {
    eventsAttended: 12,
    roles: [{ id: 'role1', title: "Volunteer at Music Fest"}],
    feedbackSubmitted: 3,
    achievements: [{id: 'ach1', title: "Winner of 24-Hour Hackathon"}],
    participationByMonth: [
        { month: "Jan", events: 2 },
        { month: "Feb", events: 3 },
        { month: "Mar", events: 1 },
        { month: "Apr", events: 4 },
        { month: "May", events: 2 },
    ]
};
