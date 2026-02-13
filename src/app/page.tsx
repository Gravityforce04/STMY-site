
import { Hero } from "@/components/landing/Hero";
import { Mission } from "@/components/landing/Mission";
import { Stats } from "@/components/landing/Stats";
import { Events } from "@/components/landing/Events";
import { MemberSpotlight } from "@/components/landing/MemberSpotlight";
import { Partners } from "@/components/landing/Partners";
import { Community } from "@/components/landing/Community";
import { FAQ } from "@/components/landing/FAQ";
import { JoinCTA } from "@/components/landing/JoinCTA";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <section id="partners"><Partners /></section>
      <section id="stats"><Stats /></section>
      <section id="mission"><Mission /></section>
      <section id="events"><Events /></section>
      <section id="members"><MemberSpotlight /></section>
      <Community />
      <FAQ />
      <JoinCTA />
    </div>
  );
}
