import React from 'react';
import { ShieldCheck, Github, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full border-t border-white/10 bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center gap-2 sm:justify-start">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 font-bold">HW</span>
              <span className="text-lg font-semibold">HariWave</span>
            </div>
            <p className="mt-2 max-w-md text-sm text-slate-300">
              Secure, modern, and delightful audiobooks. Dynamic JSON data source, token-protected streams, and offline support.
            </p>
          </div>

          <div className="flex items-center gap-4 text-slate-300">
            <a className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm hover:bg-white/10" href="#" aria-label="Security">
              <ShieldCheck className="h-4 w-4" /> Security
            </a>
            <a className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm hover:bg-white/10" href="#" aria-label="GitHub">
              <Github className="h-4 w-4" /> GitHub
            </a>
            <a className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm hover:bg-white/10" href="#" aria-label="Contact">
              <Mail className="h-4 w-4" /> Contact
            </a>
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} HariWave. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
