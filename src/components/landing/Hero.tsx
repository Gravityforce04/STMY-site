
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";

export function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-16">
            {/* Background Elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-superteam-purple/20 rounded-full blur-[120px]" />
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-superteam-orange/10 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-4 z-10 grid lg:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-left"
                >
                    <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-orange-500/30 bg-orange-500/10 backdrop-blur-sm">
                        <span className="text-sm font-medium text-orange-400">🇲🇾 The Heart of Solana in Malaysia</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
                        Build. Ship. <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-purple-600">Earn.</span>
                    </h1>

                    <p className="text-lg md:text-xl text-ink-black-200 mb-8 max-w-lg leading-relaxed">
                        Join the premier community of developers, creatives, and founders shaping the future of Web3 in Malaysia.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <Button size="lg" variant="gradient" asChild className="shadow-lg shadow-orange-500/20">
                            <a href="https://t.me/superteammy" target="_blank" rel="noopener noreferrer">Join Community</a>
                        </Button>
                        <Button size="lg" variant="outline" asChild className="bg-white/5 border-white/10 hover:bg-white/10">
                            <a href="#mission">Start Your Journey</a>
                        </Button>
                    </div>
                </motion.div>

                {/* Visual Content */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative flex justify-center lg:justify-end"
                >
                    <div className="relative w-full max-w-[500px] aspect-square">
                        {/* Blob effect behind image */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 to-purple-600/20 rounded-full blur-3xl animate-pulse" />

                        <Image
                            src="/Pic/STMY_LogoOnly.png"
                            alt="Superteam Malaysia Community"
                            fill
                            className="object-contain drop-shadow-2xl relative z-10"
                            priority
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
