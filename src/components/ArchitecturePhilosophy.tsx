import React from 'react';
import { Cpu, Lock, Network, WifiOff } from 'lucide-react';
import { COMPANY_INFO } from '../data/catalog';

const PILLARS = [
  {
    icon: WifiOff,
    title: 'Offline-First Resilience',
    desc: 'Engineered with local SQLite, Dexie IndexedDB, and event-sourced outbox queues so classrooms, retail counters, and sanctuaries never stall when connectivity drops.',
  },
  {
    icon: Lock,
    title: 'Local-First Privacy & Zero Ad SDKs',
    desc: 'Strict data minimization across every app—no third-party ad trackers, no data resale, and transparent public privacy policies verified on our Legal Hub.',
  },
  {
    icon: Cpu,
    title: 'Domain-Deep Applied AI',
    desc: 'Purpose-built AI integration featuring structured KaTeX math pipelines, camera OCR roster/score import, voice synthesis, and academic integrity safeguards.',
  },
  {
    icon: Network,
    title: 'Multi-Tenant Adaptive Scale',
    desc: 'Clean tenant isolation and adaptive UI architectures—serving single-site operators up to multi-branch retailers, K-12/Higher-Ed campuses, and church networks.',
  },
];

export const ArchitecturePhilosophy: React.FC = () => {
  return (
    <section
      id="architecture"
      className="border-t border-slate-200/70 dark:border-white/10 bg-slate-100/60 dark:bg-obsidian-900/45 py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-sky-600 dark:text-cyan-400">
              Engineering Standard
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Built for Real Environments, Not Just Lab Demos
            </h2>
          </div>
          <a
            href={COMPANY_INFO.privacyHubUrl}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-bold text-sky-600 dark:text-cyan-400 hover:underline"
          >
            Inspect Our Legal &amp; Privacy Hub &rarr;
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="aero-card rounded-3xl p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500/10 border border-sky-500/25 text-sky-600 dark:text-cyan-400 mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
