import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id) as ImagePlaceholder;

export const adminDashboardStats = [
  { title: "Total Events", value: "78", change: "+12.5%", icon: "Calendar" },
  { title: "Upcoming Events", value: "12", change: "+2", icon: "CalendarClock" },
  { title: "Active Users", value: "350", change: "+50", icon: "Users" },
  { title: "Total Registrations", value: "12,540", change: "+8.2%", icon: "ClipboardList" },
];

export const participationTrends = [
  { month: "Jan", registrations: 1860 },
  { month: "Feb", registrations: 3050 },
  { month: "Mar", registrations: 2370 },
  { month: "Apr", registrations: 2780 },
  { month: "May", registrations: 1890 },
  { month: "Jun", registrations: 2390 },
];

export const categoryDistribution = [
  { name: "Workshop", value: 45, fill: "hsl(var(--chart-1))" },
  { name: "Seminar", value: 25, fill: "hsl(var(--chart-2))" },
  { name: "Technical", value: 15, fill: "hsl(var(--chart-3))" },
  { name: "Cultural", value: 10, fill: "hsl(var(--chart-4))" },
  { name: "Other", value: 5, fill: "hsl(var(--chart-5))" },
];

export const events = [
  {
    id: "EVT001",
    title: "AI & Machine Learning Workshop",
    category: "Technical",
    date: "2024-10-15",
    registrations: 250,
    status: "Published",
    image: getImage('event-1'),
    description: "A deep dive into the world of AI and ML with hands-on sessions.",
    time: "09:00 AM - 04:00 PM",
    location: "Hall of Innovation",
    capacity: 300,
    organizers: "Tech Club",
    inChargeName: "Dr. Alan Grant",
    inChargeEmail: "alan.g@example.com",
    inChargeContact: "123-456-7890",
    eventManager: "Ellie Sattler",
  },
  {
    id: "EVT002",
    title: "Annual Music Fest",
    category: "Cultural",
    date: "2024-11-05",
    registrations: 1200,
    status: "Published",
    image: getImage('event-2'),
    description: "Experience a night of music, dance, and celebration.",
    time: "06:00 PM onwards",
    location: "Campus Grounds",
    capacity: 2000,
    organizers: "Student Council",
    inChargeName: "Ms. Ellie Sattler",
    inChargeEmail: "ellie.s@example.com",
    inChargeContact: "123-456-7891",
    eventManager: "John Hammond",
  },
  {
    id: "EVT003",
    title: "Future of Web Development",
    category: "Seminar",
    date: "2024-09-22",
    registrations: 450,
    status: "Published",
    image: getImage('event-3'),
    description: "Industry experts discuss the latest trends in web development.",
    time: "10:00 AM - 01:00 PM",
    location: "Auditorium 1",
    capacity: 500,
    organizers: "CSE Department",
    inChargeName: "Mr. Ian Malcolm",
    inChargeEmail: "ian.m@example.com",
    inChargeContact: "123-456-7892",
    eventManager: "Ellie Sattler",
  },
  {
    id: "EVT004",
    title: "Art & Creativity Workshop",
    category: "Workshop",
    date: "2024-10-01",
    registrations: 80,
    status: "Draft",
    image: getImage('event-4'),
    description: "Unleash your inner artist with our guided workshop.",
    time: "01:00 PM - 04:00 PM",
    location: "Art Studio",
    capacity: 100,
    organizers: "Fine Arts Club",
    inChargeName: "Mr. John Hammond",
    inChargeEmail: "john.h@example.com",
    inChargeContact: "123-456-7893",
    eventManager: "John Hammond",
  },
];

export const users = [
  { id: "USR001", name: "Admin User", email: "admin@eventflow.com", role: "Administrator", lastLogin: "2024-07-29" },
  { id: "USR002", name: "John Hammond", email: "john.h@example.com", role: "Event Organizer", lastLogin: "2024-07-28" },
  { id: "USR003", name: "Ellie Sattler", email: "ellie.s@example.com", role: "Event Organizer", lastLogin: "2024-07-29" },
];

export const students = [
  { id: "STU001", name: "Alex Johnson", email: "alex.j@student.edu", department: "Computer Science", registeredEvents: 5, attendedEvents: 4 },
  { id: "STU002", name: "Maria Garcia", email: "maria.g@student.edu", department: "Mechanical Engineering", registeredEvents: 2, attendedEvents: 2 },
  { id: "STU003", name: "Chris Lee", email: "chris.l@student.edu", department: "Fine Arts", registeredEvents: 8, attendedEvents: 7 },
  { id: "STU004", name: "Samantha Green", email: "sam.g@student.edu", department: "Business Administration", registeredEvents: 3, attendedEvents: 2 },
];

export const supportTickets = [
    { id: "TKT001", subject: "Cannot Register for Event", student: "Alex Johnson", status: "Open", lastUpdate: "2024-07-29" },
    { id: "TKT002", subject: "Password Reset Issue", student: "Maria Garcia", status: "Closed", lastUpdate: "2024-07-28" },
    { id: "TKT003", subject: "Brochure Download Failed", student: "Chris Lee", status: "In Progress", lastUpdate: "2024-07-29" },
];

export const studentDashboardData = {
  upcomingEvents: [events[0], events[2]],
  registeredEventsCount: 5,
  pastEventsCount: 12,
  activityInsights: "You've attended more workshops this year. Keep it up!",
  notifications: [
    { id: 1, text: "Your registration for 'AI & Machine Learning Workshop' is confirmed." },
    { id: 2, text: "'Annual Music Fest' has been updated. Check the new schedule." },
  ]
};

export const studentMyEvents = {
    upcoming: [events[0], events[2]],
    past: [
        { ...events[1], id: "EVT002-PAST", date: "2024-04-10", certificate: true },
        { ...events[3], id: "EVT005-PAST", date: "2024-03-20", title: "Campus Hackathon 2024", certificate: true, image: getImage('event-5') }
    ]
}

export const studentActivityData = {
    eventsAttended: 12,
    roles: [
        { role: 'Participant', count: 10 },
        { role: 'Volunteer', count: 2 },
    ],
    feedbackSubmitted: 8,
    achievements: [
        { id: 1, title: 'Top Performer in AI Workshop' },
        { id: 2, title: 'Best Volunteer Award - Music Fest' },
    ],
    participationByMonth: [
      { month: "Jan", events: 1 },
      { month: "Feb", events: 3 },
      { month: "Mar", events: 2 },
      { month: "Apr", events: 2 },
      { month: "May", events: 1 },
      { month: "Jun", events: 3 },
    ]
};
