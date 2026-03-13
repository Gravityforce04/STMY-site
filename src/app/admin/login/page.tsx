import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function LoginPage({
    searchParams,
}: {
    searchParams: { error: string }
}) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4">
            <div className="w-full max-w-md p-8 space-y-8 bg-ink-black-900 border border-white/10 rounded-2xl shadow-xl">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-white tracking-tight">Admin Login</h2>
                    <p className="mt-2 text-sm text-ink-black-300">Sign in to manage Superteam MY content</p>
                </div>

                <form className="space-y-6" action="/auth/login" method="post">
                    {searchParams?.error && (
                        <div className="p-3 text-sm text-red-500 bg-red-500/10 border border-red-500/20 rounded-md text-center">
                            {searchParams.error}
                        </div>
                    )}
                    
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-gray-300">Email Address</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                required
                                className="bg-black/50 border-white/10 text-white focus:border-solana-purple"
                                placeholder="admin@superteam.fun"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password" className="text-gray-300">Password</Label>
                            <Input
                                id="password"
                                name="password"
                                type="password"
                                required
                                className="bg-black/50 border-white/10 text-white focus:border-solana-purple"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <Button type="submit" variant="gradient" className="w-full h-12 text-black font-semibold text-lg hover:opacity-90">
                        Sign In
                    </Button>
                </form>
            </div>
        </div>
    )
}
