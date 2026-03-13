"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { createClient } from "@/utils/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function EventFormPage() {
    const params = useParams();
    const router = useRouter();
    const isNew = params.id === "new";
    const supabase = createClient();

    const [loading, setLoading] = useState(!isNew);
    const [saving, setSaving] = useState(false);
    
    // Form State
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [date, setDate] = useState("");
    const [location, setLocation] = useState("");
    const [registrationUrl, setRegistrationUrl] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [status, setStatus] = useState("Upcoming");
    const [category, setCategory] = useState("");

    useEffect(() => {
        if (!isNew) {
            fetchEvent();
        }
    }, [isNew]);

    async function fetchEvent() {
        try {
            const { data, error } = await supabase
                .from('events')
                .select('*')
                .eq('id', params.id)
                .single();

            if (error) throw error;
            if (data) {
                setTitle(data.title || "");
                setDescription(data.description || "");
                setLocation(data.location || "");
                setRegistrationUrl(data.registration_url || "");
                setImageUrl(data.image_url || "");
                setStatus(data.status || "Upcoming");
                setCategory(data.category || "");
                
                // Format date for datetime-local input
                if (data.date) {
                    const d = new Date(data.date);
                    const formatted = d.toISOString().slice(0, 16);
                    setDate(formatted);
                }
            }
        } catch (error) {
            console.error("Error fetching event:", error);
            alert("Error loading event data.");
        } finally {
            setLoading(false);
        }
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setSaving(true);

        const eventData = {
            title,
            description,
            date: date ? new Date(date).toISOString() : null,
            location,
            registration_url: registrationUrl,
            image_url: imageUrl,
            status,
            category
        };

        try {
            if (isNew) {
                const { error } = await supabase.from('events').insert([eventData]);
                if (error) throw error;
            } else {
                const { error } = await supabase
                    .from('events')
                    .update(eventData)
                    .eq('id', params.id);
                if (error) throw error;
            }
            router.push('/admin/events');
            router.refresh();
        } catch (error) {
            console.error("Error saving event:", error);
            alert("Failed to save event.");
        } finally {
            setSaving(false);
        }
    }

    if (loading) return <div className="text-white">Loading form...</div>;

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex items-center gap-4">
                <Button variant="ghost" asChild className="p-2 h-auto text-gray-400 hover:text-white">
                    <Link href="/admin/events">
                        <ArrowLeft size={20} />
                    </Link>
                </Button>
                <h1 className="text-2xl font-bold text-white">
                    {isNew ? "Create Event" : "Edit Event"}
                </h1>
            </div>

            <form onSubmit={handleSubmit} className="bg-ink-black-900 border border-white/10 rounded-xl p-6 space-y-6">
                
                <div className="space-y-2">
                    <Label htmlFor="title" className="text-gray-300">Event Title *</Label>
                    <Input id="title" required value={title} onChange={e => setTitle(e.target.value)} className="bg-black/50 border-white/10 text-white" />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="description" className="text-gray-300">Description</Label>
                    <textarea 
                        id="description" 
                        value={description} 
                        onChange={e => setDescription(e.target.value)} 
                        className="flex min-h-[80px] w-full rounded-md border border-white/10 bg-black/50 px-3 py-2 text-sm text-white placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solana-purple focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" 
                    />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="date" className="text-gray-300">Date & Time</Label>
                        <Input id="date" type="datetime-local" value={date} onChange={e => setDate(e.target.value)} className="bg-black/50 border-white/10 text-white" />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="location" className="text-gray-300">Location</Label>
                        <Input id="location" value={location} onChange={e => setLocation(e.target.value)} className="bg-black/50 border-white/10 text-white" placeholder="e.g. Kuala Lumpur" />
                    </div>
                    
                    <div className="space-y-2">
                        <Label htmlFor="category" className="text-gray-300">Category</Label>
                        <Input id="category" value={category} onChange={e => setCategory(e.target.value)} className="bg-black/50 border-white/10 text-white" placeholder="e.g. Hackathon, Meetup" />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="status" className="text-gray-300">Status</Label>
                        <select 
                            id="status" 
                            value={status} 
                            onChange={e => setStatus(e.target.value)}
                            className="flex h-10 w-full rounded-md border border-white/10 bg-black/50 px-3 py-2 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solana-purple"
                        >
                            <option value="Upcoming">Upcoming</option>
                            <option value="Past">Past</option>
                        </select>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="registrationUrl" className="text-gray-300">Registration Link (Luma)</Label>
                    <Input id="registrationUrl" value={registrationUrl} onChange={e => setRegistrationUrl(e.target.value)} className="bg-black/50 border-white/10 text-white" placeholder="https://luma.com/..." />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="imageUrl" className="text-gray-300">Cover Image URL</Label>
                    <Input id="imageUrl" value={imageUrl} onChange={e => setImageUrl(e.target.value)} className="bg-black/50 border-white/10 text-white" placeholder="https://..." />
                </div>

                <div className="flex justify-end pt-4 border-t border-white/10">
                    <Button type="submit" variant="gradient" disabled={saving}>
                        {saving ? "Saving..." : (isNew ? "Create Event" : "Save Changes")}
                    </Button>
                </div>
            </form>
        </div>
    );
}
