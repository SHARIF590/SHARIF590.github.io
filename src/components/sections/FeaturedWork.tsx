import { ExternalLink, ArrowUpRight, Code2 } from "lucide-react";
import { Skiper3DCard } from "@/components/skiper/Skiper3DCard";
import shotWok from "@/assets/portfolio/shot-wok.jpg";
import shotPyaar from "@/assets/portfolio/shot-pyaar.jpg";
import shotRagday from "@/assets/portfolio/shot-ragday.jpg";
import shotDownloads from "@/assets/portfolio/shot-downloads.jpg";
import shotPortfolio from "@/assets/portfolio/shot-portfolio.jpg";

function GithubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
    </svg>
  );
}

const projects = [
  {
    number: "01",
    title: "The Wok — Chinese Kitchen & Cocktail Bar",
    description:
      "Premium one-page restaurant website with a rotating dinner table hero, set-your-own-table ordering, a menu book and a cocktail reel. Built with HTML, CSS and JavaScript.",
    tags: ["HTML", "CSS", "JavaScript", "UI Design"],
    image: shotWok,
    githubUrl: "https://github.com/SHARIF590/the-wok",
    liveUrl: "https://sharif590.github.io/the-wok/",
  },
  {
    number: "02",
    title: "PYAAR Gents Parlour & Salon",
    description:
      "Website for a Sherpur gents parlour — black and gold theme, real services and student offers, tap-to-call and a photo gallery. Mobile-first.",
    tags: ["HTML", "CSS", "JavaScript", "Local Business"],
    image: shotPyaar,
    githubUrl: "https://github.com/SHARIF590/pyaar-salone",
    liveUrl: "https://sharif590.github.io/pyaar-salone/",
  },
  {
    number: "03",
    title: "Rag Day 2027 — অভ্যুদয় ২৭",
    description:
      "Event website for SSC Batch 2027 — registration with activation codes, blue-tick paid members, profiles, fund tracker and member chat on Firebase.",
    tags: ["JavaScript", "Firebase", "Firestore", "Realtime Chat"],
    image: shotRagday,
    githubUrl: "",
    liveUrl: "https://rag-day-2027.web.app",
  },
  {
    number: "04",
    title: "Downloads Organizer Utility",
    description:
      "Lightweight, automated desktop workflow utility that auto-categorizes and sorts incoming downloads, documents, and media with zero dependencies.",
    tags: ["Python", "Automation", "Workflow", "CLI"],
    image: shotDownloads,
    githubUrl: "https://github.com/SHARIF590/downloads-organizer",
    liveUrl: "https://github.com/SHARIF590/downloads-organizer",
  },
  {
    number: "05",
    title: "Portfolio Website",
    description:
      "This portfolio — React and TypeScript with Tailwind CSS, 3D project cards, a terminal section and a working contact form. Deployed with GitHub Actions.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    image: shotPortfolio,
    githubUrl: "https://github.com/SHARIF590/SHARIF590.github.io",
    liveUrl: "https://sharif590.github.io/",
  },
];

export function FeaturedWork() {
  return (
    <section id="work" className="py-24 sm:py-32 border-t border-white/10 bg-[#0A0A0A]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-mono tracking-wider uppercase text-neutral-300">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: "var(--accent-color, #10B981)" }}
              />
              <span>Skiper 3D Interactive Deck</span>
            </div>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-syne">
              Featured <span style={{ color: "var(--accent-color, #10B981)" }}>Creations</span>
            </h2>
            <p className="mt-3 text-base text-neutral-400 leading-relaxed max-w-2xl font-poppins">
              Hover across each project card to experience dynamic 3D perspective tilt, real-time light sheen reflections, and production architectures.
            </p>
          </div>

          <a
            href="https://github.com/SHARIF590"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-mono font-medium text-neutral-300 hover:text-white transition-colors self-start sm:self-auto"
          >
            <span>EXPLORE ALL ON GITHUB</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Project Cards with Skiper 3D Tilt */}
        <div className="mt-14 flex flex-col gap-10 sm:gap-14">
          {projects.map((project) => (
            <Skiper3DCard
              key={project.number}
              maxTilt={7}
              glareOpacity={0.18}
              className="bg-[#111111] hover:border-white/25"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">

                {/* Visual Preview Container */}
                <div className="lg:col-span-6 bg-[#0B0B0B] p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
                  {/* Top status bar */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: "var(--accent-color, #10B981)" }}
                      />
                      <span className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider">
                        SKIPER 3D REVEAL
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-neutral-500">
                      {project.number} / 05
                    </span>
                  </div>

                  {/* Project Image */}
                  <div className="relative my-6 rounded-xl border border-white/10 bg-[#0A0A0A] overflow-hidden aspect-[16/10] group">
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-transparent to-transparent pointer-events-none" />
                  </div>

                  {/* Bottom Counter Strip */}
                  <div className="flex items-center gap-3">
                    <span className="text-4xl font-bold font-syne text-white/15">
                      {project.number}
                    </span>
                    <div className="h-px flex-1 bg-white/10" />
                    <Code2 className="h-4 w-4 text-neutral-600" />
                  </div>
                </div>

                {/* Details & Metadata */}
                <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <span
                      className="text-xs font-mono uppercase tracking-widest font-bold"
                      style={{ color: "var(--accent-color, #10B981)" }}
                    >
                      REPOSITORY {project.number}
                    </span>
                    <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-white tracking-tight font-syne">
                      {project.title}
                    </h3>
                    <p className="mt-4 text-sm sm:text-base text-neutral-400 leading-relaxed font-poppins">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/10">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg bg-white/[0.04] px-3 py-1 text-xs font-mono text-neutral-300 border border-white/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-4">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-semibold text-black hover:bg-neutral-200 transition-all duration-200 hover:scale-105"
                      >
                        <span>View Project</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-5 py-2.5 text-xs font-semibold text-neutral-300 hover:text-white hover:border-white/30 transition-all duration-200"
                        >
                          <GithubIcon className="h-3.5 w-3.5" />
                          <span>Source Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>

              </div>
            </Skiper3DCard>
          ))}
        </div>
      </div>
    </section>
  );
}
