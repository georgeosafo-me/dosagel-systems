import React, { useState } from 'react';
import { ArrowRight, BrainCircuit, CheckCircle2, GraduationCap, ScanLine, Terminal } from 'lucide-react';
import { TRAINING_TRACKS } from '../data/catalog';

interface AiTrainingBannerProps {
  onBookTraining: (trackName: string) => void;
}

export const AiTrainingBanner: React.FC<AiTrainingBannerProps> = ({ onBookTraining }) => {
  const [selectedId, setSelectedId] = useState(TRAINING_TRACKS[0].id);
  const activeTrack =
    TRAINING_TRACKS.find((t) => t.id === selectedId) ?? TRAINING_TRACKS[0];

  return (
    <section id="ai-training" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-slate-900 via-obsidian-900 to-indigo-950 p-7 sm:p-10 text-white shadow-2xl">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 -bottom-20 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />

        <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Left: AI Innovations */}
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
              <BrainCircuit className="h-3.5 w-3.5" />
              AI Innovations &amp; Workforce Training
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              From Multimodal AI Prototypes to Confident Institutional Adoption.
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-slate-300">
              We don’t just talk about AI—we embed it into real products (OCR scoresheet scanners,
              live KaTeX equation solvers, voice tutors, and meeting-minute automation) and train
              schools, churches, and businesses to wield AI responsibly.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <ScanLine className="h-5 w-5 text-cyan-300 mb-2" />
                <h3 className="text-sm font-bold">Vision OCR &amp; Data Capture</h3>
                <p className="text-xs text-slate-300 mt-1">
                  Convert handwritten scoresheets, rosters, and forms into structured SQLite/cloud records.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <Terminal className="h-5 w-5 text-indigo-300 mb-2" />
                <h3 className="text-sm font-bold">Schema-Safe AI Pipelines</h3>
                <p className="text-xs text-slate-300 mt-1">
                  Strict JSON/LaTeX output sanitizers powering STEMfinite tutors &amp; ProKey solvers.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Interactive Training Track Selector */}
          <div className="lg:col-span-6 rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-xl p-5 sm:p-6">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300 mb-4">
              <GraduationCap className="h-4 w-4" />
              Interactive Training Tracks
            </div>

            <div className="flex flex-wrap gap-2 mb-5">
              {TRAINING_TRACKS.map((track) => {
                const isSelected = track.id === activeTrack.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => setSelectedId(track.id)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                      isSelected
                        ? 'bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/25'
                        : 'border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'
                    }`}
                  >
                    {track.title.split(' for ')[0]}
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-extrabold text-white">{activeTrack.title}</h3>
                <span className="rounded-full bg-indigo-500/25 border border-indigo-400/30 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-200">
                  {activeTrack.duration}
                </span>
              </div>

              <p className="text-xs font-medium text-cyan-300">
                Target Audience: {activeTrack.audience}
              </p>

              <ul className="space-y-2.5">
                {activeTrack.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onBookTraining(activeTrack.title)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-3 text-sm font-extrabold text-slate-950 hover:brightness-110 transition"
              >
                Book "{activeTrack.title}"
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
