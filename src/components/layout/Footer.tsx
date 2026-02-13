
import Link from "next/link";
import Image from "next/image";

export function Footer() {
    return (
        <footer className="bg-black border-t border-white/10 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <Image
                                src="/Pic/STMY_LogoOnly.png"
                                alt="Superteam Malaysia"
                                width={32}
                                height={32}
                                className="w-8 h-8"
                            />
                            <span className="font-bold text-lg text-white">Superteam MY</span>
                        </Link>
                        <p className="text-gray-400 text-sm">
                            Empowering builders, creators, and founders in the Malaysian Solana ecosystem.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Explore</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link href="/members" className="hover:text-orange-500 transition-colors">Members</Link></li>
                            <li><Link href="/events" className="hover:text-orange-500 transition-colors">Events</Link></li>
                            <li><Link href="/mission" className="hover:text-orange-500 transition-colors">Mission</Link></li>
                            <li><Link href="/opportunities" className="hover:text-orange-500 transition-colors">Opportunities</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Connect</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="https://twitter.com/SuperteamMY" target="_blank" rel="noopener noreferrer" className="hover:text-orange-500 transition-colors">Twitter / X</a></li>
                            <li><a href="https://t.me/superteammy" target="_blank" rel="noopener noreferrer" className="hover:text-orange-500 transition-colors">Telegram</a></li>
                            <li><a href="https://discord.gg/superteam" target="_blank" rel="noopener noreferrer" className="hover:text-orange-500 transition-colors">Discord</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4">Global</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="https://superteam.fun" target="_blank" rel="noopener noreferrer" className="hover:text-orange-500 transition-colors">Superteam Global</a></li>
                            <li><a href="https://solana.com" target="_blank" rel="noopener noreferrer" className="hover:text-orange-500 transition-colors">Solana.com</a></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/5 text-center text-gray-500 text-sm">
                    &copy; {new Date().getFullYear()} Superteam Malaysia. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
