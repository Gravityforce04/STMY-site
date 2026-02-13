
"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Member } from "@/types";
import { MemberCard } from "@/components/members/MemberCard";
import { Button } from "@/components/ui/button";
import { Search, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Mock data for initial dev
const MOCK_MEMBERS: Member[] = [
    { id: "1", name: "Alice Dev", role: "Contributor", company: "Superteam", avatar_url: "/Pic/STMY_LogoOnly.png", twitter_handle: "alice", skills: ["Rust", "Solana"], is_featured: true },
    { id: "2", name: "Bob Design", role: "Designer", company: "Freelance", avatar_url: "/Pic/STMY_LogoOnly.png", twitter_handle: "bob", skills: ["Design", "Figma", "UI/UX"], is_featured: false },
    { id: "3", name: "Charlie", role: "Frontend Dev", company: "StartUp", avatar_url: "/Pic/STMY_LogoOnly.png", twitter_handle: "charlie", skills: ["React", "Next.js", "Frontend"], is_featured: false },
    { id: "4", name: "Dave", role: "Smart Contract Eng", company: "Protocol X", avatar_url: "/Pic/STMY_LogoOnly.png", twitter_handle: "dave", skills: ["Rust", "Anchor", "Security"], is_featured: true },
];

const ALL_SKILLS = ["Rust", "Solana", "Frontend", "Design", "Content", "Growth", "Product", "Community", "UI/UX", "Anchor"];

export function MembersBrowser() {
    const [members, setMembers] = useState<Member[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

    useEffect(() => {
        async function fetchMembers() {
            try {
                const { data, error } = await supabase
                    .from('members')
                    .select('*')
                    .order('name');

                if (error) throw error;

                if (data && data.length > 0) {
                    setMembers(data);
                } else {
                    setMembers(MOCK_MEMBERS);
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

    const toggleSkill = (skill: string) => {
        if (selectedSkills.includes(skill)) {
            setSelectedSkills(selectedSkills.filter(s => s !== skill));
        } else {
            setSelectedSkills([...selectedSkills, skill]);
        }
    };

    const filteredMembers = members.filter(member => {
        const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            member.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
            member.company.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesSkills = selectedSkills.length === 0 ||
            selectedSkills.every(skill => member.skills.includes(skill));

        return matchesSearch && matchesSkills;
    });

    return (
        <div className="space-y-8">
            {/* Filters Section */}
            <div className="flex flex-col gap-6 p-6 bg-white/5 border border-white/10 rounded-2xl">
                {/* Search */}
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search by name, role, or company..."
                        className="w-full bg-black/50 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-orange-500 transition-colors"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                {/* Skills Filter */}
                <div>
                    <h4 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">Filter by Skills</h4>
                    <div className="flex flex-wrap gap-2">
                        {ALL_SKILLS.map(skill => (
                            <button
                                key={skill}
                                onClick={() => toggleSkill(skill)}
                                className={`px-3 py-1.5 rounded-full text-sm border transition-all ${selectedSkills.includes(skill)
                                        ? "bg-orange-600 border-orange-600 text-white"
                                        : "bg-transparent border-white/20 text-gray-400 hover:border-white/50 hover:text-white"
                                    }`}
                            >
                                {skill}
                            </button>
                        ))}
                        {selectedSkills.length > 0 && (
                            <button
                                onClick={() => setSelectedSkills([])}
                                className="px-3 py-1.5 rounded-full text-sm text-red-400 hover:text-red-300 flex items-center gap-1"
                            >
                                <X size={14} /> Clear
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Results */}
            {loading ? (
                <div className="text-center py-20 text-gray-400">Loading members...</div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence>
                        {filteredMembers.map((member) => (
                            <MemberCard key={member.id} member={member} />
                        ))}
                    </AnimatePresence>
                    {filteredMembers.length === 0 && (
                        <div className="col-span-full text-center py-20 text-gray-500">
                            No members found matching your criteria.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
