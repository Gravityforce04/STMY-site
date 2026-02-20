
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQS = [
    {
        question: "What is Superteam Malaysia?",
        answer: "Superteam Malaysia is the local chapter of the global Superteam DAO. We help developers, creatives, and founders in Malaysia build on Solana through grants, bounties, and mentorship."
    },
    {
        question: "How do I join?",
        answer: "The best way is to join our Telegram community and introduce yourself! From there, you can start picking up bounties on Superteam Earn or attend our local meetups."
    },
    {
        question: "Do I need to be a developer?",
        answer: "No! Superteam supports all kinds of talent including designers, content creators, business developers, and community managers. If you can add value, there's a place for you."
    },
    {
        question: "How can I get funding for my project?",
        answer: "We offer micro-grants for hackathons and early-stage ideas. For larger funding, we can guide you to Solana Foundation grants or VC introductions."
    }
];

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className="py-24 bg-white/5">
            <div className="container mx-auto px-4 max-w-3xl">
                <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">Frequently Asked Questions</h2>

                <div className="space-y-4">
                    {FAQS.map((faq, index) => (
                        <div key={index} className="border border-white/10 rounded-lg overflow-hidden bg-ink-black-900/40">
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
                            >
                                <span className="font-semibold text-lg">{faq.question}</span>
                                <ChevronDown
                                    className={`transition-transform duration-300 ${openIndex === index ? "rotate-180" : ""}`}
                                />
                            </button>

                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="p-6 pt-0 text-ink-black-300 border-t border-white/5">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
