
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full z-50 bg-ink-black-950/80 backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex-shrink-0">
                        <Link href="/" className="flex items-center gap-2">
                            <Image
                                src="/Pic/STMY_LogoOnly.png"
                                alt="Superteam Malaysia"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                            />
                            <span className="font-bold text-xl tracking-tight text-white hidden sm:block">
                                Superteam MY
                            </span>
                        </Link>
                    </div>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            <Link href="/" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                Home
                            </Link>
                            <Link href="/members" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                Members
                            </Link>
                            <Link href="/#events" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                Events
                            </Link>
                            <Link href="/#mission" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                Mission
                            </Link>
                        </div>
                    </div>

                    <div className="hidden md:block">
                        <a
                            href="https://t.me/superteammy"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-solana-purple hover:bg-solana-purple/90 text-white px-4 py-2 rounded-full text-sm font-medium transition-all"
                        >
                            Join Community
                        </a>
                    </div>

                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden bg-black/95">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <Link href="/" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Home</Link>
                        <Link href="/members" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Members</Link>
                        <Link href="/#events" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Events</Link>
                        <Link href="/#mission" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Mission</Link>
                    </div>
                </div>
            )}
        </nav>
    );
}
