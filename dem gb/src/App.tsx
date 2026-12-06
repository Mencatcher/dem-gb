import { useEffect, useState, type ReactNode } from "react";

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return <div className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

const features = [
  { i: "🧵", t: "Heavyweight Cotton", d: "420gsm brushed fleece that drapes cleanly and holds its shape wash after wash." },
  { i: "✨", t: "Tailored Silhouette", d: "Relaxed, never sloppy. A modest cut designed for confidence in every room." },
  { i: "🌱", t: "Responsibly Made", d: "Organic cotton, recycled poly blends and fair-wage partner workshops." },
  { i: "🎨", t: "Signature Palette", d: "Ocean blues and blush pinks crafted for the in-between years of growing up." },
  { i: "🛡️", t: "Built to Last", d: "Double-stitched seams, reinforced cuffs and a lifetime pilling guarantee." },
  { i: "🌍", t: "Worldwide Shipping", d: "Delivered to 90+ countries with free returns within 30 days." },
];

const products = [
  { n: "Classic Navy", p: 59, c: "from-blue-900 to-blue-600" },
  { n: "Sky Calm", p: 59, c: "from-sky-400 to-blue-300" },
  { n: "Blush Grace", p: 59, c: "from-pink-400 to-rose-300" },
  { n: "Twilight Fade", p: 69, c: "from-blue-400 to-pink-400" },
];

const testimonials = [
  { q: "Finally a hoodie my daughter loves that I love too. Elegant, soft and modest.", n: "Amara O.", r: "Parent, Lagos" },
  { q: "I wear mine to school and church. It just looks put-together.", n: "Daniel K., 16", r: "Toronto" },
  { q: "The pink is so soft and the fit is perfect. Got compliments all week!", n: "Sofia L., 14", r: "Madrid" },
];

const plans = [
  { n: "Essential", p: 59, f: ["1 Signature hoodie", "Choice of 4 colours", "Free returns"], hot: false },
  { n: "Duo", p: 99, f: ["2 hoodies (mix & match)", "Embroidered initials", "Free express shipping", "Gift-ready box"], hot: true },
  { n: "Family", p: 179, f: ["4 hoodies", "Custom embroidery", "Priority support", "Lifetime guarantee"], hot: false },
];

const faqs = [
  { q: "What sizes are available?", a: "Youth sizes 8 to 18, plus XS–L for older teens. Our size guide helps you choose by height and age." },
  { q: "How do I care for my hoodie?", a: "Machine wash cold, inside out, and tumble dry low. The fleece stays soft for years." },
  { q: "Do you ship internationally?", a: "Yes — to 90+ countries, with tracked delivery in 3–10 business days." },
  { q: "What is your return policy?", a: "Free returns and exchanges within 30 days, no questions asked." },
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState<number | null>(0);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onS = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onS);
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.15 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => { window.removeEventListener("scroll", onS); io.disconnect(); };
  }, []);

  const links = ["Features", "Shop", "Reviews", "Pricing", "FAQ"];

  return (
    <div className="bg-brand min-h-screen overflow-x-hidden">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 bg-white px-3 py-2 rounded">Skip to content</a>
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-0">
        <div className="blob absolute top-20 -left-20 w-80 h-80 rounded-full bg-blue-300/50" />
        <div className="blob absolute top-1/2 right-0 w-96 h-96 rounded-full bg-pink-300/50" style={{ animationDelay: "-6s" }} />
      </div>

      <header className={`fixed inset-x-0 top-0 z-40 transition-all ${scrolled ? "py-2" : "py-4"}`}>
        <nav className={`mx-auto max-w-6xl px-4 sm:px-6 flex items-center justify-between rounded-2xl transition-all ${scrolled ? "glass shadow-lg shadow-blue-200/40 mx-3 sm:mx-auto py-2" : "py-2"}`} aria-label="Main">
          <a href="#" className="font-bold text-xl tracking-tight"><span className="text-grad">Dem</span> Hooded</a>
          <ul className="hidden md:flex gap-8 text-sm text-slate-600">
            {links.map((l) => <li key={l}><a href={`#${l.toLowerCase()}`} className="hover:text-slate-900 transition">{l}</a></li>)}
          </ul>
          <a href="#pricing" className="hidden md:inline-flex btn-grad text-white text-sm font-medium px-5 py-2.5 rounded-full shadow-md hover:shadow-pink-300/60 hover:scale-105 transition">Shop Now</a>
          <button className="md:hidden p-2" aria-label="Toggle menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>
            <span className="block w-6 h-0.5 bg-slate-800 mb-1.5" /><span className="block w-6 h-0.5 bg-slate-800 mb-1.5" /><span className="block w-4 h-0.5 bg-slate-800" />
          </button>
        </nav>
        {menu && (
          <div className="md:hidden glass mx-3 mt-2 rounded-2xl p-4 flex flex-col gap-3">
            {links.map((l) => <a key={l} onClick={() => setMenu(false)} href={`#${l.toLowerCase()}`} className="py-1">{l}</a>)}
            <a href="#pricing" onClick={() => setMenu(false)} className="btn-grad text-white text-center rounded-full py-2.5">Shop Now</a>
          </div>
        )}
      </header>

      <main id="main" className="relative">
        {/* Hero */}
        <section className="pt-32 pb-20 px-4 sm:px-6 mx-auto max-w-6xl grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Reveal><span className="glass inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full text-slate-700"><span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse" /> New Season · Youth Collection</span></Reveal>
            <Reveal delay={100}><h1 className="mt-6 text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05]">Grow up in <span className="text-grad">class.</span><br />Dress with decency.</h1></Reveal>
            <Reveal delay={200}><p className="mt-6 text-lg text-slate-600 max-w-lg">Dem Hooded crafts premium hoodies for boys and girls who carry themselves with quiet confidence — soft as comfort, sharp as character.</p></Reveal>
            <Reveal delay={300}>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#shop" className="btn-grad text-white font-medium px-7 py-3.5 rounded-full shadow-lg shadow-pink-300/40 hover:scale-105 transition">Shop the Collection →</a>
                <a href="#features" className="glass font-medium px-7 py-3.5 rounded-full hover:bg-white/80 transition">Why Dem Hooded</a>
              </div>
            </Reveal>
            <Reveal delay={400}><div className="mt-10 flex items-center gap-4 text-sm text-slate-600"><div className="flex -space-x-2">{["bg-blue-400","bg-pink-400","bg-indigo-400","bg-rose-300"].map(c=><span key={c} className={`w-8 h-8 rounded-full ring-2 ring-white ${c}`} />)}</div><span><b className="text-slate-900">★ 4.9</b> from 12,000+ young customers</span></div></Reveal>
          </div>
          <Reveal delay={200} className="relative">
            <div className="absolute -inset-4 rounded-[2.5rem] btn-grad opacity-30 blur-2xl" />
            <img src="/images/hero.jpg" alt="Teen boy in blue hoodie and teen girl in pink hoodie" className="relative rounded-[2rem] shadow-2xl w-full aspect-[4/5] object-cover" />
            <div className="glass absolute -bottom-6 -left-4 sm:left-6 rounded-2xl px-5 py-4 shadow-xl">
              <p className="text-xs text-slate-500">Free shipping worldwide</p><p className="font-semibold">90+ countries 🌍</p>
            </div>
          </Reveal>
        </section>

        {/* Social proof */}
        <section aria-label="As featured in" className="py-10 border-y border-white/60 overflow-hidden">
          <p className="text-center text-xs uppercase tracking-[0.25em] text-slate-500 mb-6">Loved by families & featured in</p>
          <div className="flex w-max marquee gap-16 text-2xl font-semibold text-slate-400">
            {[...Array(2)].flatMap((_, k) => ["VOGUE TEEN", "HYPEBEAST", "GQ YOUTH", "ELLE", "COMPLEX", "TEEN STYLE"].map((b) => <span key={b + k}>{b}</span>))}
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-24 px-4 sm:px-6 mx-auto max-w-6xl">
          <Reveal className="text-center max-w-2xl mx-auto"><p className="text-sm font-semibold text-pink-600">Crafted with intention</p><h2 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight">Every detail, <span className="text-grad">considered.</span></h2></Reveal>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <Reveal key={f.t} delay={i * 80}>
                <div className="glass rounded-3xl p-7 h-full hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-200/50 transition duration-300 group">
                  <div className="w-12 h-12 rounded-2xl btn-grad grid place-items-center text-2xl group-hover:rotate-6 transition">{f.i}</div>
                  <h3 className="mt-5 font-semibold text-lg">{f.t}</h3><p className="mt-2 text-slate-600 text-sm leading-relaxed">{f.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Showcase */}
        <section id="shop" className="py-24 px-4 sm:px-6 mx-auto max-w-6xl">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"><div><p className="text-sm font-semibold text-blue-600">The Collection</p><h2 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight">Find your shade.</h2></div><p className="text-slate-600 max-w-sm">Four signature colourways, from deep ocean to soft blush — designed for every personality.</p></Reveal>
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map((p, i) => (
              <Reveal key={p.n} delay={i * 100}>
                <article className="group glass rounded-3xl p-3 hover:shadow-2xl hover:shadow-pink-200/50 transition">
                  <div className={`relative aspect-square rounded-2xl bg-gradient-to-br ${p.c} grid place-items-center overflow-hidden`}>
                    <svg viewBox="0 0 100 100" className="w-2/3 drop-shadow-xl group-hover:scale-110 transition duration-500" aria-hidden><path d="M35 15 Q50 5 65 15 L85 30 L80 50 L72 46 L72 90 L28 90 L28 46 L20 50 L15 30 Z" fill="white" fillOpacity=".9"/><path d="M40 16 Q50 30 60 16" stroke="#cbd5e1" strokeWidth="2" fill="none"/><rect x="38" y="60" width="24" height="12" rx="3" fill="#e2e8f0"/></svg>
                  </div>
                  <div className="flex justify-between items-center px-2 pt-4 pb-2"><h3 className="font-medium text-sm sm:text-base">{p.n}</h3><span className="font-semibold">${p.p}</span></div>
                  <a href="#pricing" className="block text-center text-sm rounded-full py-2 bg-slate-900 text-white opacity-90 group-hover:opacity-100 group-hover:btn-grad transition">Add to bag</a>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Benefits */}
        <section className="py-24 px-4 sm:px-6 mx-auto max-w-6xl grid lg:grid-cols-2 gap-12 items-center">
          <Reveal><img src="/images/products.jpg" alt="Stack of navy, blue and pink hoodies" className="rounded-[2rem] shadow-2xl w-full aspect-square object-cover" /></Reveal>
          <div>
            <Reveal><h2 className="text-3xl sm:text-5xl font-bold tracking-tight">Style that <span className="text-grad">respects</span> who they're becoming.</h2></Reveal>
            <ul className="mt-8 space-y-5">
              {[["Modest by design","Full coverage, thoughtful lengths — appropriate anywhere."],["Parent-approved quality","Pieces that last through growth spurts and hand-me-downs."],["Confidence, not attention","Understated elegance that lets character speak first."]].map(([t,d],i)=>(
                <Reveal key={t} delay={i*120}><li className="flex gap-4"><span className="shrink-0 w-8 h-8 rounded-full btn-grad text-white grid place-items-center text-sm">✓</span><div><h3 className="font-semibold">{t}</h3><p className="text-slate-600 text-sm mt-1">{d}</p></div></li></Reveal>
              ))}
            </ul>
            <Reveal delay={400}><div className="mt-10 grid grid-cols-3 gap-4 text-center">{[["12k+","Happy teens"],["90+","Countries"],["4.9★","Avg rating"]].map(([a,b])=><div key={b} className="glass rounded-2xl py-4"><p className="text-2xl font-bold text-grad">{a}</p><p className="text-xs text-slate-500">{b}</p></div>)}</div></Reveal>
          </div>
        </section>

        {/* Testimonials */}
        <section id="reviews" className="py-24 px-4 sm:px-6 mx-auto max-w-6xl">
          <Reveal className="text-center"><h2 className="text-3xl sm:text-5xl font-bold tracking-tight">Worn with pride, <span className="text-grad">worldwide.</span></h2></Reveal>
          <div className="mt-12 grid md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <Reveal key={t.n} delay={i * 120}><figure className="glass rounded-3xl p-7 h-full hover:-translate-y-1 transition"><div className="text-pink-500" aria-label="5 stars">★★★★★</div><blockquote className="mt-4 text-slate-700 leading-relaxed">"{t.q}"</blockquote><figcaption className="mt-6 flex items-center gap-3"><span className="w-10 h-10 rounded-full btn-grad grid place-items-center text-white font-semibold">{t.n[0]}</span><span><b className="block text-sm">{t.n}</b><span className="text-xs text-slate-500">{t.r}</span></span></figcaption></figure></Reveal>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-24 px-4 sm:px-6 mx-auto max-w-6xl">
          <Reveal className="text-center"><h2 className="text-3xl sm:text-5xl font-bold tracking-tight">Simple, honest pricing.</h2><p className="mt-3 text-slate-600">Bundle and save — perfect for siblings and best friends.</p></Reveal>
          <div className="mt-12 grid md:grid-cols-3 gap-5 items-center">
            {plans.map((p, i) => (
              <Reveal key={p.n} delay={i * 120}>
                <div className={`rounded-3xl p-8 transition hover:-translate-y-1 ${p.hot ? "btn-grad text-white shadow-2xl shadow-pink-300/50 md:scale-105" : "glass"}`}>
                  {p.hot && <span className="text-xs bg-white/25 px-3 py-1 rounded-full">Most popular</span>}
                  <h3 className="mt-3 font-semibold text-lg">{p.n}</h3>
                  <p className="mt-2"><span className="text-5xl font-bold">${p.p}</span></p>
                  <ul className="mt-6 space-y-3 text-sm">{p.f.map((f) => <li key={f}>✓ {f}</li>)}</ul>
                  <button className={`mt-8 w-full rounded-full py-3 font-medium transition hover:scale-[1.02] ${p.hot ? "bg-white text-pink-600" : "bg-slate-900 text-white"}`}>Choose {p.n}</button>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-24 px-4 sm:px-6 mx-auto max-w-3xl">
          <Reveal className="text-center"><h2 className="text-3xl sm:text-5xl font-bold tracking-tight">Questions? Answered.</h2></Reveal>
          <div className="mt-10 space-y-3">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 80}>
                <div className="glass rounded-2xl">
                  <button className="w-full flex justify-between items-center text-left p-5 font-medium" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                    {f.q}<span className={`text-xl transition ${open === i ? "rotate-45 text-pink-500" : ""}`}>+</span>
                  </button>
                  <div className={`grid transition-all duration-300 ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}><p className="overflow-hidden px-5 text-slate-600 text-sm">{f.a}<span className="block h-5" /></p></div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-4 sm:px-6">
          <Reveal className="mx-auto max-w-5xl rounded-[2.5rem] btn-grad p-10 sm:p-16 text-center text-white relative overflow-hidden shadow-2xl shadow-blue-300/50">
            <div aria-hidden className="blob absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/30" />
            <h2 className="relative text-3xl sm:text-5xl font-bold tracking-tight">Join the Dem Hooded family.</h2>
            <p className="relative mt-4 text-white/90">Get 15% off your first order and early access to new drops.</p>
            {sent ? <p className="relative mt-8 font-semibold">🎉 Welcome! Check your inbox for your code.</p> : (
              <form className="relative mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => { e.preventDefault(); if (email) setSent(true); }}>
                <label htmlFor="em" className="sr-only">Email</label>
                <input id="em" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" className="flex-1 rounded-full px-5 py-3.5 text-slate-900 bg-white/95 outline-none focus:ring-4 focus:ring-white/50" />
                <button className="rounded-full px-6 py-3.5 bg-slate-900 font-medium hover:scale-105 transition">Get 15% off</button>
              </form>
            )}
          </Reveal>
        </section>
      </main>

      <footer className="relative border-t border-white/60 py-12 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl grid sm:grid-cols-4 gap-8 text-sm">
          <div className="sm:col-span-2"><p className="font-bold text-xl"><span className="text-grad">Dem</span> Hooded</p><p className="mt-3 text-slate-600 max-w-xs">Premium hoodies for youth who lead with decency and class.</p></div>
          <div><p className="font-semibold mb-3">Shop</p><ul className="space-y-2 text-slate-600"><li><a href="#shop">Collection</a></li><li><a href="#pricing">Bundles</a></li><li><a href="#faq">Size guide</a></li></ul></div>
          <div><p className="font-semibold mb-3">Company</p><ul className="space-y-2 text-slate-600"><li><a href="#">About</a></li><li><a href="#">Sustainability</a></li><li><a href="#">Contact</a></li></ul></div>
        </div>
        <p className="mx-auto max-w-6xl mt-10 text-xs text-slate-500">© {new Date().getFullYear()} Dem Hooded. All rights reserved.</p>
      </footer>
    </div>
  );
}
