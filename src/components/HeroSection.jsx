import React from 'react';
import Spline from '@splinetool/react-spline';
import { Headphones, Play, Download } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative min-h-[80vh] w-full overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      <div className="absolute inset-0">
        <Spline
          scene="https://prod.spline.design/4JFCLsE5jz72cZzw/scene.splinecode"
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      {/* Subtle gradient overlay that doesn't block interaction */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-900/40 to-slate-950/80" />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-6 pb-24 pt-28 text-center sm:pt-36">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200 backdrop-blur">
          <Headphones className="h-4 w-4" />
          <span>HariWave — immersive mobile audiobooks</span>
        </div>

        <h1 className="font-display max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
          Listen smarter with a modern, sleek audiobook experience
        </h1>
        <p className="mt-4 max-w-2xl text-slate-300">
          Continue where you left off, discover new favorites, and enjoy buttery-smooth playback. Secure by design with token-protected streams.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button className="inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-5 py-3 text-white shadow-lg shadow-indigo-500/30 transition hover:bg-indigo-400">
            <Play className="h-5 w-5" />
            Try the Player
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-5 py-3 text-white backdrop-blur transition hover:bg-white/20">
            <Download className="h-5 w-5" />
            Offline Ready
          </button>
        </div>

        <div className="mt-12 grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
          <Stat label="Recently Played" value="2,458" />
          <Stat label="Avg. Rating" value="4.8★" />
          <Stat label="Hours Listened" value="12.4k" />
        </div>
      </div>
    </section>
  );
};

const Stat = ({ label, value }) => (
  <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-left">
    <div className="text-2xl font-semibold">{value}</div>
    <div className="mt-1 text-xs uppercase tracking-wide text-slate-300">{label}</div>
  </div>
);

export default HeroSection;
