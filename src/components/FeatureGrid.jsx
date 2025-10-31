import React from 'react';
import { PlayCircle, BookOpen, Search, Download, Shield, Clock, Star, Layers } from 'lucide-react';

const features = [
  {
    icon: PlayCircle,
    title: 'Smooth Playback',
    desc: 'Fullscreen player with speed control, skip 15s, sleep timer, bookmarks, and more.'
  },
  {
    icon: BookOpen,
    title: 'Rich Library',
    desc: 'Organized tabs for All, In Progress, Completed, Bookmarks, and Downloads.'
  },
  {
    icon: Search,
    title: 'Powerful Search',
    desc: 'Realtime search with category, author, duration, language filters and sorts.'
  },
  {
    icon: Download,
    title: 'Offline First',
    desc: 'Download securely and keep listening without connectivity.'
  },
  {
    icon: Shield,
    title: 'Secure Streams',
    desc: 'Token-based authenticated URLs with expiry handling and no raw links in UI.'
  },
  {
    icon: Clock,
    title: 'Progress Sync',
    desc: 'Last position, recently played, favorites and playlists tracking.'
  },
  {
    icon: Star,
    title: 'Ratings & Reviews',
    desc: 'Delightful microinteractions, skeletons, pull-to-refresh, and infinite scroll.'
  },
  {
    icon: Layers,
    title: 'Dynamic JSON',
    desc: 'Automatically loads metadata and audio sources from a single JSON source.'
  }
];

const FeatureGrid = () => {
  return (
    <section className="relative w-full bg-slate-950 py-16 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center text-3xl font-semibold sm:text-4xl">Built for audiobooks you love</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-300">
          HariWave focuses on speed, security, and a joyful listening experience.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <div key={i} className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:bg-white/10">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-indigo-500/20 p-2 text-indigo-300">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-medium">{f.title}</h3>
              </div>
              <p className="mt-3 text-sm text-slate-300">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureGrid;
