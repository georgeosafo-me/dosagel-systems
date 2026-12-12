import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Mail, MessageCircle, Phone, Send, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, PRODUCTS, SERVICES, TRAINING_TRACKS } from '../data/catalog';
import type { InquiryPreset } from '../types';

interface ContactPageProps {
  preset: InquiryPreset | null;
}

const INQUIRY_TYPES: InquiryPreset['inquiryType'][] = [
  'Deploy Existing Product',
  'Custom Software Engineering',
  'Dosagel Training & Enablement',
  'STEM Publishing & Media',
];

export const ContactPage: React.FC<ContactPageProps> = ({ preset }) => {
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
    if (inquiryType === 'Dosagel Training & Enablement') {
      return TRAINING_TRACKS.map((t) => t.title);
    }
    return SERVICES.map((s) => s.title);
  }, [inquiryType]);

  const formattedMessage = useMemo(() => {
    return [
      `Inquiry Type: ${inquiryType}`,
      `Selected Focus: ${selectedItem}`,
      `Name: ${name || '(Not specified)'}`,
      `Organization: ${organization || '(Not specified)'}`,
      `Reply Contact: ${contactEmail || '(Not specified)'}`,
      '',
      'Project / Deployment Details:',
      brief || 'Hello Dosagel Systems, I would like to discuss a demo, project, or training session.',
    ].join('\n');
  }, [inquiryType, selectedItem, name, organization, contactEmail, brief]);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(`[Dosagel Systems] ${inquiryType}: ${selectedItem}`);
    const body = encodeURIComponent(formattedMessage);
    return `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
  }, [inquiryType, selectedItem, formattedMessage]);

  const whatsappHref = useMemo(() => {
    const text = encodeURIComponent(
      `[Dosagel Systems] ${inquiryType}: ${selectedItem}\n\n${formattedMessage}`,
    );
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
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-2xl border-b border-dosagel-line dark:border-dosagel-darkLine pb-8 mb-10">
        <div className="eyebrow">Contact &amp; Inquiries</div>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-dosagel-ink dark:text-white">
          Start a Conversation With Dosagel Systems
        </h1>
        <p className="mt-3 text-base text-dosagel-muted dark:text-slate-300">
          Configure your brief below to open a pre-filled email or WhatsApp message directly to our
          team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 space-y-4">
          <a
            href={`mailto:${COMPANY_INFO.email}`}
            className="surface-panel flex items-center gap-3.5 rounded-xl p-5 hover:border-dosagel-pine/60 dark:hover:border-dosagel-gold/50 transition-colors"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-dosagel-pine/10 dark:bg-dosagel-gold/15 text-dosagel-pine dark:text-dosagel-gold shrink-0">
              <Mail className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="font-mono text-[10px] uppercase tracking-wider text-dosagel-muted dark:text-slate-400">
                Email
              </div>
              <div className="text-sm font-bold text-dosagel-ink dark:text-white truncate">
                {COMPANY_INFO.email}
              </div>
            </div>
          </a>

          <a
            href={`tel:${COMPANY_INFO.phone}`}
            className="surface-panel flex items-center gap-3.5 rounded-xl p-5 hover:border-dosagel-pine/60 dark:hover:border-dosagel-gold/50 transition-colors"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-dosagel-pine/10 dark:bg-dosagel-gold/15 text-dosagel-pine dark:text-dosagel-gold shrink-0">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-dosagel-muted dark:text-slate-400">
                Telephone / WhatsApp
              </div>
              <div className="text-sm font-bold text-dosagel-ink dark:text-white">
                {COMPANY_INFO.phoneDisplay}
              </div>
            </div>
          </a>

          <a
            href={COMPANY_INFO.privacyHubUrl}
            target="_blank"
            rel="noreferrer"
            className="surface-panel flex items-center gap-3.5 rounded-xl p-5 hover:border-dosagel-pine/60 dark:hover:border-dosagel-gold/50 transition-colors"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-dosagel-pine/10 dark:bg-dosagel-gold/15 text-dosagel-pine dark:text-dosagel-gold shrink-0">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-dosagel-muted dark:text-slate-400">
                Legal &amp; Privacy
              </div>
              <div className="text-sm font-bold text-dosagel-ink dark:text-white">
                Dosagel Privacy Directory
              </div>
            </div>
          </a>
        </div>

        <div className="lg:col-span-8 surface-panel rounded-2xl p-6 sm:p-8 space-y-5">
          <div>
            <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-dosagel-ink dark:text-white mb-2">
              1. Inquiry Type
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
                      } else if (type === 'Dosagel Training & Enablement') {
                        setSelectedItem(TRAINING_TRACKS[0].title);
                      } else {
                        setSelectedItem(SERVICES[0].title);
                      }
                    }}
                    className={`rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                      active
                        ? 'border-dosagel-pine bg-dosagel-pine text-white dark:border-dosagel-gold dark:bg-dosagel-gold dark:text-[#111714]'
                        : 'border-dosagel-line dark:border-dosagel-darkLine bg-[#FAF9F5] dark:bg-dosagel-darkBg text-dosagel-ink dark:text-slate-300'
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
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-dosagel-ink dark:text-white mb-1.5"
            >
              2. Product, Service, or Training Track
            </label>
            <select
              id="focus-select"
              value={selectedItem}
              onChange={(e) => setSelectedItem(e.target.value)}
              className="w-full rounded-lg border border-dosagel-line dark:border-dosagel-darkLine bg-white dark:bg-dosagel-darkBg px-3.5 py-2.5 text-sm text-dosagel-ink dark:text-white focus:border-dosagel-pine dark:focus:border-dosagel-gold focus:outline-none"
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
                className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-dosagel-ink dark:text-white mb-1.5"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Kwame Mensah"
                className="w-full rounded-lg border border-dosagel-line dark:border-dosagel-darkLine bg-white dark:bg-dosagel-darkBg px-3.5 py-2.5 text-sm text-dosagel-ink dark:text-white focus:border-dosagel-pine dark:focus:border-dosagel-gold focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="contact-org"
                className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-dosagel-ink dark:text-white mb-1.5"
              >
                Organization
              </label>
              <input
                id="contact-org"
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="School, church, or company"
                className="w-full rounded-lg border border-dosagel-line dark:border-dosagel-darkLine bg-white dark:bg-dosagel-darkBg px-3.5 py-2.5 text-sm text-dosagel-ink dark:text-white focus:border-dosagel-pine dark:focus:border-dosagel-gold focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-reply"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-dosagel-ink dark:text-white mb-1.5"
            >
              Your Email or WhatsApp Number
            </label>
            <input
              id="contact-reply"
              type="text"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              placeholder="name@organization.com / +233..."
              className="w-full rounded-lg border border-dosagel-line dark:border-dosagel-darkLine bg-white dark:bg-dosagel-darkBg px-3.5 py-2.5 text-sm text-dosagel-ink dark:text-white focus:border-dosagel-pine dark:focus:border-dosagel-gold focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-brief"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-dosagel-ink dark:text-white mb-1.5"
            >
              Project Goals or Timeline
            </label>
            <textarea
              id="contact-brief"
              rows={4}
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              placeholder="Describe your team size, desired platform, or training goals..."
              className="w-full rounded-lg border border-dosagel-line dark:border-dosagel-darkLine bg-white dark:bg-dosagel-darkBg px-3.5 py-2.5 text-sm text-dosagel-ink dark:text-white focus:border-dosagel-pine dark:focus:border-dosagel-gold focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a href={mailtoHref} className="btn-primary">
              <Send className="h-4 w-4" />
              Send via Email
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              <MessageCircle className="h-4 w-4 text-dosagel-pine dark:text-dosagel-gold" />
              Send via WhatsApp
            </a>
            <button type="button" onClick={handleCopy} className="btn-secondary">
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-dosagel-pine dark:text-dosagel-gold" />
                  Copied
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
  );
};
