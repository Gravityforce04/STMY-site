
"use client";

import { motion } from "framer-motion";
import { Hammer, Users, Trophy, GraduationCap, Globe } from "lucide-react";

const pillars = [
    {
        icon: Hammer,
        title: "Builder Support",
        description: "Get mentorship, technical guidance, and resources to launch your Solana projects.",
        color: "text-blue-400",
        bg: "bg-blue-400/10"
    },
    {
        icon: Users,
        title: "Events & Hackathons",
        description: "Participate in local meetups, workshops, and global hackathons to level up your skills.",
        color: "text-solana-green",
        bg: "bg-solana-green/10"
    },
    {
        icon: Trophy,
        title: "Grants & Opportunities",
        description: "Access funding, bounties, and jobs. We help you get paid to contribute.",
        color: "text-solana-purple",
        bg: "bg-solana-purple/10"
    },
    {
        icon: GraduationCap,
        title: "Education",
        description: "Learn Rust, Anchor, and Solana development through structured curriculums.",
        color: "text-green-400",
        bg: "bg-green-400/10"
    },
    {
        icon: Globe,
        title: "Global Network",
        description: "Connect with the wider Superteam ecosystem across Vietnam, India, Germany, and more.",
        color: "text-pink-400",
        bg: "bg-pink-400/10"
    }
];

export function Mission() {
    return (
        <section className="py-24 bg-black/50 relative">
            <div className="container mx-auto px-4">
                <div className="mb-16 text-center max-w-2xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Join Superteam MY?</h2>
                    <p className="text-gray-400">
                        We are the on-ramp for Malaysian talent into the global Solana ecosystem.
                        Here is what we do.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pillars.map((pillar, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="p-6 rounded-2xl border border-white/5 bg-white/5 hover:bg-white/10 transition-colors group cursor-default"
                        >
                            <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${pillar.bg} ${pillar.color}`}>
                                <pillar.icon size={24} />
                            </div>
                            <h3 className="text-xl font-semibold mb-2 group-hover:text-white transition-colors">
                                {pillar.title}
                            </h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {pillar.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
