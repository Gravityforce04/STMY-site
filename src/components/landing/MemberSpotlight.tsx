
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Member } from "@/types";
import Image from "next/image";
import { Twitter, Code2, Rocket } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

// Mock data for fallback
const MOCK_MEMBERS: Member[] = [
    {
        id: "1",
        name: "Alice Dev",
        role: "Core Contributor",
        company: "Superteam",
        avatar_url: "/Pic/STMY_LogoOnly.png",
        twitter_handle: "alice_builds",
        skills: ["Rust", "Solana"],
        is_featured: true
    },
    {
        id: "2",
        name: "Bob Design",
        role: "Product Designer",
        company: "Independent",
        avatar_url: "/Pic/STMY_LogoOnly.png",
        twitter_handle: "bob_pixels",
        skills: ["UI/UX", "Figma"],
        is_featured: true
    },
    {
        id: "3",
        name: "Charlie Growth",
        role: "Head of Growth",
        company: "Solana Project",
        avatar_url: "/Pic/STMY_LogoOnly.png",
        twitter_handle: "charlie_growth",
        skills: ["Marketing", "Community"],
        is_featured: true
    }
];

export function MemberSpotlight() {
    const [members, setMembers] = useState<Member[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchMembers() {
            try {
                const { data, error } = await supabase
                    .from('members')
                    .select('*')
                    .eq('is_featured', true)
                    .limit(4);

                if (error) throw error;

                if (data && data.length > 0) {
                    setMembers(data);
                } else {
                    setMembers(MOCK_MEMBERS); // Fallback if no data
                }
            } catch (error) {
                console.error("Error fetching members:", error);
                setMembers(MOCK_MEMBERS);
            } finally {
                setLoading(false);
            }
        }

        fetchMembers();
    }, []);

    return (
        <section className="py-24 bg-gradient-to-b from-black to-purple-900/10">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">Member Spotlight</h2>
                        <p className="text-gray-400 max-w-xl">
                            Meet the builders, creators, and founders putting Malaysia on the map.
                        </p>
                    </div>
                    <Button variant="outline" asChild className="hidden md:flex">
                        <Link href="/members">View All Members</Link>
                    </Button>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {members.map((member, index) => (
                        <motion.div
                            key={member.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-solana-green/50 transition-colors group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                <a
                                    href={`https://twitter.com/${member.twitter_handle}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-black/50 p-2 rounded-full hover:bg-black/80 text-white block"
                                >
                                    <Twitter size={16} />
                                </a>
                            </div>

                            <div className="flex items-center gap-4 mb-6">
                                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-white/10">
                                    <Image
                                        src={member.avatar_url || "/Pic/STMY_LogoOnly.png"}
                                        alt={member.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-white">{member.name}</h3>
                                    <p className="text-sm text-gray-400">{member.role} @ {member.company}</p>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-4">
                                {member.skills.map(skill => (
                                    <span key={skill} className="text-xs px-2.5 py-1 rounded-full bg-white/10 text-gray-300 border border-white/5">
                                        {skill}
                                    </span>
                                ))}
                            </div>

                            {/* Decorative badges/icons */}
                            <div className="flex gap-3 mt-4 pt-4 border-t border-white/5 pt-4">
                                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                                    <Code2 size={14} /> Builder
                                </div>
                                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                                    <Rocket size={14} /> Superteam
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-8 text-center md:hidden">
                    <Button variant="outline" asChild className="w-full">
                        <Link href="/members">View All Members</Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}
