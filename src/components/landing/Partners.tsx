
"use client";

import Image from "next/image";

const PARTNERS = [
    { name: "Solana", logo: "/Pic/STMY_LogoOnly.png" }, // Placeholders
    { name: "Superteam", logo: "/Pic/STMY_LogoOnly.png" },
    { name: "Jupiter", logo: "/Pic/STMY_LogoOnly.png" },
    { name: "Wormhole", logo: "/Pic/STMY_LogoOnly.png" },
    { name: "Pyth", logo: "/Pic/STMY_LogoOnly.png" },
];

export function Partners() {
    return (
        <section className="py-20 border-y border-white/5 bg-ink-black-950">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-xl md:text-2xl font-bold mb-10 text-gray-500 uppercase tracking-widest">
                    Backed By the Best
                </h2>

                <div className="flex flex-wrap justify-center gap-12 md:gap-20 items-center opacity-70">
                    {PARTNERS.map((partner, index) => (
                        <div key={index} className="relative w-32 h-12 grayscale hover:grayscale-0 transition-all duration-300 opacity-50 hover:opacity-100 cursor-pointer">
                            {/* Using LogoOnly as placeholder, effectively just showing the icon for now */}
                            <Image
                                src={partner.logo}
                                alt={partner.name}
                                fill
                                className="object-contain"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
