"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Gamepad2 } from "lucide-react";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import hero from "@/assets/hero-basketball.jpg";
import dunk from "@/assets/player-dunk.jpg";
import court from "@/assets/court-overhead.jpg";
import ball from "@/assets/basketball-closeup.jpg";
import ryan from "@/assets/story/bbal1.jpg";

const paths = [
  { title: "Learn", detail: "Rules, footwork & shooting", image: ball, href: "/learn" },
  { title: "Training", detail: "Strength, speed & recovery", image: dunk, href: "/training" },
  { title: "Minigame", detail: "Test your basketball IQ", image: court, href: "/minigame" },
];

export default function Home() {
  return <Layout>
    <section className="relative isolate overflow-hidden bg-[#020306]">
      <motion.div initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-y-0 left-0 -z-20 w-full md:left-[20%]">
        <Image src={hero} alt="A player dribbling under the lights at center court" fill preload sizes="100vw" className="object-cover object-[46%_center]"/>
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-black/20 to-black/50 md:bg-gradient-to-r md:from-[#030508] md:via-black/25 md:to-transparent"/>
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-background"/>
      <div className="mx-auto flex min-h-[82svh] max-w-7xl items-end px-6 pb-10 pt-56 md:min-h-[min(86vh,860px)] md:items-center md:py-32 lg:px-12">
        <motion.div initial={{ y: 28, opacity: 1 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .65 }}>
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[.24em]"><span className="h-0.5 w-10 bg-primary"/> HoopsDrive Basketball</p>
          <h1 className="mt-5 font-display text-[clamp(4rem,10vw,9.5rem)] leading-[.89] tracking-tight drop-shadow-lg">Own your<br/><span className="text-gradient-orange">game.</span></h1>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-zinc-200 md:text-lg">Learn the rules, sharpen your handle and build a practice routine that fits your game.</p>
          <div className="mt-7 flex flex-wrap gap-3 text-sm font-bold">
            <Link href="/learn" className="flex items-center gap-2 rounded-full bg-primary px-5 py-3.5 text-black transition hover:bg-orange-400 motion-safe:hover:-translate-y-1">Start learning <ArrowRight size={18}/></Link>
            <Link href="/minigame" className="flex items-center gap-2 rounded-full border border-white/30 bg-black/40 px-5 py-3.5 backdrop-blur transition hover:bg-white/20"><Gamepad2 size={20}/> Play game</Link>
          </div>
        </motion.div>
      </div>
    </section>
    <section className="mx-auto max-w-7xl px-6 py-12 lg:px-12">
      <h2 className="mb-6 text-5xl">Pick your <span className="text-primary">focus</span></h2>
      <div className="grid gap-5 md:grid-cols-3">
        {paths.map(({title,detail,image,href},i) => (
          <motion.div key={href} initial={{y:22}} whileInView={{y:0}} viewport={{once:true}} transition={{delay:i*.09,duration:.45}}>
            <Link href={href} className="group relative isolate flex aspect-[5/4] flex-col justify-end overflow-hidden rounded-2xl border border-white/10 p-6 hover:border-primary">
              <Image src={image} fill sizes="(min-width:768px) 33vw, 100vw" alt="" className="absolute -z-20 object-cover transition-transform duration-700 motion-safe:group-hover:scale-110"/>
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/30 to-transparent"/>
              <ArrowUpRight className="absolute right-4 top-4 rounded-full bg-black/60 p-2 transition-colors group-hover:bg-primary group-hover:text-black" size={40}/>
              <h3 className="text-4xl">{title}</h3><p className="text-sm text-zinc-200">{detail}</p>
            </Link>
          </motion.div>
        ))}
      </div>
      <div className="my-16 grid items-center overflow-hidden rounded-2xl bg-card md:grid-cols-2">
        <Image src={ryan} alt="Ryan driving to the basket" className="h-72 w-full object-cover object-[center_43%] md:h-96" sizes="(min-width:768px) 50vw,100vw"/>
        <div className="p-7 md:p-12">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">Behind HoopsDrive</p>
          <h2 className="mt-4 text-5xl">I’m Ryan Ruedas.</h2>
          <p className="my-5 leading-relaxed text-zinc-300">When I first played, keeping my dribble and looking up at the same time felt impossible. I built this site for anyone figuring that out too.</p>
          <Link className="inline-flex items-center gap-2 font-semibold hover:text-primary" href="/my-story">Read my story <ArrowRight size={18}/></Link>
        </div>
      </div>
    </section>
  </Layout>;
}
