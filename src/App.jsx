export default function ArgusAtlantaWebsite() {
  const services = [
    {
      title: "Dry Van Freight",
      desc: "Reliable regional and long-haul dry van solutions built for retail, distribution, and general freight across the Southeast and beyond.",
      icon: "🚛",
    },
    {
      title: "Dedicated Lanes",
      desc: "Committed capacity for businesses that need consistency, route discipline, and dependable delivery performance every week.",
      icon: "📍",
    },
    {
      title: "Fleet Support",
      desc: "Operational oversight, dispatch coordination, and scalable logistics support for growing businesses that value execution over excuses.",
      icon: "⚙️",
    },
    {
      title: "Time-Critical Shipments",
      desc: "Responsive load planning for urgent freight where timing, communication, and accountability matter most.",
      icon: "⏱️",
    },
  ];

  const stats = [
    { value: "Atlanta", label: "Strategic base" },
    { value: "24/7", label: "Dispatch visibility" },
    { value: "SE U.S.", label: "Core operating region" },
    { value: "B2B", label: "Shipper-focused service" },
  ];

  const whyUs = [
    "Straight communication with no fluff",
    "Operator mindset focused on margins and service",
    "Built for scalable freight relationships, not one-off chaos",
    "Strong Georgia positioning for Southeastern distribution",
    "Professional brand presence for serious shippers and brokers",
    "Fast quote requests and structured follow-through",
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.18),transparent_30%),radial-gradient(circle_at_left,rgba(14,165,233,0.12),transparent_25%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-6 lg:px-8">
          <header className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur">
            <div>
              <div className="text-xl font-semibold tracking-wide">Argus Atlanta</div>
              <div className="text-sm text-slate-300">Freight. Precision. Accountability.</div>
            </div>
            <nav className="hidden gap-6 text-sm text-slate-300 md:flex">
              <a href="#services" className="transition hover:text-white">Services</a>
              <a href="#about" className="transition hover:text-white">About</a>
              <a href="#why" className="transition hover:text-white">Why Us</a>
              <a href="#contact" className="transition hover:text-white">Contact</a>
            </nav>
            <a
              href="#contact"
              className="rounded-xl border border-sky-400/40 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-200 transition hover:bg-sky-500/20"
            >
              Request a Quote
            </a>
          </header>

          <div className="grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
            <div>
              <div className="mb-4 inline-flex rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.25em] text-sky-200">
                Atlanta-based logistics partner
              </div>
              <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl">
                Freight solutions built for businesses that need execution, not excuses.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                Argus Atlanta delivers disciplined freight support across Georgia and the Southeast with a focus on reliability, responsiveness, and operational clarity. We help shippers move smarter with structured logistics execution.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-white/10 transition hover:-translate-y-0.5"
                >
                  Get a Freight Quote
                </a>
                <a
                  href="#services"
                  className="rounded-2xl border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
                >
                  Explore Services
                </a>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/30 backdrop-blur">
                <div className="mb-4 text-sm uppercase tracking-[0.2em] text-slate-400">Operational focus</div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {stats.map((stat) => (
                    <div key={stat.label} className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                      <div className="text-2xl font-semibold text-white">{stat.value}</div>
                      <div className="mt-1 text-sm text-slate-400">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-[2rem] border border-sky-400/20 bg-gradient-to-br from-sky-500/10 to-transparent p-6">
                <div className="text-sm uppercase tracking-[0.2em] text-sky-200">Positioning</div>
                <p className="mt-3 text-base leading-7 text-slate-200">
                  Clean branding, disciplined service, and a management-first approach designed to win trust from shippers, brokers, and long-term business partners.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="max-w-2xl">
          <div className="text-sm uppercase tracking-[0.25em] text-sky-300">Services</div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Freight support designed for disciplined growth.</h2>
          <p className="mt-4 text-slate-300 leading-7">
            From straightforward dry van loads to structured dedicated capacity, Argus Atlanta is positioned to support businesses that value consistent communication and dependable execution.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <div key={service.title} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/20 transition hover:-translate-y-1 hover:bg-white/[0.07]">
              <div className="text-3xl">{service.icon}</div>
              <h3 className="mt-5 text-xl font-semibold">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <div className="text-sm uppercase tracking-[0.25em] text-sky-300">About us</div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">A logistics company built around clarity, control, and follow-through.</h2>
            <p className="mt-6 max-w-3xl text-slate-300 leading-8">
              Argus Atlanta is positioned as a modern freight and logistics brand based in Georgia, serving regional and broader U.S. freight needs with a strong emphasis on communication, planning, and operational discipline.
            </p>
            <p className="mt-4 max-w-3xl text-slate-300 leading-8">
              We believe strong logistics is not just about moving loads. It is about protecting timelines, reducing friction, and representing our clients professionally at every point in the chain.
            </p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8">
            <div className="text-sm uppercase tracking-[0.2em] text-slate-400">Core principles</div>
            <div className="mt-6 space-y-5">
              {[
                ["Reliability", "We prioritize commitments and delivery performance."],
                ["Responsiveness", "Clear communication reduces operational stress."],
                ["Professionalism", "Brand matters when representing client freight."],
                ["Scalability", "We build systems that support serious growth."],
              ].map(([title, desc]) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="font-semibold text-white">{title}</div>
                  <div className="mt-1 text-sm text-slate-300">{desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="why" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <div className="text-sm uppercase tracking-[0.25em] text-sky-300">Why Argus Atlanta</div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Serious enough for business. Lean enough to move fast.</h2>
            <p className="mt-5 text-slate-300 leading-8">
              We aim to offer the discipline of a professional operator with the responsiveness of a focused growth-stage company. That means less bureaucracy, faster decisions, and tighter accountability.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {whyUs.map((item) => (
              <div key={item} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5 text-slate-200">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 text-sky-300">✓</span>
                  <span className="leading-7">{item}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <div className="rounded-[2rem] border border-sky-400/20 bg-gradient-to-r from-sky-500/10 via-white/5 to-transparent p-8 md:p-12">
          <div className="max-w-3xl">
            <div className="text-sm uppercase tracking-[0.25em] text-sky-200">Built for growth</div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Need a freight partner that treats your loads like your reputation depends on them?</h2>
            <p className="mt-4 text-slate-300 leading-8">
              Let’s talk about lane requirements, shipment cadence, and how Argus Atlanta can support your operation with structured freight execution.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#contact" className="rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5">
              Request a Quote
            </a>
            <a href="mailto:operations@argusatlanta.com" className="rounded-2xl border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/5">
              operations@argusatlanta.com
            </a>
          </div>
        </div>
      </section>

      <footer id="contact" className="border-t border-white/10 bg-slate-950">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1fr_0.9fr] lg:px-8">
          <div>
            <div className="text-2xl font-semibold">Argus Atlanta</div>
            <p className="mt-4 max-w-xl text-slate-300 leading-8">
              Atlanta-based freight and logistics support for businesses seeking dependable service, cleaner communication, and scalable operational discipline.
            </p>
            <div className="mt-6 space-y-2 text-sm text-slate-400">
              <div>Atlanta, Georgia, USA</div>
              <div>operations@argusatlanta.com</div>
              <div>+1 (404) 555-0188</div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
            <div className="text-lg font-semibold">Request a Quote</div>
            <p className="mt-2 text-sm leading-7 text-slate-300">
              Share your lane, freight type, timing, and volume needs. We’ll respond with a tailored logistics discussion.
            </p>
            <form className="mt-6 grid gap-4">
              <input
                type="text"
                placeholder="Company name"
                className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-sky-400/50"
              />
              <input
                type="email"
                placeholder="Email address"
                className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-sky-400/50"
              />
              <input
                type="text"
                placeholder="Lane or shipment details"
                className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-sky-400/50"
              />
              <textarea
                rows={4}
                placeholder="Tell us what you need moved"
                className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-sky-400/50"
              />
              <button
                type="button"
                className="rounded-xl bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-90"
              >
                Submit Request
              </button>
            </form>
          </div>
        </div>
      </footer>
    </div>
  );
}
