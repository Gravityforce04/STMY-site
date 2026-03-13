"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { createClient } from "@/utils/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PartnerFormPage() {
    const params = useParams();
    const router = useRouter();
    const isNew = params.id === "new";
    const supabase = createClient();

    const [loading, setLoading] = useState(!isNew);
    const [saving, setSaving] = useState(false);
    
    // Form State
    const [name, setName] = useState("");
    const [category, setCategory] = useState("");
    const [websiteUrl, setWebsiteUrl] = useState("");
    const [logoUrl, setLogoUrl] = useState("");

    useEffect(() => {
        if (!isNew) {
            fetchPartner();
        }
    }, [isNew]);

    async function fetchPartner() {
        try {
            const { data, error } = await supabase
                .from('partners')
                .select('*')
                .eq('id', params.id)
                .single();

            if (error) throw error;
            if (data) {
                setName(data.name || "");
                setCategory(data.category || "");
                setWebsiteUrl(data.website_url || "");
                setLogoUrl(data.logo_url || "");
            }
        } catch (error) {
            console.error("Error fetching partner:", error);
            alert("Error loading partner data.");
        } finally {
            setLoading(false);
        }
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setSaving(true);

        const partnerData = {
            name,
            category,
            website_url: websiteUrl,
            logo_url: logoUrl
        };

        try {
            if (isNew) {
                const { error } = await supabase.from('partners').insert([partnerData]);
                if (error) throw error;
            } else {
                const { error } = await supabase
                    .from('partners')
                    .update(partnerData)
                    .eq('id', params.id);
                if (error) throw error;
            }
            router.push('/admin/partners');
            router.refresh();
        } catch (error) {
            console.error("Error saving partner:", error);
            alert("Failed to save partner.");
        } finally {
            setSaving(false);
        }
    }

    if (loading) return <div className="text-white">Loading form...</div>;

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex items-center gap-4">
                <Button variant="ghost" asChild className="p-2 h-auto text-gray-400 hover:text-white">
                    <Link href="/admin/partners">
                        <ArrowLeft size={20} />
                    </Link>
                </Button>
                <h1 className="text-2xl font-bold text-white">
                    {isNew ? "Create Partner" : "Edit Partner"}
                </h1>
            </div>

            <form onSubmit={handleSubmit} className="bg-ink-black-900 border border-white/10 rounded-xl p-6 space-y-6">
                
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="name" className="text-gray-300">Partner Name *</Label>
                        <Input id="name" required value={name} onChange={e => setName(e.target.value)} className="bg-black/50 border-white/10 text-white" />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="category" className="text-gray-300">Category</Label>
                        <Input id="category" value={category} onChange={e => setCategory(e.target.value)} className="bg-black/50 border-white/10 text-white" placeholder="e.g. Ecosystem, Media" />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="websiteUrl" className="text-gray-300">Website URL</Label>
                    <Input id="websiteUrl" value={websiteUrl} onChange={e => setWebsiteUrl(e.target.value)} className="bg-black/50 border-white/10 text-white" placeholder="https://..." />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="logoUrl" className="text-gray-300">Logo Image URL</Label>
                    <Input id="logoUrl" value={logoUrl} onChange={e => setLogoUrl(e.target.value)} className="bg-black/50 border-white/10 text-white" placeholder="https://..." />
                </div>

                <div className="flex justify-end pt-4 border-t border-white/10">
                    <Button type="submit" variant="gradient" disabled={saving}>
                        {saving ? "Saving..." : (isNew ? "Create Partner" : "Save Changes")}
                    </Button>
                </div>
            </form>
        </div>
    );
}
