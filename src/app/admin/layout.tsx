import Link from "next/link";
import { LayoutDashboard, Users, Calendar, Handshake } from "lucide-react";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-background flex">
            {/* Sidebar */}
            <aside className="w-64 bg-ink-black-900 border-r border-white/10 flex flex-col">
                <div className="h-16 flex items-center px-6 border-b border-white/10">
                    <span className="font-bold text-xl text-white">Admin Panel</span>
                </div>
                
                <nav className="flex-1 py-6 px-4 space-y-2">
                    <Link href="/admin/dashboard" className="flex items-center gap-3 px-3 py-2 text-ink-black-300 hover:text-white hover:bg-white/5 rounded-md transition-colors">
                        <LayoutDashboard size={20} />
                        Overview
                    </Link>
                    <Link href="/admin/members" className="flex items-center gap-3 px-3 py-2 text-ink-black-300 hover:text-white hover:bg-white/5 rounded-md transition-colors">
                        <Users size={20} />
                        Members
                    </Link>
                    <Link href="/admin/events" className="flex items-center gap-3 px-3 py-2 text-ink-black-300 hover:text-white hover:bg-white/5 rounded-md transition-colors">
                        <Calendar size={20} />
                        Events
                    </Link>
                    <Link href="/admin/partners" className="flex items-center gap-3 px-3 py-2 text-ink-black-300 hover:text-white hover:bg-white/5 rounded-md transition-colors">
                        <Handshake size={20} />
                        Partners
                    </Link>
                </nav>

                <div className="p-4 border-t border-white/10">
                    <form action="/auth/logout" method="post">
                        <button type="submit" className="w-full text-left px-3 py-2 text-sm text-red-400 hover:bg-white/5 rounded-md transition-colors">
                            Sign Out
                        </button>
                    </form>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col">
                {/* Top Header Placeholder */}
                <header className="h-16 flex items-center justify-between px-8 border-b border-white/10 bg-ink-black-950">
                    <div className="text-sm text-ink-black-300">
                        Managing Superteam MY Database
                    </div>
                </header>
                
                <div className="flex-1 p-8 overflow-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
