import { EventView } from "@/components/app/event-view";

export default function ViewEventPage({ params }: { params: { id: string } }) {
  return <EventView eventId={params.id} />;
}
