"use client";

import { useState, useRef } from "react";

const GREETINGS: Record<string, string[]> = {
  Monday: [
    "¡Feliz lunes! / Happy Monday!",
    "¡Empecemos la semana con energía! / Let's start the week with energy!",
    "¡Nuevo lunes, nuevas metas! / New Monday, new goals!",
  ],
  Tuesday: [
    "¡Buenos días! / Good morning!",
    "¡Hola clase! / Hello class!",
    "¡Seguimos adelante! / Onward we go!",
  ],
  Wednesday: [
    "¡Buenos días! / Good morning!",
    "¡Mitad de semana! / Midweek!",
    "¡Listo para aprender! / Ready to learn!",
  ],
  Thursday: [
    "¡Buenos días! / Good morning!",
    "¡Casi viernes! / Almost Friday!",
    "¡Un día más de aprendizaje! / One more day of learning!",
  ],
  Friday: [
    "¡Feliz viernes! / Happy Friday!",
    "¡Llegamos al viernes! / We made it to Friday!",
    "¡Terminemos la semana fuerte! / Let's finish the week strong!",
  ],
};

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

const EXAMPLE_PLAN = `Geometry Honors (Period 1):
Monday - Triangle congruence intro, SAS and ASA proofs. Warm-up, direct instruction, guided practice pairs, exit ticket. HW #3 due Wed.
Tuesday - Coordinate geometry proofs. Mini-lesson then partner work.
Wednesday - CPCTC and applications. Proof workshop in groups of 3, gallery walk. HW #3 due today.
Thursday - Review stations for triangle congruence. Practice quiz, self-check. HW #4 due Fri.
Friday - Unit 7 Quiz on triangle congruence (30 min). Early finishers get enrichment challenge. HW #4 due today.

Transitional Math (Period 3):
Monday - Percent applications: tax, tip, discount. Real-world scenarios warm-up, guided notes, partner practice.
Tuesday - Simple interest. Warm-up review, direct instruction, worksheet practice.
Wednesday - Percent increase and decrease. Group activity with real receipts, practice problems. Assignment 4.2 due.
Thursday - Review percent applications. Stations activity, study guide work time.
Friday - Quiz on percent applications. Early finishers: financial literacy extension.

AAT (Period 5):
Monday - Intro to exponential functions. Compare linear vs exponential growth, graphing activity.
Tuesday - Exponential growth and decay models. Real-world modeling with population/depreciation data.
Wednesday - Writing exponential equations from tables. Guided practice then independent work. HW 9.1 due.
Thursday - Review exponential functions. Kahoot review game, practice problems.
Friday - Exponential functions quiz. Early finishers: compound interest exploration.`;

interface DayData {
  day: string;
  objective: string;
  plan: string;
  dueDates: string;
  notes: string;
}

interface ClassData {
  name: string;
  period: string;
  days: DayData[];
}

interface ParsedData {
  classes: ClassData[];
}

interface Announcement {
  className: string;
  day: string;
  text: string;
}

function getGreeting(day: string): string {
  const pool = GREETINGS[day] || GREETINGS["Tuesday"];
  return pool[Math.floor(Math.random() * pool.length)];
}

function getClassEmoji(name: string): string {
  const l = name.toLowerCase();
  if (l.includes("geometry")) return "📐";
  if (l.includes("algebra") || l.includes("aat")) return "📊";
  if (l.includes("calculus")) return "📈";
  if (l.includes("stat")) return "📉";
  if (l.includes("transitional")) return "🔢";
  return "📚";
}

function formatDate(weekOf: string, dayName: string): string {
  const idx = DAYS.indexOf(dayName);
  if (idx === -1) return dayName;
  const base = new Date(weekOf + "T00:00:00");
  const dow = base.getDay();
  const off = dow === 0 ? 1 : dow === 6 ? 2 : -(dow - 1);
  const mon = new Date(base);
  mon.setDate(base.getDate() + off);
  const tgt = new Date(mon);
  tgt.setDate(mon.getDate() + idx);
  return tgt.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
}

function buildRemaining(cls: DayData[], curIdx: number): string {
  if (curIdx >= 4) return "Have a great weekend! / ¡Buen fin de semana!";
  const lines: string[] = [];
  for (let i = curIdx + 1; i < cls.length && i < 5; i++) {
    const d = cls[i];
    if (!d) continue;
    let line = `${d.day.substring(0, 3)}: ${d.objective}`;
    if (line.length > 65) line = line.substring(0, 62) + "...";
    if (d.dueDates && d.dueDates.includes("due today")) line += " (DUE)";
    lines.push(`• ${line}`);
  }
  return lines.join("\n");
}

function formatAnnouncement(cls: ClassData, day: DayData, dayIdx: number, weekOf: string, greeting: string): string {
  const date = formatDate(weekOf, day.day);
  const emoji = getClassEmoji(cls.name);
  let t = `**${date}**\n\n${greeting}\n\n${emoji} ${cls.name}`;
  if (cls.period) t += ` — Period ${cls.period}`;
  t += `\n\n**Objective:** ${day.objective}`;
  t += `\n\n**Today's Plan:**\n${day.plan}`;
  if (day.dueDates && day.dueDates.trim()) t += `\n\n**Due Dates:** ${day.dueDates}`;
  const rem = buildRemaining(cls.days, dayIdx);
  if (rem) t += `\n\n**This Week:**\n${rem}`;
  if (day.notes && day.notes.trim()) t += `\n\n📝 **Note:** ${day.notes}`;
  return t;
}

const SYSTEM_PROMPT = `You are a parser that converts messy teacher weekly plans into structured JSON. The input may be typed text, a brain dump, a voice transcript, or extracted text from a photo of a handwritten planner.

Output ONLY valid JSON with this exact structure, no markdown fences, no explanation:
{
  "classes": [
    {
      "name": "Class Name",
      "period": "1st",
      "days": [
        {
          "day": "Monday",
          "objective": "Clear, concise learning objective",
          "plan": "Activity flow using arrows: Step 1 → Step 2 → Step 3",
          "dueDates": "Any assignments due, or empty string",
          "notes": ""
        }
      ]
    }
  ]
}

Rules:
- Extract EVERY class mentioned
- Extract period numbers if mentioned (e.g., "Period 1" → "1st")
- For each class, extract ALL days mentioned (Monday through Friday)
- "objective" should be a clean, professional learning objective — infer from context if not stated
- "plan" should describe the class flow with → arrows between activities
- "dueDates" should capture any homework, assignments, or quizzes due
- "notes" for anything unusual (sub plans, field trips, schedule changes)
- If info is missing for a day, make reasonable inferences from context
- If the input is messy, incomplete, or from a photo — do your best to extract structure
- Output ONLY the JSON object. No backticks, no markdown, no preamble.`;

export default function Generator() {
  const [plan, setPlan] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [weekOf, setWeekOf] = useState(() => {
    const now = new Date();
    const d = now.getDay();
    const diff = d === 0 ? 1 : d === 6 ? 2 : -(d - 1);
    const mon = new Date(now);
    mon.setDate(now.getDate() + diff);
    return mon.toISOString().split("T")[0];
  });
  const [mode, setMode] = useState("week");
  const [daySelect, setDaySelect] = useState("Monday");
  const [announcements, setAnnouncements] = useState<Announcement[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState<number | string | null>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => setImagePreview(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const generate = async () => {
    setLoading(true);
    setError("");
    setAnnouncements(null);

    try {
      type MessageContent =
        | string
        | Array<
            | { type: "text"; text: string }
            | { type: "image"; source: { type: "base64"; media_type: string; data: string } }
          >;

      const messages: Array<{ role: string; content: MessageContent }> = [];

      if (imageFile && imagePreview) {
        const base64 = imagePreview.split(",")[1];
        const mediaType = imageFile.type || "image/jpeg";
        messages.push({
          role: "user",
          content: [
            { type: "image", source: { type: "base64", media_type: mediaType, data: base64 } },
            {
              type: "text",
              text: plan.trim()
                ? `Parse this photo of a weekly teaching plan into JSON. Additional context from the teacher: ${plan}`
                : "Parse this photo of a weekly teaching plan into the JSON structure. Extract every class and every day visible.",
            },
          ],
        });
      } else {
        messages.push({
          role: "user",
          content: `Parse this weekly teaching plan into the JSON structure. Extract every class and every day mentioned:\n\n${plan}`,
        });
      }

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
          "x-api-key": process.env.NEXT_PUBLIC_ANTHROPIC_API_KEY ?? "",
        },
        body: JSON.stringify({
          model: "claude-haiku-4-5-20251001",
          max_tokens: 4000,
          system: SYSTEM_PROMPT,
          messages,
        }),
      });

      if (!response.ok) throw new Error(`API error: ${response.status}`);

      const data = await response.json();
      const text = data.content.filter((b: { type: string }) => b.type === "text").map((b: { text: string }) => b.text).join("");
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed: ParsedData = JSON.parse(clean);

      if (!parsed.classes || !Array.isArray(parsed.classes)) throw new Error("Invalid response");

      const results: Announcement[] = [];
      const greetings: Record<string, string> = {};
      DAYS.forEach((d) => { greetings[d] = getGreeting(d); });
      const daysToGen = mode === "day" ? [daySelect] : DAYS;

      for (const dayName of daysToGen) {
        const dayIdx = DAYS.indexOf(dayName);
        for (const cls of parsed.classes) {
          const dayData = cls.days?.find((d) => d.day.toLowerCase() === dayName.toLowerCase());
          if (!dayData) continue;
          results.push({
            className: cls.name,
            day: dayName,
            text: formatAnnouncement(cls, dayData, dayIdx, weekOf, greetings[dayName]),
          });
        }
      }

      setAnnouncements(results);
      setTimeout(() => outputRef.current?.scrollIntoView({ behavior: "smooth" }), 200);
    } catch (err) {
      const e = err as Error;
      setError(
        e.message.includes("JSON")
          ? "Couldn't parse the plan. Try adding more detail — class names, days, and topics."
          : `Something went wrong: ${e.message}`
      );
    } finally {
      setLoading(false);
    }
  };

  const copyOne = async (text: string, idx: number | string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(idx);
    setTimeout(() => setCopied(null), 2000);
  };

  const copyAll = () => {
    if (!announcements) return;
    const full = announcements.map((a) => a.text).join("\n\n---\n\n");
    copyOne(full, "all");
  };

  const hasInput = plan.trim() || imageFile;

  return (
    <div style={{ background: "#FFFDF7", color: "#1A1A2E", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400;1,6..72,500&family=Source+Sans+3:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }

        .g-container { max-width: 820px; margin: 0 auto; padding: 40px 24px 80px; font-family: 'Source Sans 3', sans-serif; }

        .g-back {
          display: inline-flex; align-items: center; gap: 6px;
          color: #706848; font-size: 14px; text-decoration: none;
          margin-bottom: 28px; font-weight: 500; transition: color 0.2s;
        }
        .g-back:hover { color: #1A1A2E; }

        .g-logo {
          font-family: 'Newsreader', serif;
          font-size: 26px; font-weight: 500; color: #1A1A2E;
          margin-bottom: 4px; letter-spacing: -0.02em;
        }
        .g-logo .eie { transition: color 0.4s ease; }
        .g-logo:hover .eie { color: #C49A20; }

        .g-title {
          font-family: 'Newsreader', serif;
          font-size: 36px; font-weight: 400; color: #1A1A2E;
          letter-spacing: -0.02em; margin-bottom: 8px; line-height: 1.15;
        }
        .g-subtitle {
          font-size: 16px; color: #706848; line-height: 1.6; margin-bottom: 32px;
        }

        .g-card {
          background: #FFFFFF;
          border: 1px solid rgba(26,26,46,0.07);
          border-radius: 16px; padding: 24px; margin-bottom: 16px;
        }
        .g-label {
          display: block; font-size: 12px; font-weight: 700;
          letter-spacing: 0.06em; text-transform: uppercase;
          color: #706848; margin-bottom: 10px;
        }
        .g-textarea {
          width: 100%; min-height: 200px;
          background: #FFFDF7; border: 1px solid rgba(26,26,46,0.1);
          border-radius: 10px; padding: 14px; color: #1A1A2E;
          font-size: 14px; font-family: 'Source Sans 3', sans-serif;
          line-height: 1.7; resize: vertical; outline: none;
          transition: border-color 0.2s;
        }
        .g-textarea:focus { border-color: #C49A20; }
        .g-textarea::placeholder { color: #C8C0B0; }

        .g-photo-area {
          border: 2px dashed rgba(26,26,46,0.1);
          border-radius: 12px; padding: 32px; text-align: center;
          cursor: pointer; transition: all 0.2s; position: relative;
          background: rgba(196,154,32,0.02);
        }
        .g-photo-area:hover { border-color: #C49A20; background: rgba(196,154,32,0.04); }
        .g-photo-icon { font-size: 36px; margin-bottom: 8px; display: block; }
        .g-photo-text { font-size: 14px; color: #706848; }
        .g-photo-hint { font-size: 12px; color: #B8B0A0; margin-top: 4px; }
        .g-photo-input { position: absolute; inset: 0; opacity: 0; cursor: pointer; }

        .g-preview-wrap {
          margin-top: 12px; position: relative; display: inline-block;
          border-radius: 10px; overflow: hidden;
        }
        .g-preview-img { max-width: 100%; max-height: 200px; border-radius: 10px; display: block; }
        .g-preview-remove {
          position: absolute; top: 8px; right: 8px;
          width: 28px; height: 28px; border-radius: 50%;
          background: rgba(0,0,0,0.6); border: none;
          color: white; font-size: 16px; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: background 0.2s;
        }
        .g-preview-remove:hover { background: rgba(0,0,0,0.8); }

        .g-or {
          text-align: center; color: #B8B0A0; font-size: 13px;
          margin: -4px 0; position: relative; z-index: 1;
        }
        .g-or span { background: #FFFDF7; padding: 0 12px; }

        .g-row { display: flex; gap: 12px; flex-wrap: wrap; align-items: end; }
        .g-field { flex: 1; min-width: 130px; }

        .g-input, .g-select {
          width: 100%; background: #FFFDF7;
          border: 1px solid rgba(26,26,46,0.1);
          border-radius: 10px; padding: 10px 14px; color: #1A1A2E;
          font-size: 14px; font-family: 'Source Sans 3', sans-serif;
          outline: none; transition: border-color 0.2s;
        }
        .g-input:focus, .g-select:focus { border-color: #C49A20; }

        .g-toggle {
          display: flex; background: #FFFDF7;
          border: 1px solid rgba(26,26,46,0.1);
          border-radius: 10px; overflow: hidden;
        }
        .g-toggle-btn {
          flex: 1; padding: 10px 16px; background: transparent;
          border: none; color: #706848; font-size: 13px; font-weight: 600;
          font-family: 'Source Sans 3', sans-serif; cursor: pointer;
          transition: all 0.2s;
        }
        .g-toggle-btn.active { background: rgba(196,154,32,0.12); color: #8B6914; }

        .g-generate {
          width: 100%; padding: 16px; background: #C49A20;
          border: none; border-radius: 12px; color: white;
          font-size: 16px; font-weight: 600;
          font-family: 'Source Sans 3', sans-serif;
          cursor: pointer; transition: all 0.25s; margin-top: 8px;
        }
        .g-generate:hover:not(:disabled) {
          background: #A88218; transform: translateY(-1px);
          box-shadow: 0 8px 24px rgba(196,154,32,0.2);
        }
        .g-generate:disabled { opacity: 0.45; cursor: not-allowed; }

        .g-loading { display: inline-flex; align-items: center; gap: 10px; }
        .g-spinner {
          width: 18px; height: 18px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: white; border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        .g-error {
          padding: 14px 18px; background: #FFF5F5;
          border: 1px solid rgba(196,67,75,0.15);
          border-radius: 12px; color: #C4424B;
          font-size: 14px; margin-top: 16px;
        }

        .g-output-header {
          display: flex; justify-content: space-between;
          align-items: center; margin-bottom: 16px; flex-wrap: wrap; gap: 10px;
        }
        .g-count { font-size: 14px; font-weight: 600; color: #8B6914; }
        .g-copy-all {
          padding: 8px 18px; background: rgba(196,154,32,0.08);
          border: 1px solid rgba(196,154,32,0.18);
          border-radius: 8px; color: #8B6914;
          font-size: 13px; font-weight: 600;
          font-family: 'Source Sans 3', sans-serif;
          cursor: pointer; transition: all 0.2s;
        }
        .g-copy-all:hover { background: rgba(196,154,32,0.14); }

        .g-announcement {
          background: #FFFFFF;
          border: 1px solid rgba(26,26,46,0.06);
          border-radius: 14px; padding: 22px; margin-bottom: 12px;
          transition: border-color 0.2s;
        }
        .g-announcement:hover { border-color: rgba(196,154,32,0.2); }

        .g-ann-meta {
          display: flex; justify-content: space-between;
          align-items: center; margin-bottom: 12px;
        }
        .g-day-tag {
          padding: 3px 10px; background: rgba(196,154,32,0.1);
          border-radius: 6px; font-size: 11px; font-weight: 700;
          letter-spacing: 0.05em; text-transform: uppercase; color: #8B6914;
        }
        .g-copy-btn {
          padding: 5px 14px; background: rgba(26,26,46,0.03);
          border: 1px solid rgba(26,26,46,0.08);
          border-radius: 6px; color: #706848; font-size: 12px;
          font-weight: 500; font-family: 'Source Sans 3', sans-serif;
          cursor: pointer; transition: all 0.2s;
        }
        .g-copy-btn:hover { background: rgba(196,154,32,0.1); color: #8B6914; }
        .g-copy-btn.copied { background: #E8F5E9; border-color: rgba(76,175,80,0.2); color: #2E7D32; }

        .g-ann-text {
          font-size: 14px; line-height: 1.75; color: #3A3A4E;
          white-space: pre-wrap; word-break: break-word;
        }
        .g-ann-text strong { color: #1A1A2E; font-weight: 600; }

        .g-example-btn {
          display: inline-block; margin-top: 8px;
          padding: 6px 14px; background: rgba(26,26,46,0.03);
          border: 1px solid rgba(26,26,46,0.08);
          border-radius: 8px; color: #706848; font-size: 12px;
          font-weight: 500; cursor: pointer; transition: all 0.2s;
          font-family: 'Source Sans 3', sans-serif;
        }
        .g-example-btn:hover { color: #1A1A2E; border-color: rgba(26,26,46,0.15); }

        .g-privacy {
          text-align: center; margin-top: 40px; padding-top: 20px;
          border-top: 1px solid rgba(26,26,46,0.06);
          font-size: 13px; color: #B8B0A0;
        }
        .g-privacy a { color: #C49A20; text-decoration: none; font-weight: 600; }

        @media (max-width: 640px) {
          .g-row { flex-direction: column; }
        }
      `}</style>

      <div className="g-container">
        <a href="/" className="g-back">← Back to Echieve</a>

        <div className="g-logo" style={{ cursor: "default" }}>
          <span className="eie">E</span>ch<span className="eie">i</span>ev<span className="eie">e</span>
        </div>
        <h1 className="g-title">Announcement Generator</h1>
        <p className="g-subtitle">
          Paste your weekly plan, upload a photo of your planner, or just brain-dump what you&apos;re teaching.
          We&apos;ll turn it into formatted Google Classroom announcements you can copy and paste.
        </p>

        {/* Text input */}
        <div className="g-card">
          <label className="g-label">Your weekly plan</label>
          <textarea
            className="g-textarea"
            value={plan}
            onChange={(e) => setPlan(e.target.value)}
            placeholder={"Paste your plan here — class names, days, topics, due dates...\n\nYou can paste messy notes, a voice memo transcript, bullet points — whatever you've got. It doesn't need to be neat."}
          />
          <button className="g-example-btn" onClick={() => setPlan(EXAMPLE_PLAN)}>
            Load example plan →
          </button>
        </div>

        {/* Or divider */}
        <div className="g-or"><span>or combine with a photo</span></div>

        {/* Photo input */}
        <div className="g-card">
          <label className="g-label">Upload a photo of your planner</label>
          {!imagePreview ? (
            <div className="g-photo-area">
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="g-photo-input"
                onChange={handleImageSelect}
              />
              <span className="g-photo-icon">📷</span>
              <div className="g-photo-text">Click to upload or take a photo</div>
              <div className="g-photo-hint">Works with handwritten planners, printed schedules, whiteboard photos</div>
            </div>
          ) : (
            <div className="g-preview-wrap">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imagePreview} alt="Planner preview" className="g-preview-img" />
              <button className="g-preview-remove" onClick={removeImage}>✕</button>
            </div>
          )}
        </div>

        {/* Settings */}
        <div className="g-card">
          <div className="g-row">
            <div className="g-field">
              <label className="g-label">Week of</label>
              <input
                type="date" className="g-input" value={weekOf}
                onChange={(e) => setWeekOf(e.target.value)}
              />
            </div>
            <div className="g-field">
              <label className="g-label">Mode</label>
              <div className="g-toggle">
                <button className={`g-toggle-btn ${mode === "day" ? "active" : ""}`} onClick={() => setMode("day")}>1 Day</button>
                <button className={`g-toggle-btn ${mode === "week" ? "active" : ""}`} onClick={() => setMode("week")}>Full Week</button>
              </div>
            </div>
            {mode === "day" && (
              <div className="g-field">
                <label className="g-label">Day</label>
                <select className="g-select" value={daySelect} onChange={(e) => setDaySelect(e.target.value)}>
                  {DAYS.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Generate */}
        <button className="g-generate" disabled={!hasInput || loading} onClick={generate}>
          {loading ? (
            <span className="g-loading"><span className="g-spinner" /> Reading your plan...</span>
          ) : (
            `Generate ${mode === "day" ? "today's" : "all 25"} announcements`
          )}
        </button>

        {error && <div className="g-error">{error}</div>}

        {/* Output */}
        {announcements && announcements.length > 0 && (
          <div ref={outputRef} style={{ marginTop: 32 }}>
            <div className="g-output-header">
              <span className="g-count">
                {announcements.length} announcement{announcements.length !== 1 ? "s" : ""} generated
              </span>
              <button className="g-copy-all" onClick={copyAll}>
                {copied === "all" ? "✓ Copied all!" : "Copy all"}
              </button>
            </div>

            {announcements.map((a, i) => {
              const html = a.text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
              return (
                <div key={i} className="g-announcement">
                  <div className="g-ann-meta">
                    <span className="g-day-tag">{a.day} · {a.className}</span>
                    <button
                      className={`g-copy-btn ${copied === i ? "copied" : ""}`}
                      onClick={() => copyOne(a.text, i)}
                    >
                      {copied === i ? "✓ Copied" : "Copy"}
                    </button>
                  </div>
                  <div className="g-ann-text" dangerouslySetInnerHTML={{ __html: html }} />
                </div>
              );
            })}
          </div>
        )}

        <div className="g-privacy">
          Your plan is processed and immediately discarded. We never store your data.<br />
          Built by <a href="/">Echieve</a> — Everything Is Easy
        </div>
      </div>
    </div>
  );
}
