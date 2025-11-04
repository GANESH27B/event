import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string): ImagePlaceholder | undefined => PlaceHolderImages.find(img => img.id === id);

export const adminDashboardStats: { title: string, value: string, change?: string, icon: string }[] = [];

export const participationTrends: { month: string, registrations: number }[] = [];

export const categoryDistribution: { name: string, value: number, fill: string }[] = [];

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
export const events: Event[] = [];

export const users: { id: string, name: string, email: string, role: string, lastLogin: string }[] = [
    { id: "1", name: "Admin User", email: "admin@gmail.com", role: "Administrator", lastLogin: "2024-07-10" },
    { id: "2", name: "Event Manager", email: "manager@gmail.com", role: "Event Manager", lastLogin: "2024-07-11" },
];

export const students: { id: string, name: string, email: string, department: string, registeredEvents: number, attendedEvents: number }[] = [];

export const supportTickets: { id: string, subject: string, student: string, status: string, lastUpdate: string }[] = [];

export const studentDashboardData = {
  upcomingEvents: [] as Event[],
  registeredEventsCount: 0,
  pastEventsCount: 0,
  activityInsights: "No activity yet. Register for an event to get started!",
  notifications: []
};

export const studentMyEvents = {
    upcoming: [] as Event[],
    past: [] as Event[]
}

export const studentActivityData = {
    eventsAttended: 0,
    roles: [],
    feedbackSubmitted: 0,
    achievements: [],
    participationByMonth: []
};