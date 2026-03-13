"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { createClient } from "@/utils/supabase/client";
import { Member } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function MemberFormPage() {
    const params = useParams();
    const router = useRouter();
    const isNew = params.id === "new";
    const supabase = createClient();

    const [loading, setLoading] = useState(!isNew);
    const [saving, setSaving] = useState(false);
    
    // Form State
    const [name, setName] = useState("");
    const [role, setRole] = useState("");
    const [company, setCompany] = useState("");
    const [twitter, setTwitter] = useState("");
    const [avatarUrl, setAvatarUrl] = useState("");
    const [skillsString, setSkillsString] = useState("");
    const [isFeatured, setIsFeatured] = useState(false);

    useEffect(() => {
        if (!isNew) {
            fetchMember();
        }
    }, [isNew]);

    async function fetchMember() {
        try {
            const { data, error } = await supabase
                .from('members')
                .select('*')
                .eq('id', params.id)
                .single();

            if (error) throw error;
            if (data) {
                setName(data.name || "");
                setRole(data.role || "");
                setCompany(data.company || "");
                setTwitter(data.twitter_handle || "");
                setAvatarUrl(data.avatar_url || "");
                setIsFeatured(data.is_featured || false);
                setSkillsString(data.skills ? data.skills.join(", ") : "");
            }
        } catch (error) {
            console.error("Error fetching member:", error);
            alert("Error loading member data.");
        } finally {
            setLoading(false);
        }
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setSaving(true);
        
        const skillsArray = skillsString.split(',').map(s => s.trim()).filter(s => s);

        const memberData = {
            name,
            role,
            company,
            twitter_handle: twitter,
            avatar_url: avatarUrl,
            skills: skillsArray,
            is_featured: isFeatured
        };

        try {
            if (isNew) {
                const { error } = await supabase.from('members').insert([memberData]);
                if (error) throw error;
            } else {
                const { error } = await supabase
                    .from('members')
                    .update(memberData)
                    .eq('id', params.id);
                if (error) throw error;
            }
            router.push('/admin/members');
            router.refresh();
        } catch (error) {
            console.error("Error saving member:", error);
            alert("Failed to save member.");
        } finally {
            setSaving(false);
        }
    }

    if (loading) return <div className="text-white">Loading form...</div>;

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex items-center gap-4">
                <Button variant="ghost" asChild className="p-2 h-auto text-gray-400 hover:text-white">
                    <Link href="/admin/members">
                        <ArrowLeft size={20} />
                    </Link>
                </Button>
                <h1 className="text-2xl font-bold text-white">
                    {isNew ? "Create Member" : "Edit Member"}
                </h1>
            </div>

            <form onSubmit={handleSubmit} className="bg-ink-black-900 border border-white/10 rounded-xl p-6 space-y-6">
                
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="name" className="text-gray-300">Name *</Label>
                        <Input id="name" required value={name} onChange={e => setName(e.target.value)} className="bg-black/50 border-white/10 text-white" />
                    </div>
                    
                    <div className="space-y-2">
                        <Label htmlFor="role" className="text-gray-300">Role</Label>
                        <Input id="role" value={role} onChange={e => setRole(e.target.value)} className="bg-black/50 border-white/10 text-white" placeholder="e.g. Core Contributor" />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="company" className="text-gray-300">Company</Label>
                        <Input id="company" value={company} onChange={e => setCompany(e.target.value)} className="bg-black/50 border-white/10 text-white" />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="twitter" className="text-gray-300">Twitter Handle (no @)</Label>
                        <Input id="twitter" value={twitter} onChange={e => setTwitter(e.target.value)} className="bg-black/50 border-white/10 text-white" placeholder="solana" />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="avatarUrl" className="text-gray-300">Avatar Image URL</Label>
                    <Input id="avatarUrl" value={avatarUrl} onChange={e => setAvatarUrl(e.target.value)} className="bg-black/50 border-white/10 text-white" placeholder="https://..." />
                    <p className="text-xs text-gray-500">For now, paste a direct URL to an image. Supabase Storage upload coming soon.</p>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="skills" className="text-gray-300">Skills (Comma separated)</Label>
                    <Input id="skills" value={skillsString} onChange={e => setSkillsString(e.target.value)} className="bg-black/50 border-white/10 text-white" placeholder="Rust, Next.js, Design" />
                </div>

                <div className="flex items-center gap-2 pt-2">
                    <input 
                        type="checkbox" 
                        id="isFeatured" 
                        checked={isFeatured} 
                        onChange={e => setIsFeatured(e.target.checked)} 
                        className="w-4 h-4 rounded bg-black/50 border-white/10 text-solana-purple focus:ring-solana-purple"
                    />
                    <Label htmlFor="isFeatured" className="text-gray-300 cursor-pointer">
                        Feature this member on the Landing Page Members Spotlight
                    </Label>
                </div>

                <div className="flex justify-end pt-4 border-t border-white/10">
                    <Button type="submit" variant="gradient" disabled={saving}>
                        {saving ? "Saving..." : (isNew ? "Create Member" : "Save Changes")}
                    </Button>
                </div>
            </form>
        </div>
    );
}
