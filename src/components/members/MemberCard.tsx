
"use client";

import { Member } from "@/types";
import Image from "next/image";
import { Twitter } from "lucide-react";
import { motion } from "framer-motion";

export function MemberCard({ member }: { member: Member }) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="group relative bg-ink-black-900 border border-white/10 rounded-xl overflow-hidden hover:border-solana-green/50 hover:bg-white/[0.02] transition-all"
        >
            <div className="p-6 flex flex-col items-center text-center">
                <div className="relative w-24 h-24 mb-4 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-solana-green/50 transition-colors">
                    <Image
                        src={member.avatar_url || "/Pic/STMY_LogoOnly.png"}
                        alt={member.name}
                        fill
                        className="object-cover"
                    />
                </div>

                <h3 className="text-lg font-bold text-white mb-1">{member.name}</h3>
                <p className="text-sm text-gray-400 mb-1">{member.role}</p>
                <p className="text-xs text-gray-600 mb-4">{member.company}</p>

                <div className="flex flex-wrap gap-2 justify-center mb-6">
                    {member.skills.slice(0, 3).map(skill => (
                        <span key={skill} className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-gray-400 border border-white/5">
                            {skill}
                        </span>
                    ))}
                    {member.skills.length > 3 && (
                        <span className="text-xs px-2 py-0.5 text-gray-500">+{member.skills.length - 3}</span>
                    )}
                </div>

                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    {member.twitter_handle && (
                        <a
                            href={`https://twitter.com/${member.twitter_handle}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-white"
                        >
                            <Twitter size={18} />
                        </a>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
