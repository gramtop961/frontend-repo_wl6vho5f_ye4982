import React from 'react';
import { Smartphone, ListMusic, Library, LayoutPanelTop } from 'lucide-react';

const Card = ({ title, subtitle, children }) => (
  <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-slate-900 to-slate-950 p-5 text-white">
    <div className="mb-4 flex items-center justify-between">
      <div>
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-slate-300">{subtitle}</p>
      </div>
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-red-500" />
        <span className="h-2 w-2 rounded-full bg-yellow-500" />
        <span className="h-2 w-2 rounded-full bg-green-500" />
      </div>
    </div>
    {children}
  </div>
);

const PhoneMock = ({ children }) => (
  <div className="relative mx-auto h-96 w-52 rounded-[2rem] border border-white/10 bg-slate-900 p-2 shadow-2xl">
    <div className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-slate-700" />
    <div className="h-[calc(100%-14px)] overflow-hidden rounded-[1.6rem] border border-white/10 bg-slate-950">
      {children}
    </div>
  </div>
);

const Skeleton = () => (
  <div className="animate-pulse space-y-2 p-3">
    <div className="h-4 w-2/3 rounded bg-slate-800" />
    <div className="h-3 w-1/2 rounded bg-slate-800" />
    <div className="h-24 rounded bg-slate-800" />
  </div>
);

const AppShowcase = () => {
  return (
    <section className="relative w-full bg-slate-950 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex items-center justify-between text-white">
          <div>
            <h2 className="text-3xl font-semibold sm:text-4xl">Designed for mobile</h2>
            <p className="mt-2 max-w-xl text-slate-300">
              Hero transitions, swipe gestures, persistent mini-player, and delightful animations.
            </p>
          </div>
          <Smartphone className="hidden h-10 w-10 text-indigo-300 sm:block" />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card title="Home" subtitle="Recently played, continue, recommended">
            <PhoneMock>
              <div className="h-full w-full p-3">
                <div className="mb-3 flex items-center gap-2 text-white">
                  <LayoutPanelTop className="h-4 w-4 text-indigo-300" />
                  <span className="text-sm font-medium">Search & App Bar</span>
                </div>
                <Skeleton />
              </div>
            </PhoneMock>
          </Card>

          <Card title="Library" subtitle="All / In Progress / Completed / Downloads">
            <PhoneMock>
              <div className="h-full w-full p-3 text-white">
                <div className="mb-2 flex items-center gap-2">
                  <Library className="h-4 w-4 text-indigo-300" />
                  <span className="text-sm font-medium">Tabs</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="h-20 rounded-lg bg-slate-800" />
                  ))}
                </div>
              </div>
            </PhoneMock>
          </Card>

          <Card title="Player" subtitle="Speed, skip, sleep, bookmarks, chapters">
            <PhoneMock>
              <div className="flex h-full w-full flex-col items-center justify-center p-3 text-white">
                <div className="mb-4 h-28 w-28 rounded-xl bg-gradient-to-br from-indigo-400 to-fuchsia-500 shadow-lg" />
                <div className="mb-2 h-2 w-40 rounded-full bg-slate-800" />
                <div className="mb-6 h-2 w-28 rounded-full bg-slate-800" />
                <div className="flex items-center gap-4">
                  <button className="h-12 w-12 rounded-full bg-white text-slate-900 shadow">
                    <ListMusic className="mx-auto h-6 w-6" />
                  </button>
                  <button className="h-12 w-12 rounded-full bg-indigo-500 text-white shadow">
                    ▶
                  </button>
                  <button className="h-12 w-12 rounded-full bg-white text-slate-900 shadow">
                    <ListMusic className="mx-auto h-6 w-6" />
                  </button>
                </div>
              </div>
            </PhoneMock>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AppShowcase;
