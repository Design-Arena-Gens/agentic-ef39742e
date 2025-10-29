"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

const vibes = [
  "radiant",
  "curious",
  "limitless",
  "playful",
  "unstoppable",
  "brilliant",
  "carefree",
];

const prompts = [
  "Ready for something amazing today?",
  "Your smile is totally contagious.",
  "Let’s make this moment unforgettable.",
  "I saved the brightest hello just for you.",
  "See the sparkle? That was all you.",
];

const sparkNotes = [
  {
    title: "Start a vibe",
    detail: "Spin the mood dial and watch the greeting instantly adapt.",
  },
  {
    title: "Make it personal",
    detail: "Drop a name or nickname for a custom shoutout in seconds.",
  },
  {
    title: "Share the joy",
    detail:
      "Copy the message with a tap and paste it wherever a little sunshine is needed.",
  },
];

const shoutouts = [
  { time: "08:45", note: "Maya dropped a breezy hi to her project squad." },
  {
    time: "09:12",
    note: "Ezra pinged a friend with a glittery morning update.",
  },
  { time: "10:03", note: "Rin lit up the team chat with an upbeat hello." },
  {
    time: "11:27",
    note: "Sasha surprised their mentor with a bright lunchtime hi.",
  },
];

function buildGreeting(name: string, vibe: string, prompt: string) {
  const trimmed = name.trim();
  const friendlyName = trimmed ? ` ${trimmed}` : "";
  return `Hii${friendlyName}! I’m feeling incredibly ${vibe} today. ${prompt}`;
}

export default function Home() {
  const [heroMoodIndex, setHeroMoodIndex] = useState(0);
  const [vibeIndex, setVibeIndex] = useState(2);
  const [promptIndex, setPromptIndex] = useState(0);
  const [name, setName] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeroMoodIndex((current) => (current + 1) % vibes.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  const greeting = useMemo(
    () => buildGreeting(name, vibes[vibeIndex], prompts[promptIndex]),
    [name, promptIndex, vibeIndex],
  );

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(greeting);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }, [greeting]);

  const cyclePrompt = useCallback(() => {
    setPromptIndex((current) => (current + 1) % prompts.length);
  }, []);

  const cycleVibe = useCallback(() => {
    setVibeIndex((current) => (current + 1) % vibes.length);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.25),transparent_55%),radial-gradient(circle_at_bottom,_rgba(236,72,153,0.2),transparent_60%),radial-gradient(circle_at_left,_rgba(16,185,129,0.18),transparent_55%)]"
      />
      <div className="absolute inset-x-0 top-0 flex h-64 justify-center blur-3xl">
        <div className="h-64 w-96 bg-gradient-to-br from-sky-500/30 via-emerald-400/20 to-purple-500/30" />
      </div>

      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-16 px-6 py-20 lg:px-12">
        <header className="flex flex-col gap-4 text-center lg:text-left">
          <span className="mx-auto w-fit rounded-full border border-white/20 px-4 py-1 text-sm uppercase tracking-[0.25em] text-slate-200/80 lg:mx-0">
            Hii there 👋
          </span>
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Craft the perfect hi in a{" "}
            <span className="bg-gradient-to-r from-sky-300 via-emerald-300 to-purple-400 bg-clip-text text-transparent">
              {vibes[heroMoodIndex]}
            </span>{" "}
            instant.
          </h1>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-slate-300 sm:text-xl">
            A tiny playground for bright hellos. Tune the vibe, add a name, and
            copy a ready-to-send greeting that sparkles just enough to make
            someone grin.
          </p>
        </header>

        <section className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/10 shadow-[0_40px_80px_-40px_rgba(59,130,246,0.6)] backdrop-blur-xl">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-slate-900/10 to-white/5" />
            <div className="relative flex flex-col gap-6 p-8 sm:p-10">
              <div className="flex flex-col gap-3">
                <span className="text-sm uppercase tracking-[0.4em] text-slate-200/90">
                  Hi generator
                </span>
                <h2 className="text-2xl font-semibold text-white sm:text-3xl">
                  Personalize your hello
                </h2>
              </div>

              <label className="flex flex-col gap-2 text-left text-sm text-slate-200/90">
                Add a name (optional)
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="bestie, teammate, world..."
                  className="rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-base text-white outline-none transition focus:border-white/60 focus:ring-2 focus:ring-sky-400/40"
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={cycleVibe}
                  className="group flex items-center justify-between rounded-2xl border border-white/20 bg-slate-900/60 px-4 py-3 text-left transition hover:border-sky-300/60 hover:bg-slate-900/80"
                >
                  <div className="flex flex-col">
                    <span className="text-xs uppercase tracking-[0.3em] text-slate-300/80">
                      vibe
                    </span>
                    <span className="text-lg font-semibold text-sky-200">
                      {vibes[vibeIndex]}
                    </span>
                  </div>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-200/80 transition group-hover:border-sky-400/40 group-hover:text-sky-200">
                    shuffle
                  </span>
                </button>

                <button
                  type="button"
                  onClick={cyclePrompt}
                  className="group flex items-center justify-between rounded-2xl border border-white/20 bg-slate-900/60 px-4 py-3 text-left transition hover:border-purple-300/60 hover:bg-slate-900/80"
                >
                  <div className="flex flex-col">
                    <span className="text-xs uppercase tracking-[0.3em] text-slate-300/80">
                      finisher
                    </span>
                    <span className="text-lg font-semibold text-purple-200">
                      prompt {promptIndex + 1}
                    </span>
                  </div>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-200/80 transition group-hover:border-purple-400/40 group-hover:text-purple-200">
                    remix
                  </span>
                </button>
              </div>

              <div className="rounded-2xl border border-white/15 bg-slate-900/65 px-5 py-6 text-left shadow-inner">
                <p className="text-pretty text-xl font-medium leading-relaxed text-slate-100">
                  {greeting}
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-400 to-emerald-400 px-5 py-3 text-base font-semibold text-slate-950 transition hover:from-sky-300 hover:to-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-200"
              >
                {copied ? "Copied ✨" : "Copy this hi"}
              </button>
            </div>
          </div>

          <aside className="flex flex-col gap-6">
            <div className="rounded-3xl border border-white/15 bg-white/5 p-8 backdrop-blur-md">
              <h3 className="text-xl font-semibold text-white">
                How to send a hi that sticks
              </h3>
              <ul className="mt-5 space-y-4">
                {sparkNotes.map((item) => (
                  <li key={item.title}>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-200/80">
                      {item.title}
                    </p>
                    <p className="mt-1 text-base text-slate-200/90">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-white/15 bg-slate-900/70 p-8 backdrop-blur-md">
              <h3 className="text-xl font-semibold text-white">
                Live shoutouts
              </h3>
              <p className="mt-2 text-sm text-slate-300/90">
                A peek at who just said hi moments ago.
              </p>
              <div className="mt-6 space-y-4">
                {shoutouts.map((entry) => (
                  <div
                    key={`${entry.time}-${entry.note}`}
                    className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                  >
                    <span className="mt-0.5 text-xs font-semibold uppercase tracking-[0.3em] text-sky-200">
                      {entry.time}
                    </span>
                    <p className="text-sm text-slate-200">{entry.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </section>

        <footer className="rounded-3xl border border-white/10 bg-white/5 px-6 py-5 text-center text-sm text-slate-300 backdrop-blur-md sm:text-base">
          You just turned a simple “Hii” into something memorable. Keep the vibe
          going wherever you head next.
        </footer>
      </main>
    </div>
  );
}
