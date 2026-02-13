
"use client";

import { Button } from "@/components/ui/button";
import { Calendar, MapPin, ArrowRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const UPCOMING_EVENTS = [
    {
        id: 1,
        title: "Superteam Malaysia Kickoff",
        date: "March 15, 2026",
        time: "2:00 PM - 6:00 PM",
        location: "Kuala Lumpur",
        image: "/Pic/STMY_Header.png", // Using header as placeholder
        link: "https://luma.com/mysuperteam",
        tag: "Kickoff"
    },
    {
        id: 2,
        title: "Solana Developer Workshop",
        date: "March 22, 2026",
        time: "10:00 AM - 4:00 PM",
        location: "Online",
        image: "/Pic/STMY_LogoOnly.png",
        link: "https://luma.com/mysuperteam",
        tag: "Workshop"
    }
];

const PAST_EVENTS = [
    {
        id: 3,
        title: "Solana Eras Tour (MY)",
        date: "Oct 12, 2025",
        location: "APU, Kuala Lumpur",
        image: "https://pbs.twimg.com/media/GbQxqKWaMAA7u0-?format=jpg&name=large", // Placeholder from Twitter if valid, else fallback
        link: "https://lu.ma/event/evt-...",
    }
];

export function Events() {
    return (
        <section className="py-24 relative overflow-hidden">
            {/* Background gradients */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">Upcoming Events</h2>
                        <p className="text-gray-400 max-w-xl">
                            Join us at our meetups, workshops, and hackathons.
                        </p>
                    </div>
                    <Button variant="outline" asChild>
                        <a href="https://luma.com/mysuperteam" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                            View Calendar <ExternalLink size={16} />
                        </a>
                    </Button>
                </div>

                {/* Upcoming Events Grid */}
                <div className="grid md:grid-cols-2 gap-8 mb-20">
                    {UPCOMING_EVENTS.map((event) => (
                        <div key={event.id} className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-300">
                            <div className="aspect-video relative overflow-hidden">
                                <Image
                                    src={event.image}
                                    alt={event.title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute top-4 left-4 bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                                    {event.tag}
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="flex items-center gap-4 text-sm text-gray-400 mb-3">
                                    <div className="flex items-center gap-1.5">
                                        <Calendar size={16} className="text-orange-500" />
                                        {event.date}
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <MapPin size={16} className="text-orange-500" />
                                        {event.location}
                                    </div>
                                </div>

                                <h3 className="text-2xl font-bold mb-2 group-hover:text-orange-400 transition-colors">
                                    {event.title}
                                </h3>

                                <a href={event.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-white mt-4 hover:underline underline-offset-4">
                                    Register Now <ArrowRight size={16} />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Past Events Section */}
                <div className="border-t border-white/10 pt-16">
                    <h3 className="text-2xl font-bold mb-8">Past Events</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {/* Using a loop for placeholder effect if past events list is short */}
                        {PAST_EVENTS.concat(PAST_EVENTS).map((event, idx) => (
                            <a key={idx} href={event.link} target="_blank" rel="noopener noreferrer" className="block group">
                                <div className="aspect-[4/3] relative rounded-xl overflow-hidden mb-3 bg-white/5">
                                    {/* Fallback image if external linking issues */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                                    <Image
                                        src="/Pic/STMY_LogoOnly.png"
                                        alt={event.title}
                                        fill
                                        className="object-contain p-8 group-hover:scale-110 transition-transform"
                                    />
                                    <div className="absolute bottom-3 left-3 z-20">
                                        <p className="text-white font-bold text-sm">{event.title}</p>
                                        <p className="text-gray-400 text-xs">{event.date}</p>
                                    </div>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
