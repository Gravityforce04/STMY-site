
import { MembersBrowser } from "@/components/members/MembersBrowser";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Members | Superteam Malaysia",
    description: "Discover the best Solana builders, designers, and creators in Malaysia.",
};

export default function MembersPage() {
    return (
        <div className="container mx-auto px-4 py-12 min-h-screen">
            <div className="max-w-4xl mx-auto mb-12 text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Meet the Builders</h1>
                <p className="text-gray-400 text-lg">
                    Discover the talent building the future of Solana in Malaysia.
                </p>
            </div>

            <MembersBrowser />
        </div>
    );
}
