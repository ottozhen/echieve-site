"use client";

import { useState, useEffect } from "react";

const TOOLS = [
  {
    tag: "LIVE NOW", tagBg: "#E8F5E9", tagColor: "#2E7D32",
    title: "Announcement Generator",
    desc: "Paste your messy weekly plan. Get 25 formatted Google Classroom announcements. Copy, paste, done.",
    detail: "Free tier available — no account needed",
    icon: "📣", cta: "Try it free",
  },
  {
    tag: "FREE DOWNLOAD", tagBg: "#FFF8E8", tagColor: "#8B6914",
    title: "Weekly Plan Template",
    desc: "A beautifully designed planner that works on paper or screen. Structured for clarity — and built to feed directly into the Announcement Generator.",
    detail: "Word, PDF, Google Docs",
    icon: "📋", cta: "Download free",
  },
  {
    tag: "FREE DOWNLOAD", tagBg: "#FFF8E8", tagColor: "#8B6914",
    title: "Monthly Calendar 2026–27",
    desc: "Full school year. One gorgeous page per month. Key dates, notes, and room to breathe. Replaces the Canva hunt.",
    detail: "Word, PDF — Aug through Jun",
    icon: "📅", cta: "Download free",
  },
];

const PREMIUM = [
  { icon: "🎯", title: "Standards Alignment", desc: "Auto-tag objectives to Common Core or your state standards" },
  { icon: "🎉", title: "Daily Fun Holidays", desc: "\"Happy National Chicken Nugget Day!\" — optional, toggleable, kids love it" },
  { icon: "📷", title: "Photo Upload", desc: "Snap your handwritten planner — AI reads it, announcements come out" },
  { icon: "📊", title: "Calendar Generator", desc: "Beautiful thematic calendars auto-filled from your weekly plans" },
];

const STEPS = [
  { num: "01", title: "Paste your plan", desc: "Whatever you've got — typed notes, a Notion dump, bullet points from your planner. Doesn't need to be neat." },
  { num: "02", title: "Hit generate", desc: "AI structures your plan into formatted announcements with bilingual greetings, objectives, and due dates." },
  { num: "03", title: "Copy into Classroom", desc: "Each announcement has a copy button. Paste it into Google Classroom, post it, move on with your morning." },
];

function NavLogo() {
  return (
    <a href="#" className="nav-logo">
      <span className="eie-letter">E</span>ch<span className="eie-letter">i</span>ev<span className="eie-letter">e</span>
    </a>
  );
}

function HeroLogo() {
  return (
    <div className="hero-logo-wrap">
      <span className="hero-logo">
        <span className="eie-hero">E</span>ch<span className="eie-hero">i</span>ev<span className="eie-hero">e</span>
      </span>
      <span className="hero-logo-tip">Everything Is Easy</span>
    </div>
  );
}

export default function EchieveLanding() {
  const [scrollY, setScrollY] = useState(0);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const h = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <div style={{ background: "#FFFDF7", color: "#1A1A2E", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400;1,6..72,500&family=Source+Sans+3:wght@300;400;500;600;700&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* ── Nav ── */
        .nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          padding: 14px 40px;
          display: flex; align-items: center; justify-content: space-between;
          font-family: 'Source Sans 3', sans-serif;
          transition: all 0.3s;
        }
        .nav.scrolled {
          background: rgba(255,253,247,0.92);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(26,26,46,0.06);
        }
        .nav-logo {
          font-family: 'Newsreader', serif;
          font-size: 26px; font-weight: 500;
          color: #1A1A2E; text-decoration: none;
          letter-spacing: -0.02em;
        }
        .nav-logo .eie-letter { transition: color 0.4s ease; }
        .nav-logo:hover .eie-letter { color: #C49A20; }

        .nav-links { display: flex; gap: 28px; align-items: center; }
        .nav-link {
          color: #706848; font-size: 14px; font-weight: 500;
          text-decoration: none; transition: color 0.2s; cursor: pointer;
        }
        .nav-link:hover { color: #1A1A2E; }
        .nav-cta {
          padding: 8px 20px; background: #C49A20; border: none;
          border-radius: 8px; color: white; font-size: 14px;
          font-weight: 600; font-family: 'Source Sans 3', sans-serif;
          cursor: pointer; transition: all 0.2s; text-decoration: none;
        }
        .nav-cta:hover { background: #A88218; transform: translateY(-1px); }

        /* ── Hero logo ── */
        .hero-logo-wrap {
          position: relative; display: inline-block;
          margin-bottom: 16px;
          animation: fadeUp 0.6s ease-out 0.05s both;
        }
        .hero-logo {
          font-family: 'Newsreader', serif;
          font-size: clamp(52px, 8vw, 96px);
          font-weight: 500; color: #1A1A2E;
          letter-spacing: -0.03em; cursor: default;
          line-height: 1; display: block;
        }
        .hero-logo .eie-hero { transition: color 0.4s ease; }
        .hero-logo-wrap:hover .eie-hero { color: #C49A20; }
        .hero-logo-tip {
          display: block; margin-top: 2px;
          opacity: 0; transform: translateY(4px);
          transition: all 0.4s ease;
          pointer-events: none; white-space: nowrap;
          font-family: 'Source Sans 3', sans-serif;
          font-size: 14px; color: #C49A20;
          letter-spacing: 0.03em; font-weight: 500;
        }
        .hero-logo-wrap:hover .hero-logo-tip {
          opacity: 1; transform: translateY(0);
        }

        /* ── Hero ── */
        .hero {
          position: relative; min-height: 100vh;
          display: flex; flex-direction: column; justify-content: center;
          padding: 120px 40px 80px; max-width: 1100px; margin: 0 auto;
        }
        .hero-glow {
          position: absolute; top: -10%; right: -10%;
          width: 600px; height: 600px; border-radius: 50%;
          background: radial-gradient(circle, rgba(196,154,32,0.07) 0%, transparent 70%);
          pointer-events: none;
        }
        .hero-glow-2 {
          position: absolute; bottom: 0; left: -5%;
          width: 400px; height: 400px; border-radius: 50%;
          background: radial-gradient(circle, rgba(224,185,64,0.1) 0%, transparent 70%);
          pointer-events: none;
        }
        .hero-badge {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 7px 16px;
          background: rgba(196,154,32,0.08);
          border: 1px solid rgba(196,154,32,0.18);
          border-radius: 100px;
          font-size: 12px; font-weight: 600; letter-spacing: 0.06em;
          text-transform: uppercase; color: #8B6914;
          font-family: 'Source Sans 3', sans-serif;
          margin-bottom: 24px; width: fit-content;
          animation: fadeUp 0.6s ease-out both;
        }
        .hero-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #4CAF50; box-shadow: 0 0 8px rgba(76,175,80,0.5);
        }
        .hero-headline {
          font-family: 'Newsreader', serif;
          font-size: clamp(36px, 5vw, 56px);
          font-weight: 400; line-height: 1.15;
          letter-spacing: -0.02em; color: #1A1A2E;
          margin-bottom: 20px; max-width: 600px;
          animation: fadeUp 0.6s ease-out 0.15s both;
        }
        .hero-headline em { font-style: italic; color: #C49A20; }
        .hero-sub {
          font-family: 'Source Sans 3', sans-serif;
          font-size: 19px; font-weight: 300; line-height: 1.65;
          color: #706848; max-width: 520px; margin-bottom: 36px;
          animation: fadeUp 0.6s ease-out 0.25s both;
        }
        .hero-actions {
          display: flex; gap: 14px; flex-wrap: wrap;
          animation: fadeUp 0.6s ease-out 0.35s both;
        }
        .btn-primary {
          padding: 15px 32px; background: #C49A20;
          border: none; border-radius: 10px; color: white;
          font-size: 16px; font-weight: 600;
          font-family: 'Source Sans 3', sans-serif;
          cursor: pointer; transition: all 0.25s;
          text-decoration: none; display: inline-flex; align-items: center; gap: 8px;
        }
        .btn-primary:hover {
          background: #A88218; transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(196,154,32,0.2);
        }
        .btn-ghost {
          padding: 15px 32px; background: transparent;
          border: 1.5px solid rgba(26,26,46,0.15);
          border-radius: 10px; color: #706848;
          font-size: 16px; font-weight: 500;
          font-family: 'Source Sans 3', sans-serif;
          cursor: pointer; transition: all 0.25s;
          text-decoration: none; display: inline-flex; align-items: center; gap: 8px;
        }
        .btn-ghost:hover { border-color: rgba(26,26,46,0.3); color: #1A1A2E; }

        .stats {
          display: flex; gap: 48px; margin-top: 56px;
          animation: fadeUp 0.6s ease-out 0.45s both;
        }
        .stat-num {
          font-family: 'Newsreader', serif;
          font-size: 34px; font-weight: 500; color: #1A1A2E; line-height: 1;
        }
        .stat-label {
          font-family: 'Source Sans 3', sans-serif;
          font-size: 13px; color: #706848; margin-top: 4px;
        }

        /* ── Sections ── */
        .section { max-width: 1100px; margin: 0 auto; padding: 90px 40px; }
        .section-label {
          font-family: 'Source Sans 3', sans-serif;
          font-size: 12px; font-weight: 700;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: #C49A20; margin-bottom: 14px;
        }
        .section-title {
          font-family: 'Newsreader', serif;
          font-size: clamp(30px, 4vw, 48px);
          font-weight: 400; color: #1A1A2E;
          letter-spacing: -0.02em; line-height: 1.15; margin-bottom: 12px;
        }
        .section-desc {
          font-family: 'Source Sans 3', sans-serif;
          font-size: 17px; color: #706848; line-height: 1.6;
          max-width: 480px; margin-bottom: 44px;
        }
        .divider {
          height: 1px; max-width: 1100px; margin: 0 auto;
          background: linear-gradient(90deg, transparent, rgba(26,26,46,0.07), transparent);
        }

        /* ── Steps ── */
        .steps { display: flex; gap: 36px; flex-wrap: wrap; }
        .step { flex: 1; min-width: 200px; }
        .step-num {
          font-family: 'Newsreader', serif;
          font-size: 48px; color: rgba(196,154,32,0.18);
          line-height: 1; margin-bottom: 8px; font-weight: 500;
        }
        .step-title {
          font-family: 'Source Sans 3', sans-serif;
          font-size: 17px; font-weight: 600; color: #1A1A2E; margin-bottom: 6px;
        }
        .step-desc {
          font-family: 'Source Sans 3', sans-serif;
          font-size: 14px; color: #706848; line-height: 1.55;
        }

        .privacy-bar {
          display: flex; align-items: flex-start; gap: 14px;
          padding: 22px 28px;
          background: rgba(196,154,32,0.06);
          border: 1px solid rgba(196,154,32,0.14);
          border-radius: 14px; margin-top: 44px;
        }
        .privacy-icon { font-size: 24px; flex-shrink: 0; margin-top: 2px; }
        .privacy-text {
          font-family: 'Source Sans 3', sans-serif;
          font-size: 14px; color: #706848; line-height: 1.55;
        }
        .privacy-text strong { color: #1A1A2E; font-weight: 600; }

        /* ── Tool cards ── */
        .tools-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 18px;
        }
        .tool-card {
          background: #FFFFFF;
          border: 1px solid rgba(26,26,46,0.06);
          border-radius: 16px; padding: 28px; transition: all 0.3s;
        }
        .tool-card:hover {
          border-color: rgba(196,154,32,0.22);
          transform: translateY(-3px);
          box-shadow: 0 16px 48px rgba(26,26,46,0.05);
        }
        .tool-icon { font-size: 32px; margin-bottom: 16px; display: block; }
        .tool-tag {
          display: inline-block; padding: 3px 10px;
          border-radius: 6px; font-size: 10px;
          font-weight: 700; letter-spacing: 0.06em;
          text-transform: uppercase;
          font-family: 'Source Sans 3', sans-serif; margin-bottom: 10px;
        }
        .tool-title {
          font-family: 'Newsreader', serif;
          font-size: 24px; color: #1A1A2E;
          margin-bottom: 8px; font-weight: 500;
        }
        .tool-desc {
          font-family: 'Source Sans 3', sans-serif;
          font-size: 14px; color: #706848; line-height: 1.55; margin-bottom: 10px;
        }
        .tool-detail {
          font-family: 'Source Sans 3', sans-serif;
          font-size: 12px; color: #A09878; margin-bottom: 18px;
        }
        .tool-cta {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 9px 20px;
          background: rgba(196,154,32,0.08);
          border: 1px solid rgba(196,154,32,0.18);
          border-radius: 8px; color: #8B6914;
          font-size: 13px; font-weight: 600;
          font-family: 'Source Sans 3', sans-serif;
          cursor: pointer; transition: all 0.2s; text-decoration: none;
        }
        .tool-cta:hover { background: rgba(196,154,32,0.14); }

        /* ── Premium ── */
        .premium-section {
          background: linear-gradient(180deg, rgba(196,154,32,0.05) 0%, transparent 100%);
          border-top: 1px solid rgba(196,154,32,0.1);
          border-bottom: 1px solid rgba(196,154,32,0.1);
        }
        .premium-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
        }
        .prem-card {
          padding: 24px; background: #FFFFFF;
          border: 1px solid rgba(26,26,46,0.05);
          border-radius: 14px; transition: all 0.3s;
        }
        .prem-card:hover {
          border-color: rgba(196,154,32,0.18);
          box-shadow: 0 8px 24px rgba(26,26,46,0.04);
        }
        .prem-icon { font-size: 26px; margin-bottom: 14px; display: block; }
        .prem-title {
          font-family: 'Source Sans 3', sans-serif;
          font-size: 15px; font-weight: 600; color: #1A1A2E; margin-bottom: 4px;
        }
        .prem-desc {
          font-family: 'Source Sans 3', sans-serif;
          font-size: 13px; color: #706848; line-height: 1.5;
        }

        /* ── Email ── */
        .email-section {
          text-align: center; padding: 100px 40px;
          max-width: 580px; margin: 0 auto;
        }
        .email-form {
          display: flex; gap: 10px; max-width: 440px; margin: 28px auto 0;
        }
        .email-input {
          flex: 1; padding: 13px 16px; background: #FFFFFF;
          border: 1px solid rgba(26,26,46,0.12);
          border-radius: 10px; color: #1A1A2E;
          font-size: 15px; font-family: 'Source Sans 3', sans-serif;
          outline: none; transition: border-color 0.2s;
        }
        .email-input:focus { border-color: #C49A20; }
        .email-input::placeholder { color: #B8B0A0; }
        .email-btn {
          padding: 13px 24px; background: #C49A20;
          border: none; border-radius: 10px; color: white;
          font-size: 15px; font-weight: 600;
          font-family: 'Source Sans 3', sans-serif;
          cursor: pointer; transition: all 0.2s; white-space: nowrap;
        }
        .email-btn:hover { background: #A88218; }
        .email-ok {
          color: #4CAF50; font-family: 'Source Sans 3', sans-serif;
          font-size: 16px; margin-top: 20px;
        }
        .email-note {
          font-family: 'Source Sans 3', sans-serif;
          font-size: 12px; color: #B8B0A0; margin-top: 10px;
        }

        /* ── Footer ── */
        .footer {
          border-top: 1px solid rgba(26,26,46,0.06);
          padding: 36px 40px; max-width: 1100px; margin: 0 auto;
          display: flex; justify-content: space-between;
          align-items: center; flex-wrap: wrap; gap: 14px;
        }
        .footer-brand {
          font-family: 'Newsreader', serif;
          font-size: 20px; color: #706848; font-weight: 500;
          cursor: default;
        }
        .footer-brand .eie-letter { transition: color 0.4s ease; }
        .footer-brand:hover .eie-letter { color: #C49A20; }
        .footer-links { display: flex; gap: 22px; }
        .footer-link {
          font-family: 'Source Sans 3', sans-serif;
          font-size: 13px; color: #A09878;
          text-decoration: none; transition: color 0.2s;
        }
        .footer-link:hover { color: #706848; }
        .footer-copy {
          font-family: 'Source Sans 3', sans-serif;
          font-size: 11px; color: #C8C0B0;
        }

        @media (max-width: 768px) {
          .hero { padding: 100px 24px 60px; }
          .section { padding: 60px 24px; }
          .stats { gap: 24px; flex-wrap: wrap; }
          .nav { padding: 12px 20px; }
          .nav-links { gap: 14px; }
          .email-form { flex-direction: column; }
          .footer { flex-direction: column; text-align: center; }
          .steps { flex-direction: column; gap: 24px; }
          .hero-actions { flex-direction: column; }
          .btn-primary, .btn-ghost { width: 100%; justify-content: center; }
        }
      `}</style>

      <nav className={`nav ${scrollY > 40 ? "scrolled" : ""}`}>
        <NavLogo />
        <div className="nav-links">
          <a href="#tools" className="nav-link">Tools</a>
          <a href="#how" className="nav-link">How it works</a>
          <a href="#premium" className="nav-link">Premium</a>
          <a href="/generator" className="nav-cta">Try it free</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-glow" style={{ transform: `translate(${scrollY * 0.02}px, ${scrollY * -0.015}px)` }} />
        <div className="hero-glow-2" style={{ transform: `translate(${scrollY * -0.015}px, ${scrollY * 0.02}px)` }} />

        <div className="hero-badge">
          <span className="hero-dot" />
          Now live — Announcement Generator
        </div>

        <HeroLogo />

        <p className="hero-headline">
          Your week&apos;s plan goes in.<br /><em>25 announcements</em> come out.
        </p>

        <p className="hero-sub">
          Turn the messy notes in your planner into formatted, bilingual
          Google Classroom announcements. Paste and go. No logins, no student data, no IT headaches.
        </p>

        <div className="hero-actions">
          <a href="/generator" className="btn-primary">Generate announcements →</a>
          <a href="#newsletter" className="btn-ghost">Join the newsletter</a>
        </div>

        <div className="stats">
          <div><div className="stat-num">25</div><div className="stat-label">Announcements per week</div></div>
          <div><div className="stat-num">~3 min</div><div className="stat-label">From plan to posted</div></div>
          <div><div className="stat-num">0</div><div className="stat-label">Student data collected</div></div>
        </div>
      </section>

      <div className="divider" />

      <section className="section" id="how">
        <div className="section-label">How it works</div>
        <div className="section-title">Three steps. No training required.</div>
        <div className="section-desc">If you can copy-paste, you can use Echieve.</div>
        <div className="steps">
          {STEPS.map((s, i) => (
            <div key={i} className="step">
              <div className="step-num">{s.num}</div>
              <div className="step-title">{s.title}</div>
              <div className="step-desc">{s.desc}</div>
            </div>
          ))}
        </div>
        <div className="privacy-bar">
          <div className="privacy-icon">🔒</div>
          <div className="privacy-text">
            <strong>Your data stays yours.</strong> Echieve never stores your lesson plans,
            student names, or any classroom data. Your plan is processed in real-time and
            immediately discarded. We can&apos;t see it. We don&apos;t save it. We don&apos;t train on it.
          </div>
        </div>
      </section>

      <div className="divider" />

      <section className="section" id="tools">
        <div className="section-label">Free tools</div>
        <div className="section-title">Built for teachers who are done<br />wasting time on formatting.</div>
        <div className="section-desc">Every tool is free to start. No account, no credit card, no district approval needed.</div>
        <div className="tools-grid">
          {TOOLS.map((t, i) => (
            <div key={i} className="tool-card">
              <span className="tool-icon">{t.icon}</span>
              <span className="tool-tag" style={{ background: t.tagBg, color: t.tagColor }}>{t.tag}</span>
              <div className="tool-title">{t.title}</div>
              <div className="tool-desc">{t.desc}</div>
              <div className="tool-detail">{t.detail}</div>
              <a href={i === 0 ? "/generator" : "#newsletter"} className="tool-cta">{t.cta} →</a>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      <div className="premium-section" id="premium">
        <section className="section" style={{ padding: "90px 40px" }}>
          <div className="section-label" style={{ color: "#E0B940" }}>Coming soon — Premium</div>
          <div className="section-title">For the teachers who want<br />the whole toolkit.</div>
          <div className="section-desc">Everything in free, plus the features that make your announcements genuinely yours.</div>
          <div className="premium-grid">
            {PREMIUM.map((p, i) => (
              <div key={i} className="prem-card">
                <span className="prem-icon">{p.icon}</span>
                <div className="prem-title">{p.title}</div>
                <div className="prem-desc">{p.desc}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="email-section" id="newsletter">
        <div className="section-label">Stay in the loop</div>
        <div className="section-title" style={{ fontSize: "clamp(26px, 4vw, 40px)" }}>New tools drop monthly.</div>
        <p className="section-desc" style={{ maxWidth: "100%", textAlign: "center", margin: "0 auto" }}>
          Join the list. First access to every new tool, template, and feature.
        </p>
        {!submitted ? (
          <div>
            <div className="email-form">
              <input type="email" className="email-input" placeholder="you@school.edu"
                value={email} onChange={(e) => setEmail(e.target.value)} />
              <button className="email-btn" onClick={() => email.trim() && setSubmitted(true)}>Join waitlist</button>
            </div>
            <div className="email-note">No spam. Unsubscribe anytime. We&apos;re teachers too.</div>
          </div>
        ) : (
          <div className="email-ok">You&apos;re in. We&apos;ll send you the good stuff only.</div>
        )}
      </section>

      <footer className="footer">
        <div className="footer-brand">
          <span className="eie-letter">E</span>ch<span className="eie-letter">i</span>ev<span className="eie-letter">e</span>
        </div>
        <div className="footer-links">
          <a href="#" className="footer-link">Tools</a>
          <a href="#" className="footer-link">Blog</a>
          <a href="#" className="footer-link">Privacy</a>
          <a href="#" className="footer-link">Contact</a>
        </div>
        <div className="footer-copy">© 2026 Echieve — Everything Is Easy</div>
      </footer>
    </div>
  );
}
