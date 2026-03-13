export default function AdminDashboardPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-white">Dashboard Overview</h1>
            <p className="text-ink-black-300">
                Welcome to the Superteam Malaysia Admin Panel. 
                Use the sidebar to manage Members, Events, and Partners directly in the database.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mt-8">
                {/* Placeholder Stat Cards */}
                <div className="p-6 bg-ink-black-900 border border-white/10 rounded-xl">
                    <h3 className="text-sm font-medium text-ink-black-400 uppercase tracking-wider mb-2">Manage Members</h3>
                    <p className="text-sm text-gray-400">Add or edit community members and control who is featured on the landing page.</p>
                </div>
                <div className="p-6 bg-ink-black-900 border border-white/10 rounded-xl">
                    <h3 className="text-sm font-medium text-ink-black-400 uppercase tracking-wider mb-2">Manage Events</h3>
                    <p className="text-sm text-gray-400">Update upcoming Luma links and keep records of past ecosystem events.</p>
                </div>
                <div className="p-6 bg-ink-black-900 border border-white/10 rounded-xl">
                    <h3 className="text-sm font-medium text-ink-black-400 uppercase tracking-wider mb-2">Manage Partners</h3>
                    <p className="text-sm text-gray-400">Add logos and links for partners backing Superteam Malaysia.</p>
                </div>
            </div>
        </div>
    );
}
