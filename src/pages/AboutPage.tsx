import React from 'react';
import { ArrowUpRight, Cpu, Lock, Network, WifiOff } from 'lucide-react';
import { COMPANY_INFO } from '../data/catalog';
import { navigate } from '../router';

const STANDARDS = [
  {
    icon: WifiOff,
    title: 'Offline-First Engineering',
    desc: 'Classrooms, shops, and sanctuaries cannot stall when internet fails. We architect with local SQLite, IndexedDB, and deterministic outbox sync queues.',
  },
  {
    icon: Lock,
    title: 'Local-First Privacy',
    desc: 'Data minimization across every application—zero third-party ad SDKs, no data resale, and transparent public privacy policies verified on our Legal Hub.',
  },
  {
    icon: Cpu,
    title: 'Disciplined Applied AI',
    desc: 'We integrate multimodal AI where it produces verifiable value: camera scoresheet OCR, schema-safe LaTeX math tutors, voice synthesis, and text metrics.',
  },
  {
    icon: Network,
    title: 'Multi-Tenant Scale',
    desc: 'Clean tenant isolation and adaptive data models—serving single operators, multi-branch retail stores, schools, and church networks alike.',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-b border-dosagel-line dark:border-dosagel-darkLine pb-12 mb-12 items-start">
        <div className="lg:col-span-7 space-y-5">
          <div className="eyebrow">About Dosagel Systems</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-dosagel-ink dark:text-white">
            Mathematical rigor meets practical software craft.
          </h1>
          <p className="text-base leading-relaxed text-dosagel-muted dark:text-slate-300">
            Founded by <strong className="text-dosagel-ink dark:text-white">George Osafo</strong>—an
            AIMS Mathematical Sciences postgraduate scholar, academic leader, and full-stack /
            native Android engineer—<strong>Dosagel Systems</strong> builds dependable tools for
            education, ministry, retail commerce, and technical productivity.
          </p>
          <p className="text-base leading-relaxed text-dosagel-muted dark:text-slate-300">
            Rather than shipping fragile demos, every system in our catalog originated from solving
            concrete daily workflows in Ghana: grading offline without internet, managing
            multi-generational church households, typesetting multi-variant mathematics books, and
            equipping teams with high-craft agentic AI skills.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={COMPANY_INFO.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary text-xs"
            >
              GitHub (@georgeosafo-me)
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={COMPANY_INFO.privacyHubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary text-xs"
            >
              Privacy &amp; Legal Hub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 surface-panel rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-4 pb-5 border-b border-dosagel-line dark:border-dosagel-darkLine">
            <img
              src="/assets/brand/dosagel-mark.png"
              alt="Dosagel Systems Emblem"
              className="h-14 w-14 object-contain"
            />
            <div>
              <h2 className="text-lg font-bold text-dosagel-ink dark:text-white">
                Dosagel Systems
              </h2>
              <p className="text-xs font-mono text-dosagel-muted dark:text-slate-400">
                {COMPANY_INFO.location}
              </p>
            </div>
          </div>

          <dl className="space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-dosagel-muted dark:text-slate-400">Founder</dt>
              <dd className="font-semibold text-dosagel-ink dark:text-white">George Osafo</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-dosagel-muted dark:text-slate-400">Academic Background</dt>
              <dd className="font-semibold text-dosagel-ink dark:text-white text-right">
                MSc Mathematical Sciences (AIMS)
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-dosagel-muted dark:text-slate-400">Primary Stack</dt>
              <dd className="font-mono text-xs text-dosagel-ink dark:text-white text-right">
                Kotlin, React 19, Expo, SQLite, LaTeX, Manim
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-dosagel-muted dark:text-slate-400">Direct Email</dt>
              <dd>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="font-semibold text-dosagel-pine dark:text-dosagel-gold hover:underline"
                >
                  {COMPANY_INFO.email}
                </a>
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-dosagel-muted dark:text-slate-400">Phone / WhatsApp</dt>
              <dd>
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="font-semibold text-dosagel-pine dark:text-dosagel-gold hover:underline"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* 4 Engineering Principles */}
      <div>
        <div className="eyebrow mb-2">Engineering Standards</div>
        <h2 className="text-2xl sm:text-3xl font-bold text-dosagel-ink dark:text-white mb-8">
          Principles Behind Every Release
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STANDARDS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="surface-panel rounded-xl p-6">
                <Icon className="h-5 w-5 text-dosagel-pine dark:text-dosagel-gold mb-3" />
                <h3 className="text-base font-bold text-dosagel-ink dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-dosagel-muted dark:text-slate-400">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-12 rounded-2xl bg-dosagel-pine text-white p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold">Interested in working with Dosagel Systems?</h3>
          <p className="text-sm text-white/80 mt-1">
            Schedule a product walkthrough, technical audit, or team training workshop.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/contact')}
          className="shrink-0 rounded-lg bg-dosagel-gold px-5 py-2.5 text-sm font-bold text-[#111714] hover:bg-[#E0AA5C] transition-colors"
        >
          Contact Us
        </button>
      </div>
    </div>
  );
};
