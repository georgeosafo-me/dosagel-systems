import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { TRAINING_TRACKS } from '../data/catalog';

interface TrainingPageProps {
  onBookTraining: (trackName: string) => void;
}

export const TrainingPage: React.FC<TrainingPageProps> = ({ onBookTraining }) => {
  const [selectedTrackId, setSelectedTrackId] = useState(TRAINING_TRACKS[0].id);
  const track = TRAINING_TRACKS.find((t) => t.id === selectedTrackId) ?? TRAINING_TRACKS[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-3xl border-b border-dosagel-line dark:border-dosagel-darkLine pb-8 mb-10">
        <div className="eyebrow">Dosagel Trainings &amp; Enablement</div>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-dosagel-ink dark:text-white">
          Practitioner-Led Training in Agentic Coding, UI/UX Craft &amp; Visual AI
        </h1>
        <p className="mt-3 text-base leading-relaxed text-dosagel-muted dark:text-slate-300">
          Every workshop reflects real workflows used to design, engineer, and publish Dosagel
          Systems products—no vague theory, no generic prompt lists.
        </p>
      </div>

      {/* Interactive Split View: Track Index + Active Syllabus */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 space-y-3">
          {TRAINING_TRACKS.map((item) => {
            const active = item.id === track.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedTrackId(item.id)}
                className={`w-full text-left rounded-xl border p-4 transition-colors ${
                  active
                    ? 'border-dosagel-pine bg-dosagel-pine text-white dark:border-dosagel-gold dark:bg-dosagel-gold dark:text-[#111714]'
                    : 'border-dosagel-line dark:border-dosagel-darkLine bg-white dark:bg-dosagel-darkSurface text-dosagel-ink dark:text-slate-200 hover:border-dosagel-pine/50 dark:hover:border-dosagel-gold/50'
                }`}
              >
                <div
                  className={`font-mono text-[10px] font-semibold uppercase tracking-wider mb-1 ${
                    active
                      ? 'text-dosagel-gold dark:text-[#264032]'
                      : 'text-dosagel-muted dark:text-slate-400'
                  }`}
                >
                  {item.code}
                </div>
                <div className="text-sm font-bold leading-snug">{item.title}</div>
                <div
                  className={`mt-1.5 text-xs ${
                    active ? 'opacity-85' : 'text-dosagel-muted dark:text-slate-400'
                  }`}
                >
                  {item.format}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Track Details */}
        <div className="lg:col-span-8 surface-panel rounded-2xl p-6 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-dosagel-line dark:border-dosagel-darkLine">
            <div>
              <span className="eyebrow">{track.code}</span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-dosagel-ink dark:text-white">
                {track.title}
              </h2>
              <p className="mt-1 text-sm font-medium text-dosagel-muted dark:text-slate-300">
                {track.subtitle}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-b border-dosagel-line dark:border-dosagel-darkLine text-xs">
            <div>
              <span className="block font-mono uppercase tracking-wider text-dosagel-muted dark:text-slate-400 mb-1">
                Target Audience
              </span>
              <span className="font-semibold text-dosagel-ink dark:text-white">
                {track.audience}
              </span>
            </div>
            <div>
              <span className="block font-mono uppercase tracking-wider text-dosagel-muted dark:text-slate-400 mb-1">
                Delivery Format
              </span>
              <span className="font-semibold text-dosagel-ink dark:text-white">
                {track.format}
              </span>
            </div>
          </div>

          <p className="mt-6 text-sm sm:text-base leading-relaxed text-dosagel-muted dark:text-slate-300">
            {track.overview}
          </p>

          <h3 className="mt-8 mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-dosagel-ink dark:text-white">
            Core Curriculum Modules
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {track.modules.map((mod, idx) => (
              <div
                key={mod.title}
                className="rounded-xl border border-dosagel-line dark:border-dosagel-darkLine bg-[#FAF9F5] dark:bg-dosagel-darkBg/60 p-4"
              >
                <span className="font-mono text-[11px] font-bold text-dosagel-gold">
                  Module 0{idx + 1}
                </span>
                <h4 className="mt-1 text-sm font-bold text-dosagel-ink dark:text-white">
                  {mod.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-dosagel-muted dark:text-slate-400">
                  {mod.summary}
                </p>
              </div>
            ))}
          </div>

          <h3 className="mt-8 mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-dosagel-ink dark:text-white">
            Participant Outcomes
          </h3>
          <ul className="space-y-2.5 mb-8">
            {track.outcomes.map((outcome) => (
              <li
                key={outcome}
                className="flex items-start gap-2.5 text-sm text-dosagel-ink dark:text-slate-200"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-dosagel-pine dark:text-dosagel-gold mt-0.5" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => onBookTraining(track.title)}
            className="btn-primary"
          >
            Book This Training Track
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
