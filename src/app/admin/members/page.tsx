"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { Member } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Pencil, Trash2, Plus } from "lucide-react";
import Link from "next/link";

export default function AdminMembersPage() {
    const [members, setMembers] = useState<Member[]>([]);
    const [loading, setLoading] = useState(true);
    const supabase = createClient();

    useEffect(() => {
        fetchMembers();
    }, []);

    async function fetchMembers() {
        try {
            const { data, error } = await supabase
                .from('members')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            if (data) setMembers(data);
        } catch (error) {
            console.error("Error fetching members:", error);
        } finally {
            setLoading(false);
        }
    }

    async function deleteMember(id: string) {
        if (!confirm("Are you sure you want to delete this member?")) return;
        
        try {
            const { error } = await supabase
                .from('members')
                .delete()
                .eq('id', id);

            if (error) throw error;
            setMembers(members.filter(m => m.id !== id));
        } catch (error) {
            console.error("Error deleting member:", error);
            alert("Failed to delete member.");
        }
    }

    if (loading) return <div className="text-white">Loading members...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-white">Manage Members</h1>
                <Button variant="gradient" asChild>
                    <Link href="/admin/members/new">
                        <Plus className="mr-2" size={16} /> Add Member
                    </Link>
                </Button>
            </div>

            <div className="bg-ink-black-900 border border-white/10 rounded-xl overflow-hidden">
                <table className="w-full text-left text-sm text-gray-300">
                    <thead className="bg-ink-black-950 border-b border-white/10 text-xs uppercase text-gray-400">
                        <tr>
                            <th className="px-6 py-4">Name</th>
                            <th className="px-6 py-4">Role & Company</th>
                            <th className="px-6 py-4">Featured</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {members.map((member) => (
                            <tr key={member.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                <td className="px-6 py-4 font-medium text-white flex items-center gap-3">
                                    {member.avatar_url && (
                                        <div className="w-8 h-8 rounded-full bg-ink-black-800 overflow-hidden shrink-0">
                                            <img src={member.avatar_url} alt="" className="w-full h-full object-cover" />
                                        </div>
                                    )}
                                    {member.name}
                                </td>
                                <td className="px-6 py-4">{member.role} @ {member.company}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-xs ${member.is_featured ? 'bg-solana-green/20 text-solana-green' : 'bg-white/10 text-gray-400'}`}>
                                        {member.is_featured ? 'Yes' : 'No'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        <Button variant="outline" size="sm" asChild className="h-8 px-2">
                                            <Link href={`/admin/members/${member.id}`}>
                                                <Pencil size={14} />
                                            </Link>
                                        </Button>
                                        <Button variant="outline" size="sm" onClick={() => deleteMember(member.id)} className="h-8 px-2 text-red-400 hover:text-red-300 hover:bg-red-400/10 border-red-400/20">
                                            <Trash2 size={14} />
                                        </Button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {members.length === 0 && (
                            <tr>
                                <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                                    No members found. Add one above.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
