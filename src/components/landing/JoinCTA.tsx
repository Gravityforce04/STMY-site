
"use client";

import { Button } from "@/components/ui/button";

export function JoinCTA() {
    return (
        <section className="py-32 relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-solana-green/20 to-solana-purple/20 z-0" />

            <div className="container mx-auto px-4 relative z-10 text-center">
                <h2 className="text-4xl md:text-6xl font-bold mb-6">Ready to Build Your Future?</h2>
                <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                    Join hundreds of Malaysian builders shipping on Solana. Your journey starts here.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size="lg" variant="gradient" asChild className="text-lg px-8 py-6 h-auto">
                        <a href="https://t.me/superteammy" target="_blank" rel="noopener noreferrer">
                            Join Telegram Community
                        </a>
                    </Button>
                    <Button size="lg" variant="outline" asChild className="text-lg px-8 py-6 h-auto bg-black border-white/20 hover:bg-white/10">
                        <a href="https://discord.gg/superteam" target="_blank" rel="noopener noreferrer">
                            Join Discord
                        </a>
                    </Button>
                </div>
            </div>
        </section>
    );
}
