"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Send, X, RotateCcw } from "lucide-react";
import dynamic from "next/dynamic";
import { useProfile } from "@/lib/profile";

const Markdown = dynamic(() => import("react-markdown"));
const drills = [
  ["How can I improve my handle?", "Start in a low stance. Dribble for 20 seconds with each hand, then do 10 slow crossovers. Keep your eyes on a spot across the court. Repeat three times."],
  ["Give me a shooting drill", "Start a step from the hoop. Make five shots from the left, five from the middle and five from the right. Hold your follow-through until the ball lands. Move back one step and repeat."],
  ["How do I practice passing alone?", "Pick a target at chest height on a clear wall. From three steps away, throw 10 chest passes, then 10 bounce passes. Count how often you hit the target."],
];

export function Sprite() {
  return <svg aria-hidden="true" viewBox="0 0 100 128" className="sprite h-full overflow-visible">
    <ellipse cx="48" cy="121" rx="29" ry="5" fill="#000" opacity=".55"/>
    <g stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none">
      <path d="M47 59V90L31 114H22M47 90L65 114H75M46 69L24 78L32 88"/>
      <path className="wave" d="M49 69L73 77L88 55M88 55l-2-6m2 6 6-2"/>
    </g>
    <g className="head" stroke="#22150f" strokeWidth="3" fill="none">
      <circle cx="46" cy="35" r="33" fill="#ff8222" stroke="white" strokeWidth="4"/>
      <path d="M15 29Q46 11 77 29M46 4V20M19 17Q33 32 19 51M73 17Q59 32 73 51M46 56V66"/>
      <path className="eyes" d="M35 32v6m22-6v6" strokeWidth="6" strokeLinecap="round"/>
      <path d="M36 46Q46 59 56 46Z" fill="white"/>
    </g>
  </svg>;
}

type Message = { role: "user" | "model"; text: string };

export default function Bounce() {
  const path = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const { level, position } = useProfile();
  useEffect(() => {
    if (path === "/ask-ai") dialog.current?.showModal();
    else dialog.current?.close();
  }, [path]);
  useEffect(() => {
    if (!log.current) return;
    if (messages.at(-1)?.role === "model" && !busy && !error) {
      log.current.lastElementChild?.scrollIntoView({ block: "start" });
    } else {
      log.current.scrollTop = log.current.scrollHeight;
    }
  }, [messages, busy, error]);

  async function send(text: string) {
    if (busy || !text.trim()) return;
    const next: Message[] = [...messages, { role: "user", text: text.trim() }];
    setMessages(next);
    setInput("");
    setError("");
    setBusy(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ level, position, contents: next.slice(-13).map(m => ({ role: m.role, parts: [{ text: m.text }] })) }),
        signal: AbortSignal.timeout(28000),
      });
      if (!response.ok) throw new Error();
      const { answer } = await response.json();
      if (!answer) throw new Error();
      setMessages([...next, { role: "model", text: answer }]);
    } catch {
      const drill = drills.find(([q]) => q === text);
      if (drill) setMessages([...next, { role: "model", text: "**Offline drill**\n\n" + drill[1] }]);
      else {
        setMessages(messages);
        setInput(text);
        setError("Live chat is unavailable. Retry your question or choose a built-in drill.");
      }
    } finally { setBusy(false); }
  }

  if (path === "/minigame") return null;
  return <>
    <button aria-label="Chat with Bounce, your AI basketball coach" aria-haspopup="dialog"
      className="fixed bottom-3 right-3 z-40 flex items-center drop-shadow-lg sm:right-6 sm:bottom-6 motion-safe:transition-transform hover:scale-105"
      onClick={() => { dialog.current?.showModal(); if (log.current) log.current.scrollTop = log.current.scrollHeight; }}>
      <span className="hidden sm:block rounded-2xl rounded-br-none bg-white px-4 py-2 text-sm font-bold text-black">Ask Bounce</span>
      <span className="h-16 sm:h-24"><Sprite /></span>
    </button>
    <dialog ref={dialog} aria-label="Bounce basketball coach" className="coach fixed inset-auto bottom-2 right-2 m-0 overflow-hidden rounded-3xl border border-white/15 bg-[#11141b] text-white shadow-2xl backdrop:bg-black/50 sm:bottom-6 sm:right-6">
      <header className="flex items-center gap-3 border-b border-white/10 bg-gradient-to-r from-orange-950 to-transparent p-4">
        <div className="h-14"><Sprite /></div>
        <div className="flex-1"><h2 className="text-3xl leading-none">Bounce</h2><p className="text-xs text-orange-200">AI basketball coach</p></div>
        <button aria-label="Clear conversation" disabled={busy} className="p-2" onClick={() => { setMessages([]); setInput(""); setError(""); }}><RotateCcw size={18}/></button>
        <button aria-label="Close coach" className="p-2" onClick={() => dialog.current?.close()}><X/></button>
      </header>
      <div ref={log} role="log" className="flex-1 overflow-y-auto overscroll-contain p-5 space-y-4 text-sm leading-relaxed">
        {!messages.length && <p className="text-lg">Hey, I’m Bounce! What do you want to work on today?</p>}
        {messages.map((m,i) => m.role === "user" ?
          <p key={i} className="ml-auto w-fit max-w-[90%] break-words rounded-2xl rounded-br-none bg-orange-400 px-4 py-2 text-black">{m.text}</p> :
          <div key={i} className="coach-answer break-words"><Markdown skipHtml components={{img: () => null}}>{m.text}</Markdown></div>)}
        {busy && <p className="animate-pulse text-orange-300">Thinking…</p>}
        {error && <p role="alert" className="text-orange-300">{error}</p>}
        {(!messages.length || error) && drills.map(([q]) => <button key={q} className="block rounded-xl border border-white/20 px-3 py-2 text-left hover:border-primary" onClick={() => send(q)}>{q}</button>)}
      </div>
      <form className="flex gap-2 border-t border-white/10 p-3" onSubmit={e => { e.preventDefault(); send(input); }}>
        <input aria-label="Basketball question" maxLength={1500} placeholder="Ask about basketball…" className="min-w-0 flex-1 rounded-xl bg-white/5 px-3" value={input} onChange={e => setInput(e.target.value)} readOnly={busy}/>
        <button aria-label="Send question" disabled={busy || !input.trim()} className="rounded-xl bg-primary p-3 text-black disabled:opacity-50"><Send size={20}/></button>
      </form>
    </dialog>
  </>;
}
