import Image from "next/image";
import Link from "next/link";
import "../globals.css";

const company = {
  name: "Upgrade Resources",
  tagline: "Results, not résumés.",
  city: "Chesapeake, VA",
  phone: "(540) 388-9062",
  email: "karen@urrecruiting.com",
  calendar: "https://calendly.com/karen-urrecruiting/client-discovery",
  logo: "/logo.png"
};

const specialties = [
  { title: "Commercial Mechanical & Building Systems", items: ["HVAC & Plumbing", "Sheet Metal & Piping", "BIM / VDC (Revit, Navisworks)", "Commissioning & QA/QC"] },
  { title: "Workforce Solutions Sales", items: ["Selling Branch Managers", "Sales Directors & RVPs", "B2B Staffing Sales", "Account Management"] },
  { title: "Industrial Operations Leaders", items: ["Operations & Production", "Maintenance & Reliability", "Logistics & Supply Chain", "EHS & Quality"] }
];

const process = [
  { step: "01", title: "Scope + Scorecard", text: "Clarify must-haves, nice-to-haves, and deal-breakers. Define success metrics up front." },
  { step: "02", title: "Source + Hunt", text: "Boolean/X-ray, referrals, competitor mapping, and niche communities. We don’t spray-and-pray." },
  { step: "03", title: "Screen + Qualify", text: "Behavioral + technical screens aligned to your scorecard. No fluff, only signal." },
  { step: "04", title: "Close + Deliver", text: "Manage interviews, offers, and countermeasures. Keep starts on track and fallout low." }
];

const faqs = [
  { q: "What roles do you fill most often?", a: "Mechanical PMs, Superintendents, BIM/VDC, Pipefitters, Commissioning, Sales Leaders in staffing, and industrial ops leaders from supervisor to director level." },
  { q: "How fast can you deliver a shortlist?", a: "For common profiles, 5–10 business days for first slate. Niche roles vary based on market depth and complexity." },
  { q: "What markets do you cover?", a: "Primarily U.S., with strong pipelines in TX, GA, and VA. We’ll follow your footprint." },
  { q: "What’s your pricing?", a: "Straight talk: competitive direct-hire fees with performance protections. Flexible for multi-role or exclusive engagements." }
];

const Nav = () => (
  <header className="sticky top-0 z-40 bg-white/70 backdrop-blur border-b">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-brand-dark text-white grid place-items-center overflow-hidden">
          <Image src={company.logo} alt="Upgrade Resources" width={36} height={36} className="object-contain" />
        </div>
        <div>
          <p className="text-sm leading-tight text-gray-500">{company.tagline}</p>
          <h1 className="text-base font-semibold">{company.name}</h1>
        </div>
      </div>
      <nav className="hidden md:flex items-center gap-6 text-sm">
        <a href="#specialties" className="hover:opacity-80">Specialties</a>
        <a href="#process" className="hover:opacity-80">Process</a>
        <a href="#roles" className="hover:opacity-80">Roles</a>
        <a href="#jobs" className="hover:opacity-80">Jobs</a>
        <a href="#about" className="hover:opacity-80">About</a>
        <a href="#contact" className="hover:opacity-80">Contact</a>
      </nav>
      <div className="flex items-center gap-2">
        <Link href={company.calendar} target="_blank" className="rounded-2xl px-4 py-2 bg-brand-primary text-white">Book a Call</Link>
      </div>
    </div>
  </header>
);

const Section = ({ id, title, kicker, children }: { id?: string; title: string; kicker?: string; children: React.ReactNode }) => (
  <section id={id} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
    {kicker && <p className="text-sm uppercase tracking-widest text-gray-500 mb-2">{kicker}</p>}
    <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">{title}</h2>
    <div>{children}</div>
  </section>
);

export default function Page() {
  return (
    <main>
      <Nav />
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(0,0,0,0.06),transparent_70%)]" />
        <Section title="Recruiting for builders and operators who actually build and operate." kicker="Upgrade Resources">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-700">
                We place <strong>commercial mechanical & building systems pros</strong>, <strong>staffing sales leaders</strong>,
                and <strong>industrial operations managers</strong>. No resume spam. No guesswork. Just the right people, fast.
              </p>
              <div className="flex flex-wrap gap-3 text-sm">
                <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 bg-white/70">Boolean & X-ray Sourcing</span>
                <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 bg-white/70">Scorecard-Driven Hiring</span>
                <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 bg-white/70">Candidate Experience Obsessed</span>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link href={company.calendar} target="_blank" className="rounded-2xl px-5 py-3 bg-brand-primary text-white">Book an Intro Call</Link>
                <a href="#specialties" className="rounded-2xl px-5 py-3 border border-brand-primary">See What We Do</a>
                <a href="#jobs" className="rounded-2xl px-5 py-3 border border-brand-primary">View Open Roles</a>
              </div>
              <div className="flex items-center gap-6 text-sm text-gray-600 pt-4">
                <span>{company.phone}</span>
                <span>{company.email}</span>
                <span>{company.city}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {specialties.map((s, i) => (
                <div key={i} className="rounded-2xl shadow-sm border p-5">
                  <h3 className="font-semibold mb-3">{s.title}</h3>
                  <ul className="space-y-2 text-sm text-gray-600">
                    {s.items.map((it, j) => (<li key={j}>• {it}</li>))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Section>
      </div>

      {/* Jobs */}
      <Section id="jobs" title="Open roles" kicker="We're hiring for clients now">
        <div className="grid lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2">
            <div className="rounded-2xl border overflow-hidden bg-white shadow-sm">
              <div className="px-4 py-3 border-b flex items-center justify-between bg-brand-primary text-white">
                <h3 className="font-semibold">Live job board</h3>
                <a href="https://upgraderesources.skima.ai/" target="_blank" className="text-sm underline">Open in new tab</a>
              </div>
              <div className="aspect-[16/10] w-full">
                <iframe src="https://upgraderesources.skima.ai/" title="Upgrade Resources Job Board" className="w-full h-full" loading="lazy"></iframe>
              </div>
              <div className="p-4 text-xs text-gray-500">If the board doesn’t load in your browser, use the link above.</div>
            </div>
          </div>
          <div className="lg:col-span-1">
            <div className="rounded-2xl border p-6 bg-white shadow-sm space-y-4">
              <h4 className="font-semibold">Didn’t see the perfect fit?</h4>
              <p className="text-sm text-gray-700">Send your resume and target roles. We’ll reach out when something aligned opens up.</p>
              <form onSubmit={(e)=>e.preventDefault()} className="space-y-3">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Name</label>
                  <input className="w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-accent/40" placeholder="Jane Candidate" />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Email</label>
                  <input type="email" className="w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-accent/40" placeholder="you@email.com" />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Desired roles</label>
                  <input className="w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-accent/40" placeholder="e.g., BIM Detailer, Selling Branch Manager" />
                </div>
                <button className="w-full rounded-2xl bg-brand-primary hover:opacity-90 text-white px-4 py-2">Submit</button>
                <p className="text-xs text-gray-500">We respond within one business day.</p>
              </form>
            </div>
            <div className="mt-4">
              <a href="https://upgraderesources.skima.ai/" target="_blank" className="w-full inline-block text-center rounded-2xl bg-brand-primary hover:opacity-90 text-white px-4 py-2">View all jobs</a>
            </div>
          </div>
        </div>
      </Section>

      {/* Specialties */}
      <Section id="specialties" title="Where we win" kicker="Specialties">
        <div className="grid md:grid-cols-3 gap-6">
          {specialties.map((s, i) => (
            <div key={i} className="rounded-2xl border shadow-sm p-6">
              <h3 className="font-semibold text-lg mb-3">{s.title}</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                {s.items.map((it, j) => (<li key={j}>• {it}</li>))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Roles */}
      <Section id="roles" title="Recent & common searches" kicker="Examples">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            "Mechanical Project Manager",
            "BIM Detailer / VDC Coordinator",
            "Journeyman Pipefitter",
            "Commissioning Technician",
            "Plumbing & Sheet Metal Superintendent",
            "Selling Branch Manager (Staffing)",
            "Sales Director / RVP (Staffing)",
            "QA/QC Coordinator",
            "Trimble Layout Operator",
            "Industrial Operations Manager",
          ].map((role, i) => (
            <div key={i} className="rounded-2xl border bg-white p-4 text-sm flex items-center justify-between">
              <span className="text-gray-800">{role}</span>
              <span>→</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Process */}
      <Section id="process" title="Our process, minus the fluff" kicker="How we work">
        <div className="grid md:grid-cols-4 gap-4">
          {process.map((p, i) => (
            <div key={i} className="rounded-2xl border p-6">
              <div className="text-xs text-gray-500 mb-2">{p.step}</div>
              <h3 className="font-semibold mb-2">{p.title}</h3>
              <p className="text-sm text-gray-600">{p.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* About */}
      <Section id="about" title="About Upgrade Resources" kicker="Who we are">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-4 text-gray-700">
            <p>
              Founded in 2025, Upgrade Resources is a direct recruiting partner focused on
              <strong> commercial mechanical & building systems</strong>,
              <strong> staffing sales leadership</strong>, and
              <strong> industrial operations</strong>. We keep it simple: high-signal sourcing, rigorous screening, and tight execution.
            </p>
            <ul className="space-y-2 text-sm">
              <li>• U.S. coverage with strength in TX, GA, VA</li>
              <li>• Scorecard-driven, compensation-savvy closing</li>
              <li>• Transparent updates and branded weekly reporting</li>
            </ul>
          </div>
          <div className="rounded-2xl border p-6">
            <h3 className="font-semibold mb-3">Quick facts</h3>
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
              <div className="rounded-xl bg-slate-50 p-3">
                <div className="text-xs text-gray-500">Founded</div>
                <div className="font-medium">May 2025</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <div className="text-xs text-gray-500">Focus</div>
                <div className="font-medium">Direct hire & leadership</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <div className="text-xs text-gray-500">Approach</div>
                <div className="font-medium">Results, not résumés</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <div className="text-xs text-gray-500">HQ</div>
                <div className="font-medium">{company.city}</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" title="Contact" kicker="Let’s talk">
        <div className="grid md:grid-cols-5 gap-8 items-start">
          <div className="md:col-span-2 space-y-3 text-sm text-gray-700">
            <div>{company.phone}</div>
            <div>{company.email}</div>
            <div>{company.city}</div>
            <div className="pt-2">
              <Link href={company.calendar} target="_blank" className="rounded-2xl px-4 py-2 bg-brand-primary text-white">Book a Call</Link>
            </div>
          </div>
          <div className="md:col-span-3">
            <form className="bg-white rounded-2xl border p-6 shadow-sm space-y-4" onSubmit={(e)=>e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Name</label>
                  <input required className="w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-accent/40" placeholder="Jane Smith" />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Company</label>
                  <input className="w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-accent/40" placeholder="Acme Mechanical" />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Email</label>
                  <input type="email" required className="w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-accent/40" placeholder="you@company.com" />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Phone</label>
                  <input className="w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-accent/40" placeholder="(555) 123-4567" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm text-gray-600 mb-1">What do you need to hire?</label>
                  <textarea rows={4} className="w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-accent/40" placeholder="Tell us about the role(s), location(s), timeline, and budget." />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="rounded-2xl px-4 py-2 bg-brand-primary text-white">Send</button>
                <span className="text-xs text-gray-500">We’ll reply within one business day.</span>
              </div>
            </form>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-sm text-gray-600 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-brand-dark text-white grid place-items-center overflow-hidden">
              <Image src={company.logo} alt="UR" width={28} height={28} className="object-contain" />
            </div>
            <span>{company.name} © {new Date().getFullYear()}</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#specialties" className="hover:opacity-80">Specialties</a>
            <a href="#process" className="hover:opacity-80">Process</a>
            <a href="#faq" className="hover:opacity-80">FAQ</a>
            <Link href={company.calendar} target="_blank" className="hover:opacity-80">Book</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
