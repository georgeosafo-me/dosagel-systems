import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES } from '../data/catalog';

interface ServicesPageProps {
  onScopeService: (serviceTitle: string) => void;
}

const PROCESS = [
  {
    step: '01',
    title: 'Discovery & Spec',
    desc: 'Map operational bottlenecks, offline constraints, user roles, and measurable success criteria before writing code.',
  },
  {
    step: '02',
    title: 'Architecture & UI/UX',
    desc: 'Define data schemas, sync strategy, brand-anchored design tokens, and ergonomic mobile/web screens.',
  },
  {
    step: '03',
    title: 'Build & Verify',
    desc: 'Iterative engineering with strict type checking, real-device release testing, and automated quality gates.',
  },
  {
    step: '04',
    title: 'Deploy & Train',
    desc: 'Cloud/Play Store rollout, legacy data migration, documentation, and hands-on team onboarding.',
  },
];

export const ServicesPage: React.FC<ServicesPageProps> = ({ onScopeService }) => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl border-b border-dosagel-line dark:border-dosagel-darkLine pb-8 mb-10">
        <div className="eyebrow">Engineering &amp; Consulting</div>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-dosagel-ink dark:text-white">
          Services Built on Shipped Production Experience
        </h1>
        <p className="mt-3 text-base leading-relaxed text-dosagel-muted dark:text-slate-300">
          We partner with schools, churches, SMEs, and product teams to engineer resilient
          software, elevate interface craft, deploy applied AI, and automate STEM publishing.
        </p>
      </div>

      {/* Service Rows */}
      <div className="space-y-6 mb-16">
        {SERVICES.map((service) => (
          <div
            key={service.id}
            className="surface-panel rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            <div className="lg:col-span-5">
              <span className="font-mono text-xs font-semibold text-dosagel-gold">
                SERVICE {service.code}
              </span>
              <h2 className="mt-1.5 text-2xl font-bold text-dosagel-ink dark:text-white">
                {service.title}
              </h2>
              <p className="mt-1 text-xs font-mono uppercase tracking-wider text-dosagel-pine dark:text-slate-400">
                {service.subtitle}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-dosagel-muted dark:text-slate-300">
                {service.description}
              </p>
              <p className="mt-4 text-xs text-dosagel-muted dark:text-slate-400">
                <strong className="text-dosagel-ink dark:text-white">Ideal for:</strong>{' '}
                {service.idealFor}
              </p>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-dosagel-line lg:dark:border-dosagel-darkLine lg:pl-6">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-dosagel-ink dark:text-white mb-3">
                Typical Deliverables
              </h3>
              <ul className="space-y-2.5">
                {service.deliverables.map((d) => (
                  <li
                    key={d}
                    className="flex items-start gap-2.5 text-sm text-dosagel-muted dark:text-slate-300"
                  >
                    <Check className="h-4 w-4 shrink-0 text-dosagel-pine dark:text-dosagel-gold mt-0.5" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2 flex lg:justify-end">
              <button
                type="button"
                onClick={() => onScopeService(service.title)}
                className="btn-primary w-full lg:w-auto text-xs py-2.5 px-4"
              >
                Scope This
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 4-Stage Methodology */}
      <section className="rounded-2xl bg-dosagel-pine text-white p-7 sm:p-10">
        <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-dosagel-gold mb-2">
          Delivery Model
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold mb-8">
          How Every Engagement Moves to Production
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS.map((item) => (
            <div key={item.step} className="border-t border-white/20 pt-4">
              <div className="font-mono text-xs font-bold text-dosagel-gold mb-1.5">
                {item.step}
              </div>
              <h3 className="text-base font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/80">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
