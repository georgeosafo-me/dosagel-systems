import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Mail, MessageCircle, Phone, Send, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, PRODUCTS, SERVICES, TRAINING_TRACKS } from '../data/catalog';
import type { InquiryPreset } from '../types';

interface ContactSectionProps {
  preset: InquiryPreset | null;
}

const INQUIRY_TYPES: InquiryPreset['inquiryType'][] = [
  'Deploy Existing Product',
  'Custom Software Development',
  'AI Innovation & Training',
  'STEM Publishing & Animation',
];

export const ContactSection: React.FC<ContactSectionProps> = ({ preset }) => {
  const [inquiryType, setInquiryType] = useState<InquiryPreset['inquiryType']>(
    'Deploy Existing Product',
  );
  const [selectedItem, setSelectedItem] = useState(PRODUCTS[0].name);
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preset) return;
    setInquiryType(preset.inquiryType);
    setSelectedItem(preset.targetName);
  }, [preset]);

  const selectableItems = useMemo(() => {
    if (inquiryType === 'Deploy Existing Product') {
      return PRODUCTS.map((p) => p.name);
    }
    if (inquiryType === 'AI Innovation & Training') {
      return [...TRAINING_TRACKS.map((t) => t.title), 'Custom AI Integration / OCR Pipeline'];
    }
    return SERVICES.map((s) => s.title);
  }, [inquiryType]);

  const formattedMessage = useMemo(() => {
    return [
      `Inquiry Type: ${inquiryType}`,
      `Focus Product / Service: ${selectedItem}`,
      `Name: ${name || '(Not specified)'}`,
      `Organization: ${organization || '(Not specified)'}`,
      `Reply Contact: ${contactEmail || '(Not specified)'}`,
      '',
      'Project / Deployment Details:',
      brief || 'Hello Dosagel Systems, I would like to discuss a demo or engagement.',
    ].join('\n');
  }, [inquiryType, selectedItem, name, organization, contactEmail, brief]);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(`[Dosagel Systems] ${inquiryType}: ${selectedItem}`);
    const body = encodeURIComponent(formattedMessage);
    return `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
  }, [inquiryType, selectedItem, formattedMessage]);

  const whatsappHref = useMemo(() => {
    const text = encodeURIComponent(`[Dosagel Systems] ${inquiryType}: ${selectedItem}\n\n${formattedMessage}`);
    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${text}`;
  }, [inquiryType, selectedItem, formattedMessage]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-200/70 dark:border-white/10 bg-slate-100/70 dark:bg-obsidian-900/60 py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Left info */}
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-sky-600 dark:text-cyan-400">
              Start a Conversation
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Deploy a Flagship Suite or Build Something New.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Configure your inquiry on the right to launch a pre-filled email directly to{' '}
              <strong>{COMPANY_INFO.email}</strong> or copy your structured brief to send via
              WhatsApp or any channel.
            </p>

            <div className="space-y-3 pt-2">
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-3 rounded-2xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] p-4 hover:border-sky-400/50 transition"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-600 dark:text-cyan-400">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
                    Direct Email
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {COMPANY_INFO.email}
                  </div>
                </div>
              </a>

              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="flex items-center gap-3 rounded-2xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] p-4 hover:border-indigo-400/50 transition"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-400">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
                    Phone / WhatsApp
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {COMPANY_INFO.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={COMPANY_INFO.privacyHubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] p-4 hover:border-emerald-400/50 transition"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
                    Compliance &amp; Trust
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    Dosagel Legal &amp; Privacy Directory
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Right Form Configurator */}
          <div className="lg:col-span-7 aero-glass rounded-3xl p-6 sm:p-8">
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
                  1. What would you like to explore?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {INQUIRY_TYPES.map((type) => {
                    const active = inquiryType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => {
                          setInquiryType(type);
                          if (type === 'Deploy Existing Product') {
                            setSelectedItem(PRODUCTS[0].name);
                          } else if (type === 'AI Innovation & Training') {
                            setSelectedItem(TRAINING_TRACKS[0].title);
                          } else {
                            setSelectedItem(SERVICES[0].title);
                          }
                        }}
                        className={`rounded-xl px-3.5 py-2.5 text-left text-xs font-bold transition ${
                          active
                            ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-md'
                            : 'border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/5 text-slate-700 dark:text-slate-300 hover:border-sky-400/50'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="focus-select"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2"
                >
                  2. Product, Service, or Training Track
                </label>
                <select
                  id="focus-select"
                  value={selectedItem}
                  onChange={(e) => setSelectedItem(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-obsidian-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-sky-500 focus:outline-none"
                >
                  {selectableItems.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Kwame Mensah"
                    className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-obsidian-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-sky-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-org"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
                  >
                    School / Church / Company
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Organization name"
                    className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-obsidian-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-sky-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-reply"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
                >
                  Your Email or WhatsApp Number
                </label>
                <input
                  id="contact-reply"
                  type="text"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="name@organization.com / +233..."
                  className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-obsidian-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-sky-500 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-brief"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
                >
                  Project Goals or Timeline
                </label>
                <textarea
                  id="contact-brief"
                  rows={3}
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder="Tell us about your team size, target platform (Android / Web), or training goals..."
                  className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-obsidian-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-sky-500 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/25 hover:brightness-110 transition"
                >
                  <Send className="h-4 w-4" />
                  Send Inquiry via Email
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/15 px-4 py-3 text-sm font-bold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/25 transition"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send via WhatsApp
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-4 py-3 text-sm font-bold text-slate-800 dark:text-white hover:border-sky-500 transition"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-500" />
                      Brief Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy Brief
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
