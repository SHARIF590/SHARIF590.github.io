import { Marquee } from '@/components/ui/marquee';
import { ArrowUpRight } from 'lucide-react';

const highlights = [
  {
    title: 'The Wok — Chinese Kitchen & Cocktail Bar',
    tag: 'Restaurant Website',
    text: 'Rotating dinner table hero, set-your-own-table ordering, a menu book and a cocktail reel — one premium page, live now.',
    url: 'https://sharif590.github.io/the-wok/',
    cta: 'View live site',
  },
  {
    title: 'PYAAR Gents Parlour & Salon',
    tag: 'Local Business Website',
    text: 'Black and gold salon site for a Sherpur parlour — real services, student offers, photo gallery and tap-to-call.',
    url: 'https://sharif590.github.io/pyaar-salone/',
    cta: 'View live site',
  },
  {
    title: 'Rag Day 2027 — অভ্যুদয় ২৭',
    tag: 'Event Platform',
    text: 'Registration with activation codes, blue-tick paid members, profiles, fund tracker and member chat on Firebase.',
    url: 'https://rag-day-2027.web.app',
    cta: 'View live site',
  },
  {
    title: 'Downloads Organizer',
    tag: 'Automation Utility',
    text: 'Python tool that auto-categorizes and sorts downloads, documents and media with zero dependencies.',
    url: 'https://github.com/SHARIF590/downloads-organizer',
    cta: 'View on GitHub',
  },
  {
    title: 'Portfolio Website',
    tag: 'React + TypeScript',
    text: 'This site — 3D project cards, a terminal section and a working contact form, deployed with GitHub Actions.',
    url: 'https://sharif590.github.io/',
    cta: 'View live site',
  },
  {
    title: 'Based in Sherpur, Bangladesh',
    tag: 'Working With Me',
    text: 'Mobile-first design on every project, and a reply within 24 hours on WhatsApp and email.',
    url: 'https://wa.me/8801843274105',
    cta: 'Chat on WhatsApp',
  },
];

export const ProjectHighlights = () => {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 flex flex-col items-center text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-mono tracking-wider text-emerald-400 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
            <span>Live Work</span>
          </div>
          <h2 className="mb-4 font-syne text-4xl font-bold tracking-tight text-white sm:text-5xl">
            <span className="text-emerald-400">Project</span> Highlights
          </h2>
          <p className="max-w-xl font-poppins text-base leading-relaxed text-neutral-400">
            Real projects, live on the internet. Tap any card to open it.
          </p>
        </div>

        {/* Marquee Area */}
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
          <Marquee pauseOnHover className="[--duration:45s]">
            {highlights.map((h) => (
              <a
                key={h.title}
                href={h.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-[320px] flex-shrink-0 flex-col justify-between rounded-xl border border-white/10 bg-[#121212] p-5 transition-colors duration-150 hover:border-emerald-500/40 sm:w-[360px]"
              >
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-mono tracking-wider text-emerald-400 uppercase">
                    {h.tag}
                  </span>
                  <h3 className="mt-3 font-syne text-lg font-bold leading-snug text-white">
                    {h.title}
                  </h3>
                  <p className="mt-2 font-poppins text-sm leading-relaxed text-neutral-400">
                    {h.text}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1.5 border-t border-white/5 pt-4 text-xs font-mono font-medium text-emerald-400">
                  <span>{h.cta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </a>
            ))}
          </Marquee>

          {/* Gradients */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-[#0A0A0A] to-transparent"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-[#0A0A0A] to-transparent"></div>
        </div>
      </div>
    </section>
  );
};
