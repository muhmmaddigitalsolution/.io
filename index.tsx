import { createFileRoute } from "@tanstack/react-router";
import logo from "@/assets/muhammad-logo-icon.png.asset.json";
import { Link } from "@tanstack/react-router";
import { ServicesMascot } from "@/components/ServicesMascot";
import { useState, type FormEvent } from "react";
import {
  ArrowLeft, ArrowRight, Megaphone, Code2, Palette, Search, Filter, Workflow, Box, Check, MessageCircle,
} from "lucide-react";

const WA = "https://wa.me/923299408341";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Muhammad Digital Solution — Ads, Websites & 3D AR Menus" },
      { name: "description", content: "Digital marketing agency: ads that get results, websites that convert, SEO, funnels, automation and 3D WebAR menus." },
      { property: "og:title", content: "Muhammad Digital Solution" },
      { property: "og:description", content: "Ads, websites, SEO, automation and 3D WebAR menus that grow your business." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: "https://xamdigital.com/wp-content/uploads/2022/08/114.jpg" },
      { name: "twitter:image", content: "https://xamdigital.com/wp-content/uploads/2022/08/114.jpg" },
    ],
  }),
  component: Index,
});

const slides = [
  { img: "https://xamdigital.com/wp-content/uploads/2022/08/114.jpg", pre: "We design that", big: "convert", cta: "Work with us", href: "#contact" },
  { img: "https://xamdigital.com/wp-content/uploads/2022/08/1802.jpg", pre: "We run ads that", big: "get results", cta: "Hire us", href: "#contact" },
  { img: "https://xamdigital.com/wp-content/uploads/2022/08/702.jpg", pre: "New · Pioneers of", big: "3D AR Menus", cta: "See the 3D menus", href: "#webar" },
];

const markets = [
  { code: "INTL", title: "For International Businesses", lead: "A full marketing team — design, video, ads and social —", bold: "for less than the cost of one local hire.", cta: "Book your free strategy call", items: ["Serving clients in the US, UK, UAE and beyond", "We work around your time zone", "Clear monthly reports on every dollar spent", "Easy online payments"] },
  { code: "PK", title: "For Pakistan", lead: "The same team trusted by international brands —", bold: "now powering businesses in Lahore, Karachi and Islamabad.", cta: "Get started today", items: ["Based in Lahore — meet us in person", "Complete packages: design, social, ads & web", "WhatsApp-first support", "Local payment options"] },
];

const news = [
  { t: "Why 3D WebAR Menus Are Coming to Lahore's Cafés", d: "How scan-to-view 3D dishes are changing the way diners choose what to order — no app, no download, just a phone camera." },
  { t: "What a Digital Marketing Agency Should Actually Report to You", d: "Beyond likes and reach — the numbers that actually tell you if your ad spend is working." },
  { t: "Getting Your Restaurant Found — On Google and On AI Search", d: "How local food businesses are showing up not just in search results, but in AI assistant answers too." },
];

function Index() {
  const [i, setI] = useState(0);
  const s = slides[i] ?? slides[0];
  if (!s) return null;
  const go = (d: number) => setI((p) => (p + d + slides.length) % slides.length);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = `Hi, I'm ${String(f.get("name") ?? "")}.\n${String(f.get("message") ?? "")}`;
    window.open(`${WA}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-30 border-b border-border/60 bg-background/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-2 font-display font-extrabold leading-none tracking-tight"><img src={logo.url} alt="Muhammad Digital Solution logo" className="h-10 w-10" /><span><span className="block text-primary">MUHAMMAD</span><span className="block text-[10px] tracking-[0.2em] text-muted-foreground">DIGITAL SOLUTION</span></span></a>
          <nav className="hidden gap-8 text-sm text-muted-foreground md:flex">
            <Link to="/services" className="hover:text-foreground">Services</Link>
            <a href="#webar" className="hover:text-foreground">Portfolio</a>
            <a href="#markets" className="hover:text-foreground">Pricing</a>
            <a href="#news" className="hover:text-foreground">News</a>
            <Link to="/contact" className="hover:text-foreground">Contact Us</Link>
          </nav>
          <Link to="/contact" className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">Contact Us</Link>
        </div>
      </header>

      <section id="top" className="relative flex min-h-[92vh] items-end overflow-hidden">
        <img src={s.img} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/60 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-20">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">{s.pre}</p>
          <h1 className="mt-3 font-display text-6xl font-extrabold uppercase leading-none md:text-9xl">{s.big}</h1>
          <div className="mt-10 flex items-center gap-4">
            <a href={s.href} className="rounded-full bg-primary px-7 py-3 font-semibold text-primary-foreground hover:opacity-90">{s.cta}</a>
            <button aria-label="Previous slide" onClick={() => go(-1)} className="rounded-full border border-border p-3 hover:bg-secondary"><ArrowLeft className="h-5 w-5" /></button>
            <button aria-label="Next slide" onClick={() => go(1)} className="rounded-full border border-border p-3 hover:bg-secondary"><ArrowRight className="h-5 w-5" /></button>
            <span className="text-sm text-muted-foreground">{i + 1} / {slides.length}</span>
          </div>
        </div>
      </section>

      <ServicesMascot />

      <section id="webar" className="border-y border-border bg-card/50">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">In progress</p>
          <h2 className="mt-3 font-display text-4xl font-bold">Currently building</h2>
          <div className="mt-10 rounded-2xl border border-primary/40 bg-background p-8 md:p-12">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase text-primary"><span className="h-2 w-2 animate-pulse rounded-full bg-primary" />Live build</span>
            <h3 className="mt-4 text-2xl font-semibold md:text-3xl">3D WebAR Menu — Café & Restaurant Client</h3>
            <p className="mt-3 max-w-2xl text-muted-foreground">A café in Lahore is piloting our 3D menu prototype right now. Full case study coming once it launches.</p>
          </div>
        </div>
      </section>

      <section id="markets" className="mx-auto max-w-6xl px-6 py-24">
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary"><span className="h-px w-8 bg-primary" />Two markets. One team.</p>
        <h2 className="mt-4 font-display text-5xl font-extrabold leading-tight md:text-6xl">Wherever you are,<br />we're built for you.</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {markets.map((m, idx) => (
            <div key={m.code} className={`relative overflow-hidden rounded-3xl border p-10 ${idx === 0 ? "border-primary/50 bg-linear-to-br from-primary/15 to-card" : "border-border bg-card"}`}>
              <img src={logo.url} alt="" aria-hidden className="pointer-events-none absolute -bottom-10 -right-10 w-56 opacity-[0.06]" />
              <p className="text-sm font-semibold text-muted-foreground">{m.code}</p>
              <h3 className="mt-4 font-display text-3xl font-bold">{m.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{m.lead} <strong className="text-foreground">{m.bold}</strong></p>
              <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                {m.items.map((it) => <li key={it} className="flex gap-3"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{it}</li>)}
              </ul>
              {idx === 0 ? (
                <Link to="/pricing/international" className="mt-8 inline-block rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground after:absolute after:inset-0 hover:opacity-90">See international pricing</Link>
              ) : (
                <Link to="/contact" className="mt-8 inline-block rounded-full border border-border px-6 py-3 text-sm font-semibold after:absolute after:inset-0 hover:bg-secondary">{m.cta}</Link>
              )}
            </div>
          ))}
        </div>
      </section>

      <section id="news" className="mx-auto max-w-7xl px-6 pb-24">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">News</p>
        <h2 className="mt-3 font-display text-4xl font-bold">Latest updates</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {news.map((n) => (
            <article key={n.t} className="rounded-2xl border border-border bg-card p-8">
              <h3 className="text-xl font-semibold leading-snug">{n.t}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{n.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="border-t border-border bg-card/50">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2">
          <div>
            <h2 className="font-display text-5xl font-extrabold md:text-6xl">Have a project in mind?</h2>
            <p className="mt-4 text-muted-foreground">Tell us about it — we reply fast on WhatsApp.</p>
            <a href={WA} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 font-semibold text-primary-foreground hover:opacity-90"><MessageCircle className="h-5 w-5" />Let's discuss</a>
            <p className="mt-4 text-sm text-muted-foreground">+92 329 9408341</p>
          </div>
          <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-border bg-background p-8">
            <label className="block text-sm">Your name<input name="name" required className="mt-2 w-full rounded-lg border border-input bg-card px-4 py-3 outline-hidden focus:border-primary" /></label>
            <label className="block text-sm">Message<textarea name="message" required rows={5} className="mt-2 w-full rounded-lg border border-input bg-card px-4 py-3 outline-hidden focus:border-primary" /></label>
            <button type="submit" className="w-full rounded-full bg-primary py-3 font-semibold text-primary-foreground hover:opacity-90">Send on WhatsApp</button>
          </form>
        </div>
      </section>

      <footer className="py-8 text-center text-sm text-muted-foreground">© {new Date().getFullYear()} Muhammad Digital Solution</footer>
    </div>
  );
}
