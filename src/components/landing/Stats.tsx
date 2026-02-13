
"use client";

import { motion } from "framer-motion";

const stats = [
    { label: "Members", value: "500+" },
    { label: "Events Hosted", value: "40+" },
    { label: "Projects Built", value: "25+" },
    { label: "Bounties Won", value: "$50K+" },
];

export function Stats() {
    return (
        <section className="py-20 border-y border-white/5 bg-black/30">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="space-y-2"
                        >
                            <h3 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">
                                {stat.value}
                            </h3>
                            <p className="text-gray-400 font-medium tracking-wide text-sm uppercase">
                                {stat.label}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
