"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Shirt } from "lucide-react";
import Layout from "@/components/Layout";
import { defaults, levels, positions, saveProfile, useProfile, type Profile } from "@/lib/profile";

const jerseys = {
  Blaze: ["#da4307", "#ffd078"],
  Ocean: ["#1051bd", "#6feaff"],
  Royal: ["#6424ba", "#ffd34b"],
  Mint: ["#006652", "#8effce"],
  Heat: ["#bb1336", "#ffa7af"],
  Night: ["#171e31", "#b6c9ff"],
};

const field = "mt-2 w-full rounded-lg border bg-background px-3 py-3 text-base focus:outline-primary";

export default function ProfilePage() {
  const saved = useProfile();
  const [draft, setDraft] = useState<Profile | null>(null);
  const [status, setStatus] = useState("");
  const player = draft ?? saved;
  const [base, trim] = jerseys[player.jersey];
  function edit(change: Partial<Profile>) {
    setStatus("");
    setDraft({ ...player, ...change });
  }

  return (
    <Layout>
      <div className="bg-[radial-gradient(ellipse_at_12%_35%,#54240966,transparent_52%),radial-gradient(ellipse_at_90%_60%,#11296255,transparent_52%)]">
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-24 md:pt-28">
        <h1 className="font-display text-6xl md:text-7xl">My <span className="text-gradient-orange">Profile</span></h1>
        <p className="mt-2 text-zinc-300">Build your player card and choose which lessons you see first.</p>
        <div className="mt-7 grid items-start gap-7 md:grid-cols-[5fr_6fr]">
          <aside className="min-w-0">
            <div className="relative isolate flex aspect-[4/5] max-h-[590px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/20 bg-black p-5 shadow-2xl md:p-7">
              <div className="absolute inset-0 -z-10" style={{ background: `radial-gradient(ellipse at 50% 37%, ${base}, #080c18 75%)` }} />
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em]"><Shirt size={18} color={trim} /> HoopsDrive</div>
              <svg viewBox="0 0 300 330" className="min-h-0 flex-1 py-3 drop-shadow-xl" role="img" aria-label={`${player.jersey} jersey number ${player.number || "00"}`}>
                <defs>
                  <linearGradient id="folds">
                    <stop stopOpacity=".4"/><stop offset=".22" stopColor="white" stopOpacity=".12"/>
                    <stop offset=".52" stopOpacity="0"/><stop offset=".85" stopOpacity=".24"/><stop offset="1" stopColor="white" stopOpacity=".1"/>
                  </linearGradient>
                  <path id="uniform" d="M54 22 107 6 Q150 45 193 6 L246 22 Q232 105 280 119 L276 312 Q150 335 24 312 L20 119 Q68 105 54 22Z"/>
                </defs>
                <use href="#uniform" fill={base} stroke={trim} strokeWidth="6"/>
                <path d="M32 131 37 300 M268 131 263 300 M26 300 Q150 322 274 300" stroke={trim} strokeWidth="5" fill="none"/>
                <use href="#uniform" fill="url(#folds)"/>
                <g textAnchor="middle" fill="white" className="font-display">
                  <text x="150" y="106" fontSize="32" letterSpacing="2" textLength={player.name.trim().length > 9 ? 190 : undefined} lengthAdjust="spacingAndGlyphs">{player.name.trim() || "HoopsDrive"}</text>
                  <text x="150" y="255" fontSize="170" stroke="#080c18" strokeWidth="3">{player.number || "00"}</text>
                </g>
              </svg>
              <div className="border-l-4 pl-4" style={{ borderColor: trim }}>
                <h2 className="break-words font-display text-4xl leading-none text-white lg:text-5xl">{player.name.trim() || "Your name"}</h2>
                <p className="mt-2 text-sm font-semibold text-white">{player.position === "Undecided" ? "Position undecided" : player.position} <span className="mx-1 text-primary">/</span> {player.level === "all" ? "All levels" : player.level}</p>
              </div>
            </div>
            <div className="mt-5 flex justify-between gap-2 text-sm font-semibold">
              {["Learn", "Training"].map(label => (
                <Link key={label} className="flex items-center gap-1 hover:text-primary" href={`/${label.toLowerCase()}`}>{label} <ArrowUpRight size={16} /></Link>
              ))}
            </div>
          </aside>
          <form className="min-w-0 space-y-5 rounded-2xl border border-white/10 bg-gradient-to-br from-slate-800 to-card p-5 text-sm md:p-8" onSubmit={event => {
            event.preventDefault();
            try {
              saveProfile({ ...player, name: player.name.trim() });
              setDraft(null);
              setStatus("Profile saved on this browser.");
            } catch {
              setStatus("Couldn’t save your profile. Check your browser storage settings.");
            }
          }}>
            <fieldset>
              <legend className="mb-3 font-display text-2xl tracking-wide">Jersey colors</legend>
              <div className="grid grid-cols-3 gap-3">
                {(Object.keys(jerseys) as Profile["jersey"][]).map(key => (
                  <label key={key} className="relative isolate flex h-16 cursor-pointer items-end overflow-hidden rounded-xl border-2 border-transparent p-2 font-semibold text-white hover:border-white/50 has-[:checked]:border-primary focus-within:ring-2">
                    <input type="radio" className="sr-only" name="jersey" checked={player.jersey === key} onChange={() => edit({ jersey: key })} />
                    <span className="absolute inset-0 -z-10" style={{ background: `linear-gradient(115deg, transparent 62%, ${jerseys[key][1]} 62% 70%, transparent 70% 74%, ${jerseys[key][1]} 74% 77%, transparent 77%), ${jerseys[key][0]}` }} />
                    <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black to-transparent" />
                    {key}
                    {player.jersey === key && <Check size={19} className="absolute right-1 top-1 rounded-full bg-primary p-0.5 text-black" />}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="grid grid-cols-[minmax(0,1fr)_5rem] gap-4">
              <label>Display name<input className={field} placeholder="Your name" maxLength={32} value={player.name} onChange={e => edit({ name: e.target.value })} /></label>
              <label>Jersey #<input className={field} inputMode="numeric" placeholder="00" maxLength={2} value={player.number} onChange={e => edit({ number: e.target.value.replace(/\D/g, "") })} /></label>
            </div>
            <label className="block">Position
              <select className={field} value={player.position} onChange={e => edit({ position: e.target.value as Profile["position"] })}>
                {positions.map(position => <option key={position}>{position}</option>)}
              </select>
            </label>
            <fieldset>
              <legend>Skill level</legend>
              <p className="my-2 text-zinc-400">Sets the starting filter for Learn and Training.</p>
              <div className="grid grid-cols-2 gap-2">
                {levels.map(level => (
                  <label key={level} className="cursor-pointer rounded-lg border py-3 text-center has-[:checked]:border-primary has-[:checked]:bg-primary/10 has-[:checked]:text-primary focus-within:ring-2">
                    <input className="sr-only" type="radio" name="level" checked={player.level === level} onChange={() => edit({ level })} />
                    {level === "all" ? "All levels" : level}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="flex items-center justify-between gap-3">
              <button className="rounded-lg bg-gradient-to-r from-orange-500 to-amber-400 px-5 py-3 font-bold text-black hover:brightness-110">Save profile</button>
              <button type="button" className="text-zinc-300 hover:underline" onClick={() => edit(defaults)}>Reset to defaults</button>
            </div>
            <p role="status" className="text-zinc-300">{status || (draft ? "Unsaved changes" : "Your profile stays in this browser.")}</p>
          </form>
        </div>
      </section>
      </div>
    </Layout>
  );
}
