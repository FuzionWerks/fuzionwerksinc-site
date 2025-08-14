import React from "react";

// FuzionWerks Inc. — One-page site (FWI colorway)
// Palette
//  - Primary (FWI Blue): #009FE3
//  - Accent Light Gray:   #E6E6E6
//  - Base:                #000 (black), text #fff
// Notes
//  - Pure React + Tailwind utility classes
//  - Swap hrefs to your live URLs when ready
//  - Contact form is a visual mock (hook to Formspree/Basin/n8n later)

export default function FuzionWerksLanding() {
  const PRIMARY = "#009FE3";
  const ACCENT = "#E6E6E6";

  const divisions = [
    { key: "ww", name: "Wingo’s Woodworking", blurb: "Craftsmanship, custom builds, and community education.", href: "#", logo: (<div className="text-2xl font-bold tracking-tight">WW</div>) },
    { key: "mdp", name: "Manifest Dream Productions", blurb: "Live events, video, audio, and show control.", href: "#", logo: (<div className="text-2xl font-bold tracking-tight">MDP</div>) },
    { key: "ll", name: "Lumber League", blurb: "Maker community, challenges, and education.", href: "#", logo: <LumberLeagueLogo className="h-8 w-auto" /> },
    { key: "fwai", name: "FuzionWerks.AI", blurb: "Automation, agents, and AI-powered systems.", href: "#", logo: (<div className="text-2xl font-bold tracking-tight">FW.AI</div>) },
    { key: "wsml", name: "With Sew Much Luv", blurb: "Embroidery, quilting, and custom textile work.", href: "#", logo: (<div className="text-2xl font-bold tracking-tight">WSML</div>) },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <SiteNav PRIMARY={PRIMARY} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              `radial-gradient(1200px 600px at 15% 20%, ${PRIMARY}22, transparent 60%),` +
              `radial-gradient(900px 500px at 85% 0%, rgba(255,255,255,0.06), transparent 55%)`,
          }}
        />
        <div className="relative mx-auto max-w-6xl px-6 pt-28 pb-20 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">FuzionWerks Inc.</h1>
          <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            Where craft, production, and intelligent systems converge.
            <span className="block mt-1 font-semibold text-white">We are Shaping the Future, One Vizion at a Time.</span>
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#divisions"
              className="rounded-2xl px-5 py-3 font-semibold text-black"
              style={{ backgroundColor: PRIMARY }}
            >
              Explore Divisions
            </a>
            <a
              href="#contact"
              className="rounded-2xl px-5 py-3 font-semibold border transition"
              style={{ borderColor: "#3f3f46" }}
            >
              Start a Project
            </a>
          </div>
        </div>
      </section>

      {/* Divisions */}
      <section id="divisions" className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl md:text-3xl font-bold">Divisions</h2>
          <a href="#about" className="text-sm text-gray-400 hover:text-white transition">About FWI →</a>
        </div>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {divisions.map((d) => (
            <a
              key={d.key}
              href={d.href}
              className="group rounded-2xl border bg-neutral-900/70 transition p-6 flex flex-col gap-4"
              style={{ borderColor: "#27272a" }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-black font-bold"
                  style={{ backgroundColor: ACCENT }}
                >
                  {d.logo}
                </div>
                <div className="font-semibold tracking-tight">{d.name}</div>
              </div>
              <p className="text-sm text-gray-300 flex-1">{d.blurb}</p>
              <div className="text-sm font-semibold transition" style={{ color: PRIMARY }}>View →</div>
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition"
                style={{ boxShadow: `0 0 0 1px ${PRIMARY}` }}
              />
            </a>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold">Bridge-builder by design</h3>
            <p className="mt-4 text-gray-300">
              FuzionWerks Inc. brings together woodworking craftsmanship, AV production, and modern automation to help
              people and organizations create work they’re proud of. Each division operates with its own identity while
              harmonizing under a shared vision: deliver practical, human-centered innovation that scales.
            </p>
            <ul className="mt-6 space-y-2 text-gray-300">
              <li>• Community-first mindset</li>
              <li>• Systems that save time, energy, and money</li>
              <li>• Practical builds with premium attention to detail</li>
            </ul>
          </div>
          <div className="rounded-3xl border bg-neutral-900/60 p-6" style={{ borderColor: "#27272a" }}>
            <Stat title="Years Building" value="10+" />
            <Stat title="Brands Under FWI" value="5" />
            <Stat title="Events & Projects" value="100s" />
          </div>
        </div>
      </section>

      {/* Portfolio teaser */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h3 className="text-2xl md:text-3xl font-bold">Selected Work</h3>
        <p className="mt-2 text-gray-300">A few snapshots from across our divisions. Full portfolio coming soon.</p>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {["Custom cabinetry for a legacy piece","Live event flypack & lighting","AI-driven sales workflow"].map((caption, i) => (
            <div
              key={i}
              className="relative aspect-[16/10] rounded-2xl border overflow-hidden group"
              style={{ borderColor: "#27272a", background: "linear-gradient(135deg,#0a0a0a,#111)" }}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition" style={{ boxShadow: `inset 0 0 0 2px ${PRIMARY}` }} />
              <div className="absolute inset-0" style={{ background: `radial-gradient(600px 300px at 20% 80%, ${PRIMARY}22, transparent 60%)` }} />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="text-sm text-gray-200">{caption}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-3xl px-6 py-16">
        <div className="rounded-3xl border bg-neutral-900/70 p-6" style={{ borderColor: "#27272a" }}>
          <h3 className="text-2xl md:text-3xl font-bold">Start a Project</h3>
          <p className="mt-2 text-gray-300">Tell us a little about what you’re building. We’ll follow up within one business day.</p>
          <form className="mt-6 grid grid-cols-1 gap-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Name" placeholder="Jane Doe" />
              <Input label="Email" placeholder="jane@company.com" type="email" />
            </div>
            <Input label="Company / Organization" placeholder="Acme Co." />
            <Input label="Project Type" placeholder="Woodworking, AV, AI, or…" />
            <TextArea label="Message" placeholder="What problem are we solving together?" rows={5} />
            <button
              className="mt-2 rounded-2xl px-5 py-3 font-semibold text-black"
              style={{ backgroundColor: PRIMARY }}
              type="submit"
            >
              Send
            </button>
            <p className="text-xs text-gray-400">(Hook this to Formspree/Basin or your n8n webhook → Google Sheets/Xero.)</p>
          </form>
        </div>
      </section>

      <footer className="border-t" style={{ borderColor: "#27272a" }}>
        <div className="mx-auto max-w-6xl px-6 py-10 text-sm text-gray-400 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>© {new Date().getFullYear()} FuzionWerks Inc. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <a href="mailto:hello@fuzionwerksinc.com" className="hover:text-white">hello@fuzionwerksinc.com</a>
            <a href="#" className="hover:text-white">LinkedIn</a>
            <a href="#" className="hover:text-white">Facebook</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SiteNav({ PRIMARY }) {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-black/80" style={{ borderBottom: "1px solid #27272a" }}>
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <span
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl font-extrabold text-black"
            style={{ backgroundColor: PRIMARY }}
          >
            FW
          </span>
          <span className="font-semibold tracking-tight">FuzionWerks Inc.</span>
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-300">
          <a href="#divisions" className="hover:text-white">Divisions</a>
          <a href="#about" className="hover:text-white">About</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </nav>
        <a
          href="#contact"
          className="rounded-xl px-4 py-2 text-sm font-semibold text-black"
          style={{ backgroundColor: PRIMARY }}
        >
          Work with us
        </a>
      </div>
    </header>
  );
}

function Stat({ title, value }) {
  return (
    <div className="flex items-center justify-between rounded-2xl p-4 mb-3" style={{ border: "1px solid #27272a", backgroundColor: "#0a0a0a" }}>
      <div className="text-sm text-gray-400">{title}</div>
      <div className="text-xl font-semibold">{value}</div>
    </div>
  );
}

function Input({ label, ...props }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm text-gray-300">{label}</span>
      <input
        {...props}
        className="w-full rounded-xl bg-black border px-4 py-3 outline-none transition"
        style={{ borderColor: "#27272a" }}
      />
    </label>
  );
}

function TextArea({ label, ...props }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm text-gray-300">{label}</span>
      <textarea
        {...props}
        className="w-full rounded-xl bg-black border px-4 py-3 outline-none transition"
        style={{ borderColor: "#27272a" }}
      />
    </label>
  );
}

// Temporary Lumber League logo (inline SVG)
function LumberLeagueLogo({ className = "" }) {
  return (
    <svg viewBox="0 0 140 24" className={className} aria-label="Lumber League">
      {/* Sawblade icon */}
      <g transform="translate(0,2)">
        <circle cx="10" cy="10" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180;
          const x1 = 10 + Math.cos(angle) * 9;
          const y1 = 10 + Math.sin(angle) * 9;
          const x2 = 10 + Math.cos(angle + 0.15) * 12;
          const y2 = 10 + Math.sin(angle + 0.15) * 12;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="2" />;
        })}
      </g>
      {/* Wordmark */}
      <text x="28" y="17" fontFamily="ui-sans-serif, system-ui" fontWeight="800" fontSize="16" letterSpacing="1" fill="currentColor">LUMBER LEAGUE</text>
    </svg>
  );
}
