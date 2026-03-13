"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { Event } from "@/types";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, Plus, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function AdminEventsPage() {
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);
    const supabase = createClient();

    useEffect(() => {
        fetchEvents();
    }, []);

    async function fetchEvents() {
        try {
            const { data, error } = await supabase
                .from('events')
                .select('*')
                .order('date', { ascending: false });

            if (error) throw error;
            if (data) setEvents(data);
        } catch (error) {
            console.error("Error fetching events:", error);
        } finally {
            setLoading(false);
        }
    }

    async function deleteEvent(id: string) {
        if (!confirm("Are you sure you want to delete this event?")) return;
        
        try {
            const { error } = await supabase
                .from('events')
                .delete()
                .eq('id', id);

            if (error) throw error;
            setEvents(events.filter(e => e.id !== id));
        } catch (error) {
            console.error("Error deleting event:", error);
            alert("Failed to delete event.");
        }
    }

    if (loading) return <div className="text-white">Loading events...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-white">Manage Events</h1>
                <Button variant="gradient" asChild>
                    <Link href="/admin/events/new">
                        <Plus className="mr-2" size={16} /> Add Event
                    </Link>
                </Button>
            </div>

            <div className="bg-ink-black-900 border border-white/10 rounded-xl overflow-hidden">
                <table className="w-full text-left text-sm text-gray-300">
                    <thead className="bg-ink-black-950 border-b border-white/10 text-xs uppercase text-gray-400">
                        <tr>
                            <th className="px-6 py-4">Title</th>
                            <th className="px-6 py-4">Date & Status</th>
                            <th className="px-6 py-4">Category</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {events.map((event) => (
                            <tr key={event.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                <td className="px-6 py-4 font-medium text-white flex flex-col">
                                    <span>{event.title}</span>
                                    {event.registration_url && (
                                        <a href={event.registration_url} target="_blank" rel="noreferrer" className="text-xs text-solana-purple hover:underline flex items-center gap-1 mt-1">
                                            Link <ExternalLink size={10} />
                                        </a>
                                    )}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-col gap-1">
                                        <span>{event.date ? new Date(event.date).toLocaleDateString() : 'TBA'}</span>
                                        <span className={`text-xs w-fit px-2 py-0.5 rounded-full ${event.status === 'Upcoming' ? 'bg-solana-green/20 text-solana-green' : 'bg-white/10 text-gray-400'}`}>
                                            {event.status}
                                        </span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">{event.category || 'N/A'}</td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        <Button variant="outline" size="sm" asChild className="h-8 px-2">
                                            <Link href={`/admin/events/${event.id}`}>
                                                <Pencil size={14} />
                                            </Link>
                                        </Button>
                                        <Button variant="outline" size="sm" onClick={() => deleteEvent(event.id)} className="h-8 px-2 text-red-400 hover:text-red-300 hover:bg-red-400/10 border-red-400/20">
                                            <Trash2 size={14} />
                                        </Button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {events.length === 0 && (
                            <tr>
                                <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                                    No events found. Add one above.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
