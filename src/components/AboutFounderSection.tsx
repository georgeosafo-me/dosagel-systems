import React from 'react';
import { Award, Code2, ExternalLink, GraduationCap, MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../data/catalog';

export const AboutFounderSection: React.FC = () => {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="aero-glass rounded-3xl p-7 sm:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-sky-600 dark:text-cyan-400">
              About Dosagel Systems
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Where Mathematical Rigor Meets Full-Stack Product Craft.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Founded by <strong>George Osafo</strong>—an AIMS Mathematical Sciences scholar,
              academic leader, and systems engineer—<strong>Dosagel Systems</strong> bridges
              pedagogy, mathematical modeling, and production software engineering.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Every product in our portfolio was born from solving concrete operational challenges:
              helping teachers grade faster offline, giving students interactive AI STEM tutors,
              equipping churches with unified family &amp; treasury tools, and building native Android
              productivity utilities.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={COMPANY_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/15 px-4 py-2 text-xs font-bold text-slate-800 dark:text-white hover:border-sky-500 transition"
              >
                GitHub (@georgeosafo-me)
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={COMPANY_INFO.privacyHubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/15 px-4 py-2 text-xs font-bold text-slate-800 dark:text-white hover:border-sky-500 transition"
              >
                Privacy &amp; Legal Hub
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {[
              {
                icon: GraduationCap,
                title: 'AIMS Postgraduate',
                detail: 'MSc Mathematical Sciences & STEM Education research pedigree',
              },
              {
                icon: Code2,
                title: 'Full-Stack & Native',
                detail: 'Kotlin / Jetpack Compose, React 19, Expo, Firebase & Fastify',
              },
              {
                icon: Award,
                title: 'Curriculum & LaTeX',
                detail: 'Author of the KCI Book Series & automated SHS Maths publications',
              },
              {
                icon: MapPin,
                title: 'Built in Ghana',
                detail: 'Designed for African realities, engineered for global reliability',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.04] p-4"
                >
                  <Icon className="h-5 w-5 text-sky-600 dark:text-cyan-400 mb-2" />
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{card.title}</h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{card.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
