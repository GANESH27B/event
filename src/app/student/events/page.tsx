
"use client"

import { EventCard } from "@/components/app/event-card"
import { events } from "@/lib/data"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { useState, useMemo, ChangeEvent } from "react"
import { useSearchParams, useRouter, usePathname } from "next/navigation"

export default function BrowseEventsPage() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();
    const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
    const [selectedDate, setSelectedDate] = useState(searchParams.get('date') || '');

    const query = searchParams.get('query') || '';

    const filteredEvents = useMemo(() => {
        return events.filter(event => {
            const matchesQuery = query ? event.title.toLowerCase().includes(query.toLowerCase()) : true;
            const matchesCategory = selectedCategory !== 'all' ? event.category === selectedCategory : true;
            const matchesDate = selectedDate ? new Date(event.date).toDateString() === new Date(selectedDate).toDateString() : true;
            return matchesQuery && matchesCategory && matchesDate;
        });
    }, [query, selectedCategory, selectedDate]);

    const handleCategoryChange = (value: string) => {
        setSelectedCategory(value);
        const params = new URLSearchParams(searchParams);
        if (value === 'all') {
            params.delete('category');
        } else {
            params.set('category', value);
        }
        router.replace(`${pathname}?${params.toString()}`);
    }

    const handleDateChange = (e: ChangeEvent<HTMLInputElement>) => {
        setSelectedDate(e.target.value);
        const params = new URLSearchParams(searchParams);
        if (e.target.value) {
            params.set('date', e.target.value);
        } else {
            params.delete('date');
        }
        router.replace(`${pathname}?${params.toString()}`);
    }

    const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
        const params = new URLSearchParams(searchParams);
        if (e.target.value) {
            params.set('query', e.target.value);
        } else {
            params.delete('query');
        }
        router.replace(`${pathname}?${params.toString()}`);
    }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-headline font-bold">Browse Events</h1>
        <p className="text-muted-foreground">Explore all available events open for registration.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <Input 
            placeholder="Search events by title..."
            onChange={handleSearchChange}
            defaultValue={query}
            className="md:w-1/3"
        />
        <Input type="date" className="md:w-auto" onChange={handleDateChange} value={selectedDate} />
        <Select onValueChange={handleCategoryChange} value={selectedCategory}>
            <SelectTrigger className="md:w-[180px]">
                <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Workshop">Workshop</SelectItem>
                <SelectItem value="Seminar">Seminar</SelectItem>
                <SelectItem value="Technical">Technical</SelectItem>
                <SelectItem value="Cultural">Cultural</SelectItem>
                <SelectItem value="Sports">Sports</SelectItem>
            </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredEvents.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  )
}
