"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, Plus, ExternalLink } from "lucide-react";
import Link from "next/link";

interface Partner {
    id: string;
    name: string;
    logo_url: string;
    website_url: string;
    category: string;
}

export default function AdminPartnersPage() {
    const [partners, setPartners] = useState<Partner[]>([]);
    const [loading, setLoading] = useState(true);
    const supabase = createClient();

    useEffect(() => {
        fetchPartners();
    }, []);

    async function fetchPartners() {
        try {
            const { data, error } = await supabase
                .from('partners')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            if (data) setPartners(data);
        } catch (error) {
            console.error("Error fetching partners:", error);
        } finally {
            setLoading(false);
        }
    }

    async function deletePartner(id: string) {
        if (!confirm("Are you sure you want to delete this partner?")) return;
        
        try {
            const { error } = await supabase
                .from('partners')
                .delete()
                .eq('id', id);

            if (error) throw error;
            setPartners(partners.filter(p => p.id !== id));
        } catch (error) {
            console.error("Error deleting partner:", error);
            alert("Failed to delete partner.");
        }
    }

    if (loading) return <div className="text-white">Loading partners...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-white">Manage Partners</h1>
                <Button variant="gradient" asChild>
                    <Link href="/admin/partners/new">
                        <Plus className="mr-2" size={16} /> Add Partner
                    </Link>
                </Button>
            </div>

            <div className="bg-ink-black-900 border border-white/10 rounded-xl overflow-hidden">
                <table className="w-full text-left text-sm text-gray-300">
                    <thead className="bg-ink-black-950 border-b border-white/10 text-xs uppercase text-gray-400">
                        <tr>
                            <th className="px-6 py-4">Partner Name</th>
                            <th className="px-6 py-4">Category</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {partners.map((partner) => (
                            <tr key={partner.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                <td className="px-6 py-4 font-medium text-white flex items-center gap-3">
                                    {partner.logo_url && (
                                        <div className="w-10 h-10 rounded-md bg-white overflow-hidden shrink-0 flex items-center justify-center p-1">
                                            <img src={partner.logo_url} alt="" className="max-w-full max-h-full object-contain" />
                                        </div>
                                    )}
                                    <div className="flex flex-col">
                                        <span>{partner.name}</span>
                                        {partner.website_url && (
                                            <a href={partner.website_url} target="_blank" rel="noreferrer" className="text-xs text-solana-purple hover:underline flex items-center gap-1 mt-1">
                                                Link <ExternalLink size={10} />
                                            </a>
                                        )}
                                    </div>
                                </td>
                                <td className="px-6 py-4">{partner.category || 'N/A'}</td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        <Button variant="outline" size="sm" asChild className="h-8 px-2">
                                            <Link href={`/admin/partners/${partner.id}`}>
                                                <Pencil size={14} />
                                            </Link>
                                        </Button>
                                        <Button variant="outline" size="sm" onClick={() => deletePartner(partner.id)} className="h-8 px-2 text-red-400 hover:text-red-300 hover:bg-red-400/10 border-red-400/20">
                                            <Trash2 size={14} />
                                        </Button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {partners.length === 0 && (
                            <tr>
                                <td colSpan={3} className="px-6 py-8 text-center text-gray-500">
                                    No partners found. Add one above.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
