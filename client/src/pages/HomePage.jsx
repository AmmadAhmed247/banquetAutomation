import { useEffect, useRef, useState } from "react";
import { Users, Mic, Bot, MessageCircle, Repeat, Code2, Globe, Smartphone, ArrowRight, Star, Clock, Sparkles, CheckCircle2, Mail, PhoneCall, Puzzle, Pause, Play } from "lucide-react";

// Replace with your real details
const WHATSAPP = "https://wa.me/923133125027";
const EMAIL = "ammadwork123@gmail.com";

const NAV = [["Services", "services"], ["Automation", "automation"], ["Process", "process"], ["Contact", "contact"]];

const SERVICES = [
  ["Voice AI agents", "Answer and make calls, book appointments and qualify leads, day or night."],
  ["Custom AI agents", "An assistant built around your daily tasks: research, replies, reports and follow-ups."],
  ["WhatsApp automation", "Instant replies, order updates, reminders and lead capture inside WhatsApp."],
  ["Repetitive task automation", "Data entry, invoicing and copy-paste work handled without your team."],
  ["Custom software", "Dashboards, CRMs and internal tools shaped to how you already work."],
  ["Websites", "Fast, clear sites that turn visitors into enquiries."],
  ["Mobile apps", "Android and iOS apps, from first screen to app store launch."],
];

const STEPS = [
  ["We listen", "You show us the work that eats your time."],
  ["We map it", "We pick the tasks worth automating first and agree on scope and price."],
  ["We build", "You test a working version early and ask for changes."],
  ["We run it", "We launch, watch how it performs and keep improving it."],
];


const ROWS = [
  ["01", "Turn repetitive work into work that runs itself", "Invoices, data entry, reminders and follow-ups happen without anyone chasing them.", "New client", ["Request received", "Owner assigned", "Welcome message sent", "Sheet updated"]],
  ["02", "Talk to every customer, at any hour", "Voice agents and WhatsApp automation reply, book and hand over to your team when needed.", "WhatsApp chat", ["“Is this available?”", "“Yes. Shall I reserve it?”", "“Please do.”", "Order added to your system"]],
  ["03", "Software shaped around your business", "Custom tools, websites and mobile apps that connect to the agents doing the work.", "Your dashboard", ["Leads in one list", "Tasks by owner", "Call summaries", "Daily report"]],
];

const TOOLS = ["WhatsApp", "Google Workspace", "Slack", "Notion", "HubSpot", "Zapier", "Stripe", "Shopify"];

const INDUSTRIES = ["Clinics", "Real estate", "Online stores", "Restaurants", "Agencies", "Schools", "Logistics"];

const ICONS = [Mic, Bot, MessageCircle, Repeat, Code2, Globe, Smartphone];

const REVIEWS = [
  ["teamstackxyz", "Thailand", 5, "3 days", "Really matched the level of hustle we needed on a last minute project, truly thankful he could turn it around in the time we needed, currently spinning up a second project with him right now, highly recommended for anything web3 payments related."],
  ["richardhowar876", "United States", 5, "4 days", "Great job! Seller was very informative and helpful. End product came out great! Highly recommend"],
  ["aaron3123", "United States", 5, "3 weeks", "Ahmad is very professional and solution-based any obstacle that presented itself Ahmad displayed great problem solving skills"],
  ["aziz_mudhi", "Saudi Arabia", 5, "2 weeks", "Thank you ahmed"],
];

const JOBS = [[PhoneCall, "Calls"], [MessageCircle, "Chats"], [Mail, "Emails"], [Repeat, "Data entry"], [Globe, "Leads"], [Clock, "Reminders"]];

// Endless row: two identical halves, moved by exactly one half
const Loop = ({ items, render, speed, repeat = 1 }) => {
  const half = Array.from({ length: repeat }, () => items).flat();
  return (
    <div className="loop">
      <div className="rail" style={{ animationDuration: `${speed}s` }}>
        {[...half, ...half].map((item, i) => (
          <div className="slide" key={i} aria-hidden={i >= items.length}>{render(item, i % items.length)}</div>
        ))}
      </div>
    </div>
  );
};

// The same cubes are drawn twice and clipped in half, so they change at the AI gate
const Belt = ({ done }) => (
  <div className={`belt ${done ? "done" : "todo"}`} aria-hidden="true">
    {JOBS.map(([Icon, label], i) => (
      <div className="mover" key={label} style={{ animationDelay: `${-i * 3}s` }}>
        <div className="cube">
          <div className="face front">{done ? <CheckCircle2 size={34} /> : <Icon size={34} />}<span>{label}</span></div>
          <div className="face side" />
          <div className="face lid" />
        </div>
      </div>
    ))}
  </div>
);

// "How we work": a road that draws itself as the visitor scrolls
const Road = () => {
  const box = useRef(null);
  const line = useRef(null);
  const dot = useRef(null);
  const [size, setSize] = useState({ w: 1000, h: 1500 });
  const [reached, setReached] = useState(0);
  const { w, h } = size;
  const small = w < 700;
  const cx = small ? 34 : w / 2;
  const amp = small ? 14 : Math.min(130, w * 0.12);
  const points = [[cx, 0], ...STEPS.map((_, i) => [cx + (i % 2 ? -amp : amp), (h * (2 * i + 1)) / 8]), [cx, h]];
  const d = points.slice(1).reduce((path, [x, y], i) => {
    const [px, py] = points[i];
    const mid = (py + y) / 2;
    return `${path} C ${px} ${mid}, ${x} ${mid}, ${x} ${y}`;
  }, `M ${cx} 0`);

  useEffect(() => {
    const measure = () => setSize({ w: box.current.clientWidth, h: box.current.clientHeight });
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const update = () => {
      const top = box.current.getBoundingClientRect().top;
      const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - top) / h));
      const length = line.current.getTotalLength();
      const tip = line.current.getPointAtLength(length * progress);
      line.current.style.strokeDasharray = length;
      line.current.style.strokeDashoffset = length * (1 - progress);
      dot.current.setAttribute("transform", `translate(${tip.x} ${tip.y})`);
      setReached(STEPS.filter((_, i) => tip.y >= (h * (2 * i + 1)) / 8 - 40).length);
    };
    update();
    window.addEventListener("scroll", update, true);
    return () => window.removeEventListener("scroll", update, true);
  }, [d, h]);

  return (
    <div className="road" ref={box}>
      <svg width={w} height={h} aria-hidden="true">
        <path className="asphalt" d={d} />
        <path className="lane" d={d} />
        <path className="drawn" d={d} ref={line} />
        <g ref={dot}><circle className="halo" r="24" /><circle className="tip" r="10" /></g>
      </svg>
      {STEPS.map(([title, text], i) => {
        const left = !small && i % 2 === 0;
        return (
          <div key={title} className={`stop ${left ? "left" : ""} ${i < reached ? "on" : ""}`}
            style={{ top: (h * (2 * i + 1)) / 8, ...(small ? { left: 80, right: 0 } : left ? { left: 0, width: cx - 70 } : { right: 0, width: cx - 70 }) }}>
            <span>Step {i + 1}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        );
      })}
    </div>
  );
};

const FEED = [
  [PhoneCall, "Call answered", "Voice agent booked a visit"],
  [MessageCircle, "WhatsApp reply", "Customer got an answer"],
  [Mail, "Invoice sent", "No typing needed"],
  [Users, "Lead captured", "Saved to your CRM"],
  [Clock, "Reminder set", "Follow-up scheduled"],
];

const css = `
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap');
.vx{--ink:#121212;--muted:#66655f;--soft:#f4f3ef;--accent:#f5c84b;background:#fff;color:var(--ink);font:400 1.05rem/1.65 Manrope,system-ui,sans-serif}
.vx *{box-sizing:border-box;margin:0;padding:0}
.vx h1,.vx h2,.vx h3{font-weight:600;line-height:1.08;letter-spacing:-.035em;text-wrap:balance}
.vx h1{font-size:clamp(2.8rem,7vw,5.8rem)}
.vx h2{font-size:clamp(2rem,4.2vw,3.4rem);max-width:20ch}
.vx h3{font-size:1.35rem;margin-bottom:10px}
.vx a{color:inherit;text-decoration:none}
.vx svg{flex-shrink:0;vertical-align:middle}
.vx .wrap{max-width:1200px;margin:0 auto;padding-inline:clamp(20px,4vw,40px)}
.vx section{padding-top:clamp(96px,13vw,180px)}
.vx section,.vx .split{scroll-margin-top:90px}
.vx nav{position:sticky;top:0;z-index:5;background:rgba(255,255,255,.85);backdrop-filter:blur(12px)}
.vx nav .wrap{display:flex;justify-content:space-between;align-items:center;height:88px}
.vx .logo{font-size:1.4rem;font-weight:700;letter-spacing:-.03em}
.vx .links{display:flex;gap:40px;color:var(--muted)}
.vx .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;background:var(--ink);color:#fff;border:1px solid var(--ink);border-radius:99px;padding:14px 28px;font:600 1rem Manrope,sans-serif;cursor:pointer}
.vx .ghost{background:transparent;color:var(--ink);border-color:#d8d6ce}
.vx a:focus-visible,.vx button:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.vx .top{text-align:center;padding-top:clamp(72px,10vw,130px)}
.vx .top h1{max-width:14ch;margin:24px auto 0}
.vx .lead{font-size:1.15rem;color:var(--muted);max-width:54ch;margin-top:28px}
.vx .top .lead{margin-inline:auto}
.vx .row{display:flex;gap:14px;flex-wrap:wrap;margin-top:40px}
.vx .top .row,.vx .cta .row{justify-content:center}
.vx .wave{display:flex;gap:4px;align-items:center;height:48px;margin-bottom:12px}
.vx .wave i{width:4px;border-radius:4px;background:var(--ink);animation:vx 1.1s ease-in-out infinite alternate}
@keyframes vx{from{height:8px}to{height:40px}}
.vx .marquee{overflow:hidden;margin-top:120px;color:#a5a39a}
.vx .track{display:flex;width:max-content;animation:slide 40s linear infinite reverse;font-size:1.4rem;font-weight:600}
.vx .track span{padding:0 48px}
@keyframes slide{to{transform:translateX(-50%)}}
.vx .card{background:var(--soft);border-radius:24px;padding:36px;display:flex;flex-direction:column;justify-content:space-between;gap:56px}
.vx .card p,.vx .split .lead{color:var(--muted)}
.vx .split{display:grid;grid-template-columns:1fr 1fr;gap:clamp(32px,8vw,112px);align-items:center}
.vx .split:nth-of-type(even)>div:first-child{order:2}
.vx .num{display:block;color:var(--muted);margin-bottom:20px}
.vx .split h2{font-size:clamp(1.9rem,3.4vw,2.8rem)}
.vx .mock{background:var(--soft);border-radius:28px;padding:clamp(24px,5vw,56px);display:grid;gap:12px}
.vx .mock h3{margin-bottom:16px}
.vx .mock p{display:flex;gap:12px;align-items:center;background:#fff;border-radius:14px;padding:18px 20px}
.vx .tools{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:64px}
.vx .tools div{display:flex;gap:12px;align-items:center;background:var(--soft);border-radius:18px;padding:28px;font-weight:600}
.vx .quote{background:var(--soft);border-radius:24px;padding:36px;display:flex;flex-direction:column;justify-content:space-between;gap:32px}
.vx .stars{display:flex;gap:4px;color:#d89400;margin-bottom:20px}
.vx .meta{display:flex;justify-content:space-between;align-items:end;gap:12px;font-size:.95rem;line-height:1.5}
.vx .cta{background:var(--ink);color:#fff;text-align:center;border-radius:32px;padding:clamp(72px,10vw,140px) 24px}
.vx .cta h2{margin:0 auto 20px}
.vx .cta p{color:#bbb9b0}
.vx .cta .btn{background:#fff;color:var(--ink);border-color:#fff}
.vx .cta .ghost{background:transparent;color:#fff;border-color:#555}
.vx footer{padding:120px 0 40px}
.vx .big{font-size:clamp(4rem,18vw,14rem);font-weight:700;line-height:1;letter-spacing:-.065em;text-align:center;margin-bottom:56px}
.vx footer .wrap{display:flex;justify-content:space-between;flex-wrap:wrap;gap:16px;color:var(--muted)}
.vx .loop{overflow:hidden;margin-top:64px;text-align:left}
.vx .rail{display:flex;width:max-content;animation-name:slide;animation-timing-function:linear;animation-iteration-count:infinite;animation-direction:reverse}
.vx .loop:hover .rail,.vx .loop:focus-within .rail{animation-play-state:paused}
.vx .slide{display:flex;width:min(360px,80vw);margin-right:24px}
.vx .slide>*{flex:1}
.vx .quote{font-size:1.05rem}
.vx .factory{position:relative;height:320px;margin-top:64px;background:var(--soft);border-radius:32px;overflow:hidden}
.vx .belt{position:absolute;inset:0;perspective:900px}
.vx .todo{clip-path:inset(0 50% 0 0)}
.vx .done{clip-path:inset(0 0 0 50%)}
.vx .factory::after{content:"";position:absolute;left:0;right:0;top:218px;height:14px;background:repeating-linear-gradient(90deg,#c9c6ba 0 24px,#dedbd0 24px 48px)}
.vx .mover{position:absolute;top:104px;left:-140px;transform-style:preserve-3d;animation:travel 18s linear infinite}
@keyframes travel{to{left:calc(100% + 40px)}}
.vx .cube{position:relative;width:100px;height:100px;transform-style:preserve-3d;transform:rotateX(-16deg) rotateY(-28deg)}
.vx .face{position:absolute;inset:0;border-radius:8px;background:#fff}
.vx .front{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;transform:translateZ(50px);font-size:.8rem;font-weight:700}
.vx .side{transform:rotateY(90deg) translateZ(50px);background:#d5d2c6}
.vx .lid{transform:rotateX(90deg) translateZ(50px);background:#ebe9e0}
.vx .done .front{background:var(--accent)}
.vx .done .side{background:#c99d1f}
.vx .done .lid{background:#ffdc78}
.vx .gate{position:absolute;left:50%;top:50%;z-index:2;transform:translate(-50%,-50%);width:150px;height:220px;border-radius:24px;background:var(--ink);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font-weight:700;box-shadow:14px 14px 0 rgba(0,0,0,.14)}
.vx .loop{-webkit-mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent);mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent)}
.vx .factory::after{animation:roll 1s linear infinite}
@keyframes roll{to{background-position:48px 0}}
.vx .gate{animation:pulse 3s ease-out infinite}
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(245,200,75,.9)}100%{box-shadow:0 0 0 30px rgba(245,200,75,0)}}
.vx .gate svg{animation:bob 1.5s ease-in-out infinite alternate}
@keyframes bob{to{transform:translateY(-8px) rotate(6deg)}}
.vx .toggle{position:fixed;right:18px;bottom:18px;z-index:9;display:flex;padding:12px;border-radius:99px;border:1px solid #d8d6ce;background:#fff;cursor:pointer}
.vx.paused *,.vx.paused *::after{animation-play-state:paused!important}
.vx .top{position:relative;padding-top:72px}
.vx{isolation:isolate}
.vx .top h1{font-size:clamp(2.6rem,6vw,5rem);margin-inline:auto;max-width:14ch}
.vx .checks{display:flex;flex-wrap:wrap;justify-content:center;gap:12px 28px;list-style:none;margin-top:36px;color:var(--muted);font-size:.95rem}
.vx .checks li{display:flex;gap:8px;align-items:center}
.vx .road{position:relative;height:1500px;margin-top:64px}
.vx .road svg{position:absolute;left:0;top:0;overflow:visible;fill:none}
.vx .road path{fill:none;stroke-linecap:round}
.vx .asphalt{stroke:#1d1d1b;stroke-width:44}
.vx .lane{stroke:#fff;stroke-width:2;stroke-dasharray:14 16;opacity:.55}
.vx .drawn{stroke:var(--accent);stroke-width:8}
.vx .tip{fill:var(--accent);stroke:#fff;stroke-width:4}
.vx .halo{fill:var(--accent);animation:halo 1.6s ease-out infinite}
@keyframes halo{from{opacity:.6;r:10px}to{opacity:0;r:34px}}
.vx .stop{position:absolute;max-width:380px;opacity:.25;transform:translateY(calc(-50% + 30px));transition:opacity .5s,transform .5s}
.vx .stop.on{opacity:1;transform:translateY(-50%)}
.vx .stop.left{text-align:right}
.vx .stop.left:not(.on),.vx .stop.left.on{margin-left:0}
.vx .stop span{display:inline-block;background:var(--accent);border-radius:99px;padding:5px 14px;font-weight:700;font-size:.85rem;margin-bottom:14px}
.vx .stop h3{font-size:clamp(1.4rem,3vw,2.2rem)}
.vx .stop p{color:var(--muted)}
.vx .progress{position:fixed;left:0;top:0;width:100%;height:4px;background:var(--accent);transform:scaleX(0);transform-origin:left;z-index:10}
.vx .top{display:grid;grid-template-columns:1.1fr .9fr;gap:56px;align-items:center;text-align:left;padding-top:32px}
.vx .top::before{display:none}
.vx .top h1{font-size:clamp(2.8rem,5.6vw,5rem);margin:0;max-width:12ch}
.vx .top .lead{margin-inline:0}
.vx .top .row,.vx .top .checks{justify-content:flex-start}
.vx .feed{height:600px;overflow:hidden;background:var(--accent);border-radius:36px;padding:0 20px;display:grid;grid-template-columns:1fr 1fr;gap:16px}
.vx .lanes{display:flex;flex-direction:column;animation:rise 22s linear infinite}
.vx .l1{animation-direction:reverse;animation-duration:28s}
@keyframes rise{to{transform:translateY(-50%)}}
.vx .event{background:#fff;border-radius:20px;padding:22px;margin-bottom:16px;min-height:160px;display:flex;flex-direction:column;justify-content:flex-end;line-height:1.4}
.vx .event svg{margin-bottom:auto}
.vx .event span{color:var(--muted);font-size:.9rem}
.vx .bands{position:relative;height:200px;overflow:hidden;margin-top:56px}
.vx .band{position:absolute;left:-5%;width:110%;top:66px;padding:18px 0;font-size:1.3rem;font-weight:700;white-space:nowrap}
.vx .band span{display:inline-flex;align-items:center;gap:14px}
.vx .b0{background:var(--accent);transform:rotate(3deg)}
.vx .b1{background:var(--ink);color:#fff;transform:rotate(-3deg)}
.vx .b0 .track{animation-direction:normal}
.vx .reveal{opacity:0;translate:0 48px;transition:opacity .9s ease,translate .9s cubic-bezier(.2,.7,.2,1)}
.vx .reveal.in{opacity:1;translate:0 0}
html.lenis,html.lenis body{height:auto}
html.lenis{scroll-behavior:auto!important}
@media(max-width:860px){
.vx .top{grid-template-columns:1fr}
.vx .feed{height:440px}
.vx .gate{width:104px;height:200px;font-size:.85rem}
.vx .links{display:none}
.vx .split>div:first-child{order:0!important}
.vx .tools{grid-template-columns:1fr 1fr}
}
`;

export default function Vanexta() {
  const lenis = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    let frame, stopped = false;
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js";
    script.onload = () => {
      if (stopped || !window.Lenis) return;
      lenis.current = new window.Lenis({ lerp: 0.075, wheelMultiplier: 0.95 });
      const raf = (t) => { lenis.current.raf(t); frame = requestAnimationFrame(raf); };
      frame = requestAnimationFrame(raf);
    };
    document.body.appendChild(script);
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      lenis.current?.destroy();
      lenis.current = null;
      script.remove();
    };
  }, [paused]);

  const bar = useRef(null);
  useEffect(() => {
    const sections = document.querySelectorAll(".vx section");
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.05 }
    );
    sections.forEach((el) => { el.classList.add("reveal"); seen.observe(el); });
    const progress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    window.addEventListener("scroll", progress);
    return () => { seen.disconnect(); window.removeEventListener("scroll", progress); };
  }, []);

  const go = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis.current) lenis.current.scrollTo(el, { offset: -90 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className={paused ? "vx paused" : "vx"}>
      <button className="toggle" onClick={() => setPaused(!paused)} aria-label={paused ? "Play animations" : "Pause animations"}>
        {paused ? <Play size={18} /> : <Pause size={18} />}
      </button>
      <style>{css}</style>
      <div className="progress" ref={bar} />
      <nav>
        <div className="wrap">
          <span className="logo">Vanexta</span>
          <div className="links">
            {NAV.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); go(id); }}>{label}</a>
            ))}
          </div>
          <a className="btn" href={WHATSAPP} target="_blank" rel="noreferrer">Book a demo</a>
        </div>
      </nav>

      <header className="wrap top">
        <div className="intro">
        <h1>Work smarter. Automate more. Grow faster.</h1>
        <p className="lead">Vanexta builds voice agents, custom AI assistants, software, websites and apps that take repetitive work off your team.</p>
        <div className="row">
          <button className="btn" onClick={() => go("contact")}>Get started <ArrowRight size={18} /></button>
          <button className="btn ghost" onClick={() => go("services")}>Explore services</button>
        </div>
        <ul className="checks">
          {["Voice AI agents", "WhatsApp automation", "Custom software", "Websites and mobile apps"].map((t) => <li key={t}><CheckCircle2 size={18} />{t}</li>)}
        </ul>
      </div>
        <div className="feed" aria-hidden="true">
          {[0, 1].map((col) => (
            <div className={`lanes l${col}`} key={col}>
              {[...FEED, ...FEED].map(([Icon, title, text], n) => (
                <div className="event" key={n}><Icon size={22} /><b>{title}</b><span>{text}</span></div>
              ))}
            </div>
          ))}
        </div>
      </header>

      <div className="bands" aria-hidden="true">
        {["b0", "b1"].map((b) => (
          <div className={`band ${b}`} key={b}>
            <div className="track">
              {[...SERVICES, ...SERVICES].map(([title], n) => <span key={n}>{title}</span>)}
            </div>
          </div>
        ))}
      </div>

      <section className="wrap center">
        <h2>Tasks go in. Finished work comes out.</h2>
        <div className="factory" role="img" aria-label="Calls, chats, emails and other tasks passing through Vanexta AI and coming out completed">
          <Belt />
          <Belt done />
          <div className="gate"><Bot size={40} strokeWidth={1.5} />Vanexta AI</div>
        </div>
      </section>

      <div className="marquee">
        <div className="track">{[...INDUSTRIES, ...INDUSTRIES].map((x, i) => <span key={i}>{x}</span>)}</div>
      </div>

      

      <section className="wrap" id="services">
        <h2>Everything you need to automate, from one team</h2>
        <Loop items={SERVICES} speed={45} render={([title, text], i) => {
          const Icon = ICONS[i];
          return (
            <article className="card">
              <Icon size={32} strokeWidth={1.5} />
              <div><h3>{title}</h3><p>{text}</p></div>
            </article>
          );
        }} />
      </section>

      {ROWS.map(([n, title, text, head, items]) => (
        <section className="wrap split" key={n} id={n === "01" ? "automation" : undefined}>
          <div><span className="num">{n}</span><h2>{title}</h2><p className="lead">{text}</p></div>
          <div className="mock"><h3>{head}</h3>{items.map((t) => <p key={t}><CheckCircle2 size={20} />{t}</p>)}</div>
        </section>
      ))}

      <section className="wrap" id="process">
        <h2>How we work with you</h2>
        <Road />
      </section>

      <section className="wrap center">
        <h2>Works with the tools you already use</h2>
        <div className="tools">{TOOLS.map((t) => <div key={t}><Puzzle size={20} />{t}</div>)}</div>
      </section>

      <section className="wrap center">
        <h2>What clients say</h2>
        <Loop items={REVIEWS} speed={50} repeat={2} render={([user, country, rating, time, text]) => (
          <figure className="quote">
            <div>
              <div className="stars" role="img" aria-label={`${rating} out of 5 stars`}>
                {[1, 2, 3, 4, 5].map((n) => <Star key={n} size={20} fill={n <= rating ? "currentColor" : "none"} />)}
              </div>
              <blockquote>{text}</blockquote>
            </div>
            <figcaption className="meta"><span><b>{user}</b><br />{country}</span><span><Clock size={15} /> {time}</span></figcaption>
          </figure>
        )} />
      </section>

      <section className="wrap" id="contact">
        <div className="cta">
          <h2>Which task do you want to stop doing?</h2>
          <p>Tell us about it and we’ll show you how to automate it.</p>
          <div className="row">
            <a className="btn" href={WHATSAPP} target="_blank" rel="noreferrer"><MessageCircle size={18} />Chat on WhatsApp</a>
            <a className="btn ghost" href={`mailto:${EMAIL}`}><Mail size={18} />Email us</a>
          </div>
        </div>
      </section>

      <footer>
        <div className="big" aria-hidden="true">Vanexta</div>
        <div className="wrap">
          <span className="logo">Vanexta</span>
          <span>© 2026 Vanexta. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}