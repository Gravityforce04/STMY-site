
"use client";

import { Tweet } from 'react-tweet';

const TWEET_IDS = [
    "1679883582531084289", // Example tweets (replace with real brand tweets later)
    "1755255424787431713",
    "1754884351638167895"
];

export function Community() {
    return (
        <section className="py-24 bg-dots-white/[0.2] relative">
            <div className="absolute inset-0 bg-ink-black-950 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Community Love</h2>
                    <p className="text-gray-400">See what the ecosystem says about us.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {TWEET_IDS.map((id) => (
                        <div key={id} className="flex justify-center">
                            <div className="w-full max-w-[350px] dark">
                                <Tweet id={id} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
