"use client";

import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import Image from "next/image";
import portrait from "@/assets/story/ryan.jpg";
import drive from "@/assets/story/bbal1.jpg";
import dribble from "@/assets/story/bbal2.jpg";
import shot from "@/assets/story/shot.png";
import team from "@/assets/story/team.png";
import champions from "@/assets/story/champions.png";

import { Heart, Star, Shield, Flame, ArrowRight } from "lucide-react";
import Link from "next/link";

const timelineEvents = [
  {
    year: "Before basketball",
    title: "The back of the room",
    content: "I liked sitting in the back because there was less chance someone would call on me. Even when I had something to say, I’d usually wait for someone else to say it first.",
    icon: Shield,
  },
  {
    year: "At the court",
    title: "A friend got me to go",
    content: "One afternoon a friend took me to a local court. I could barely dribble. Trying to do that and keep track of where everyone else was going at the same time seemed ridiculous.",
    icon: Star,
  },
  {
    year: "Getting picked last",
    title: "I knew why, but it still stung",
    content: "I missed a lot of shots and had trouble keeping up. I understood why people picked other players first. It was still awkward standing there waiting for somebody to take me.",
    icon: Flame,
  },
  {
    year: "Playing together",
    title: "It was easier to talk during a game",
    content: "There’s something convenient about basketball when you’re shy. You already have something to talk about. You can ask for the ball or tell a teammate who you’re guarding. I got used to speaking up that way, and eventually it felt a little easier away from the court, too.",
    icon: Heart,
  },
  {
    year: "Today",
    title: "Why I made HoopsDrive",
    content: "I kept thinking about how many things you’re expected to know when you join a game. Where do you stand? When should you pass? I wanted a place where someone could look up those questions before heading out to play.",
    icon: ArrowRight,
  },
];

const MyStory = () => {
  return (
    <Layout>
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-6 pt-24 md:grid-cols-2">
        <Image src={portrait} alt="Black and white portrait of Ryan Ruedas" loading="eager" sizes="(min-width:768px) 500px, 95vw" className="aspect-[5/4] w-full rounded-xl object-cover object-[center_24%] md:order-last md:aspect-[4/5]" />
        <div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-2xl"
          >
            <span className="text-xs font-body font-semibold uppercase tracking-widest text-primary">By Ryan Ruedas</span>
            <h1 className="font-display text-5xl md:text-7xl text-foreground mt-3 leading-none">
              HOW I GOT INTO <span className="text-gradient-orange">BASKETBALL</span>
            </h1>
            <p className="mt-6 text-lg text-zinc-300 font-body leading-relaxed max-w-lg">
              I’m Ryan Ruedas. I used to get nervous about speaking up in a room full of people. Then a friend got me to play a game where I had to ask people to pass me the ball.</p>
          </motion.div>
        </div>
      </section>
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl">What kept me <span className="text-gradient-orange">coming back</span></h2>
          </AnimatedSection>

          <div className="mx-auto mb-16 grid max-w-4xl grid-cols-3 gap-2 sm:gap-5">
            {[
              { src: dribble, alt: "Dribbling through cones" },
              { src: drive, alt: "Gathering the ball on a drive" },
              { src: shot, alt: "Setting up a shot" },
            ].map(({ src, alt }) => (
              <a key={src.src} href={src.src} className="overflow-hidden rounded-lg">
                <Image src={src} alt={alt} sizes="(min-width:960px) 290px, 32vw" className="aspect-[3/5] w-full object-cover motion-safe:transition-transform motion-safe:hover:scale-105" />
              </a>
            ))}
          </div>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

            {timelineEvents.map((event, i) => (
              <AnimatedSection
                key={event.year}
                delay={i * 0.15}
                direction={i % 2 === 0 ? "left" : "right"}
                className="mb-12 last:mb-0"
              >
                <div className={`relative flex flex-col md:flex-row items-start gap-6 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <span className="text-xs font-body font-semibold uppercase tracking-widest text-primary">{event.year}</span>
                    <h3 className="font-display text-2xl text-foreground mt-2">{event.title}</h3>
                    <p className="mt-3 text-muted-foreground font-body text-sm leading-relaxed">{event.content}</p>
                  </div>

                  <motion.div
                    whileInView={{ scale: [0, 1.2, 1] }}
                    viewport={{ once: true }}
                    className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center z-10"
                  >
                    <event.icon size={14} className="text-primary" />
                  </motion.div>

                  <div className="hidden md:block md:w-1/2" />
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-5">
        <h2 className="mb-6 font-display text-4xl">Next Level Basketball <span className="text-primary">· SPBL U16</span></h2>
        <Image src={team} alt="Players and coaches together at the SPBL awards ceremony" className="mb-6 w-full rounded-xl" />
        <div>
          <div className="grid items-stretch overflow-hidden rounded-xl bg-card md:grid-cols-2">
            <Image src={champions} alt="Saigon Premier Basketball League U16 boys champions, Next Level Basketball" className="h-full w-full object-contain" />
            <div className="bg-card p-8 lg:p-12 flex flex-col justify-center">
              <AnimatedSection>
                <h3 className="font-display text-3xl text-foreground">If you’re new to the game</h3>
                <p className="mt-4 text-muted-foreground font-body leading-relaxed">
                  If a friend asks you to play, tell them you’re still learning. Ask them to show you where to go when you don’t have the ball. That’s most of the game, anyway.</p>
                <p className="mt-4 text-muted-foreground font-body leading-relaxed">
                  And if you’re the one bringing a friend along, pass them the ball again after they miss. I know how much that matters.</p>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <AnimatedSection>
            <h2 className="font-display text-4xl md:text-5xl text-foreground">
              Want to work on <span className="text-gradient-orange">the basics?</span>
            </h2>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block">
                <Link
                  href="/learn"
                  className="px-8 py-3.5 rounded-lg bg-primary text-primary-foreground font-body font-semibold text-sm uppercase tracking-wider glow-orange inline-block"
                >
                  Start Learning Basketball
                </Link>
              </motion.div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default MyStory;
