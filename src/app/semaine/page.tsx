"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import lokaData from "../../../public/loka.json";
import lokaMarainaData from "../../../public/lokaMaraina.json";

type Dish = { name: string; ingredient: string[] };
type MealType = "maraina" | "atoandro" | "ariva";

type DayMeals = {
  maraina: Dish;
  atoandro: Dish & { misy_hena: boolean };
  ariva: Dish & { misy_hena: boolean };
};

const DAYS = ["Alatsinainy", "Talata", "Alarobia", "Alakamisy", "Zoma", "Sabotsy", "Alahady"];
const DAYS_SHORT = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

function generateWeekPlan(): DayMeals[] {
  const marainaPool = shuffle(lokaMarainaData.loka_maraina);
  const misyHenaPool = shuffle(lokaData.loka_misy_hena);
  const tsyMisyPool = shuffle(lokaData.loka_tsy_misy_hena);

  const slots14: Array<Dish & { misy_hena: boolean }> = [
    ...misyHenaPool.slice(0, 2).map((d) => ({ ...d, misy_hena: true })),
    ...tsyMisyPool.slice(0, 12).map((d) => ({ ...d, misy_hena: false })),
  ].sort(() => Math.random() - 0.5);

  return DAYS.map((_, i) => ({
    maraina: marainaPool[i % marainaPool.length],
    atoandro: slots14[i * 2],
    ariva: slots14[i * 2 + 1],
  }));
}

const MEAL_META: Record<MealType, { label: string; emoji: string; color: string; bg: string }> = {
  maraina:  { label: "Maraina",  emoji: "🌅", color: "#f59e0b", bg: "rgba(245,158,11,0.1)"  },
  atoandro: { label: "Atoandro", emoji: "☀️", color: "#3b82f6", bg: "rgba(59,130,246,0.1)"  },
  ariva:    { label: "Ariva",    emoji: "🌙", color: "#8b5cf6", bg: "rgba(139,92,246,0.1)"  },
};

export default function SemainePage() {
  const [plan, setPlan]               = useState<DayMeals[]>(() => generateWeekPlan());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const expandedRef = useRef<HTMLDivElement>(null);

  const regenerate = useCallback(() => {
    setIsGenerating(true);
    setExpandedIdx(null);
    setTimeout(() => {
      setPlan(generateWeekPlan());
      setIsGenerating(false);
    }, 450);
  }, []);

  // Close expanded card when clicking outside
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        expandedIdx !== null &&
        expandedRef.current &&
        !expandedRef.current.contains(e.target as Node)
      ) {
        setExpandedIdx(null);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [expandedIdx]);

  const misyHenaCount = plan.reduce(
    (acc, d) => acc + (d.atoandro.misy_hena ? 1 : 0) + (d.ariva.misy_hena ? 1 : 0),
    0
  );

  const displayDays =
    selectedDay !== null
      ? [{ day: plan[selectedDay], idx: selectedDay }]
      : plan.map((day, idx) => ({ day, idx }));

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #07090f; font-family: 'Outfit', sans-serif; }

        .page {
          min-height: 100vh;
          background: radial-gradient(ellipse at 10% 10%, rgba(139,92,246,0.12) 0%, transparent 50%),
                      radial-gradient(ellipse at 90% 90%, rgba(245,158,11,0.07) 0%, transparent 50%),
                      #07090f;
          padding: 40px 16px 80px;
        }

        /* HEADER */
        .header { text-align: center; margin-bottom: 40px; }
        .header-badge {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(139,92,246,0.15); border: 1px solid rgba(139,92,246,0.3);
          color: #a78bfa; font-size: 11px; font-weight: 700;
          letter-spacing: 3px; text-transform: uppercase;
          padding: 6px 18px; border-radius: 100px; margin-bottom: 20px;
        }
        .header h1 {
          font-size: clamp(30px, 5vw, 58px); font-weight: 900;
          background: linear-gradient(135deg, #fff 0%, #c4b5fd 45%, #fbbf24 100%);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text; line-height: 1.1; margin-bottom: 10px;
        }
        .header p { color: rgba(255,255,255,0.38); font-size: 15px; }

        /* TOP BAR */
        .topbar { display: flex; align-items: center; justify-content: center; gap: 16px; flex-wrap: wrap; margin-bottom: 32px; }
        .stats-pills { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; }
        .pill { display: inline-flex; align-items: center; gap: 6px; padding: 7px 16px; border-radius: 100px; font-size: 13px; font-weight: 600; }
        .pill-purple { background: rgba(139,92,246,0.18); color: #c4b5fd; border: 1px solid rgba(139,92,246,0.3); }
        .pill-amber  { background: rgba(245,158,11,0.18);  color: #fcd34d; border: 1px solid rgba(245,158,11,0.3); }
        .pill-green  { background: rgba(34,197,94,0.15);   color: #86efac; border: 1px solid rgba(34,197,94,0.25); }

        .gen-btn {
          background: linear-gradient(135deg, #7c3aed, #6d28d9); border: none;
          color: #fff; font-family: 'Outfit', sans-serif; font-size: 15px; font-weight: 700;
          padding: 12px 28px; border-radius: 12px; cursor: pointer;
          transition: transform 0.15s, box-shadow 0.15s;
          box-shadow: 0 6px 24px rgba(124,58,237,0.4);
        }
        .gen-btn:hover { transform: translateY(-2px); box-shadow: 0 10px 32px rgba(124,58,237,0.5); }
        .gen-btn:disabled { opacity: 0.55; cursor: not-allowed; transform: none; }

        /* DAY TABS */
        .day-tabs { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; margin-bottom: 32px; }
        .day-tab {
          background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);
          color: rgba(255,255,255,0.5); font-family: 'Outfit', sans-serif;
          font-size: 13px; font-weight: 600; padding: 8px 18px; border-radius: 10px;
          cursor: pointer; transition: all 0.2s;
        }
        .day-tab:hover { background: rgba(255,255,255,0.08); color: rgba(255,255,255,0.8); }
        .day-tab.active { background: rgba(139,92,246,0.25); border-color: rgba(139,92,246,0.5); color: #c4b5fd; }
        .day-tab.all-tab.active { background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.25); color: #fff; }

        /* WEEK GRID */
        .week-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
          max-width: 1200px;
          margin: 0 auto;
          animation: fadeIn 0.4s ease;
          align-items: start;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ── OVERLAY (dim background when a card is expanded) ── */
        .overlay {
          position: fixed; inset: 0; z-index: 10;
          background: rgba(0,0,0,0.55);
          backdrop-filter: blur(3px);
          animation: overlayIn 0.25s ease;
          pointer-events: auto;
        }
        @keyframes overlayIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }

        /* DAY CARD — collapsed */
        .day-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 20px;
          overflow: hidden;
          cursor: pointer;
          transition: transform 0.22s cubic-bezier(0.34,1.56,0.64,1),
                      border-color 0.2s,
                      box-shadow 0.2s;
          position: relative;
          z-index: 1;
        }
        .day-card:hover:not(.expanded) {
          transform: translateY(-4px) scale(1.015);
          border-color: rgba(255,255,255,0.16);
          box-shadow: 0 12px 40px rgba(0,0,0,0.35);
        }

        /* DAY CARD — EXPANDED */
        .day-card.expanded {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) scale(1) !important;
          width: min(700px, 94vw);
          max-height: 88vh;
          overflow-y: auto;
          z-index: 20;
          border-color: rgba(139,92,246,0.5);
          box-shadow: 0 32px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(139,92,246,0.3);
          background: #0f1020;
          border-radius: 24px;
          cursor: default;
          animation: expandCard 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }
        @keyframes expandCard {
          from { opacity: 0.4; transform: translate(-50%, -50%) scale(0.82); }
          to   { opacity: 1;   transform: translate(-50%, -50%) scale(1);   }
        }
        .day-card.expanded::-webkit-scrollbar { width: 5px; }
        .day-card.expanded::-webkit-scrollbar-thumb { background: rgba(139,92,246,0.4); border-radius: 4px; }

        /* CLOSE BUTTON (visible only when expanded) */
        .close-btn {
          display: none;
          position: absolute;
          top: 14px; right: 14px;
          width: 30px; height: 30px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.15);
          background: rgba(255,255,255,0.07);
          color: rgba(255,255,255,0.6);
          font-size: 16px;
          cursor: pointer;
          align-items: center;
          justify-content: center;
          transition: background 0.15s, color 0.15s;
          z-index: 2;
          line-height: 1;
        }
        .day-card.expanded .close-btn { display: flex; }
        .close-btn:hover { background: rgba(239,68,68,0.25); color: #fca5a5; border-color: rgba(239,68,68,0.4); }

        /* DAY HEADER */
        .day-header {
          padding: 16px 20px 12px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          display: flex; align-items: center; justify-content: space-between;
          transition: padding 0.3s;
        }
        .day-card.expanded .day-header { padding: 22px 24px 16px; }

        .day-name {
          font-size: 18px; font-weight: 800; color: #fff;
          transition: font-size 0.3s;
        }
        .day-card.expanded .day-name { font-size: 26px; }

        .day-num {
          font-size: 12px; color: rgba(255,255,255,0.3);
          font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase;
          transition: font-size 0.3s;
        }
        .day-card.expanded .day-num { font-size: 13px; }

        .hena-badge {
          font-size: 11px; font-weight: 700; padding: 3px 10px;
          border-radius: 100px; background: rgba(239,68,68,0.2);
          color: #fca5a5; border: 1px solid rgba(239,68,68,0.3);
        }

        /* CLICK HINT */
        .click-hint {
          font-size: 10px; color: rgba(255,255,255,0.22);
          letter-spacing: 1px; text-align: center;
          padding: 8px 0 4px;
          transition: opacity 0.2s;
        }
        .day-card.expanded .click-hint { display: none; }
        .day-card:hover .click-hint { color: rgba(255,255,255,0.38); }

        /* MEAL ROWS */
        .meals { padding: 8px 0; }
        .meal-row {
          padding: 10px 20px;
          display: flex; flex-direction: column; gap: 6px;
          border-bottom: 1px solid rgba(255,255,255,0.04);
          transition: background 0.15s, padding 0.3s;
        }
        .meal-row:last-child { border-bottom: none; }
        .meal-row:hover { background: rgba(255,255,255,0.025); }
        .day-card.expanded .meal-row { padding: 16px 24px; gap: 10px; }

        .meal-label { display: flex; align-items: center; gap: 8px; }
        .meal-icon {
          width: 28px; height: 28px;
          border-radius: 8px; display: flex; align-items: center;
          justify-content: center; font-size: 14px; flex-shrink: 0;
          transition: width 0.3s, height 0.3s, font-size 0.3s, border-radius 0.3s;
        }
        .day-card.expanded .meal-icon { width: 38px; height: 38px; font-size: 19px; border-radius: 11px; }

        .meal-type {
          font-size: 10px; font-weight: 700; letter-spacing: 2px;
          text-transform: uppercase; opacity: 0.6; transition: font-size 0.3s;
        }
        .day-card.expanded .meal-type { font-size: 12px; }

        .meal-hena-tag {
          margin-left: auto; font-size: 10px; font-weight: 700;
          padding: 2px 8px; border-radius: 100px;
          background: rgba(239,68,68,0.18); color: #fca5a5;
          border: 1px solid rgba(239,68,68,0.25);
        }

        .meal-name {
          font-size: 15px; font-weight: 700; color: rgba(255,255,255,0.92);
          padding-left: 36px;
          transition: font-size 0.3s, padding-left 0.3s;
        }
        .day-card.expanded .meal-name { font-size: 20px; padding-left: 46px; }

        .meal-ingredients { display: flex; flex-wrap: wrap; gap: 6px; padding-left: 36px; transition: padding-left 0.3s; }
        .day-card.expanded .meal-ingredients { gap: 8px; padding-left: 46px; }

        .ingr-chip {
          font-size: 11px; font-weight: 500; padding: 3px 9px;
          border-radius: 100px; background: rgba(255,255,255,0.06);
          color: rgba(255,255,255,0.5); border: 1px solid rgba(255,255,255,0.08);
          transition: font-size 0.3s, padding 0.3s;
        }
        .day-card.expanded .ingr-chip { font-size: 13px; padding: 5px 13px; }

        /* section divider between meals in expanded */
        .day-card.expanded .meal-row {
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        .day-card.expanded .meal-row:last-child { border-bottom: none; }

        /* SUMMARY TABLE */
        .summary-section {
          max-width: 1200px; margin: 48px auto 0;
          background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.07);
          border-radius: 20px; overflow: hidden;
        }
        .summary-title {
          padding: 20px 24px 16px; font-size: 16px; font-weight: 700;
          color: rgba(255,255,255,0.7); border-bottom: 1px solid rgba(255,255,255,0.06); letter-spacing: 0.5px;
        }
        .summary-grid { display: grid; grid-template-columns: repeat(3, 1fr); }
        .summary-cell { padding: 20px 24px; border-right: 1px solid rgba(255,255,255,0.06); text-align: center; }
        .summary-cell:last-child { border-right: none; }
        .summary-val { font-size: 36px; font-weight: 900; margin-bottom: 4px; }
        .summary-lab { font-size: 12px; color: rgba(255,255,255,0.35); font-weight: 600; letter-spacing: 1px; text-transform: uppercase; }

        @media (max-width: 600px) {
          .week-grid { grid-template-columns: 1fr; }
          .summary-grid { grid-template-columns: 1fr; }
          .summary-cell { border-right: none; border-bottom: 1px solid rgba(255,255,255,0.06); }
        }
      `}</style>

      {/* Overlay when card expanded */}
      {expandedIdx !== null && <div className="overlay" onClick={() => setExpandedIdx(null)} />}

      <div className="page">
        {/* HEADER */}
        <div className="header">
          <div className="header-badge">📅 Planification Hebdomadaire</div>
          <h1>Loka ho an'ny Herinandro</h1>
          <p>Maraina · Atoandro · Ariva — 7 andro, 21 loka</p>
        </div>

        {/* TOP BAR */}
        <div className="topbar">
          <div className="stats-pills">
            <span className="pill pill-amber">🌅 7 Maraina</span>
            <span className="pill pill-purple">🥩 {misyHenaCount} Misy Hena</span>
            <span className="pill pill-green">🥦 {14 - misyHenaCount} Tsy Misy Hena</span>
          </div>
          <button className="gen-btn" onClick={regenerate} disabled={isGenerating}>
            {isGenerating ? "⏳ Miasa..." : "🔀 Averina indray"}
          </button>
        </div>

        {/* DAY FILTER TABS */}
        <div className="day-tabs">
          <button
            className={`day-tab all-tab ${selectedDay === null ? "active" : ""}`}
            onClick={() => setSelectedDay(null)}
          >
            Herinandro manontolo
          </button>
          {DAYS.map((day, i) => (
            <button
              key={day}
              className={`day-tab ${selectedDay === i ? "active" : ""}`}
              onClick={() => setSelectedDay(selectedDay === i ? null : i)}
            >
              {DAYS_SHORT[i]}
            </button>
          ))}
        </div>

        {/* WEEK GRID */}
        <div className="week-grid" key={isGenerating ? "spin" : "ready"}>
          {displayDays.map(({ day, idx }) => {
            const hasHena  = day.atoandro.misy_hena || day.ariva.misy_hena;
            const isExpanded = expandedIdx === idx;

            return (
              <div
                key={idx}
                ref={isExpanded ? expandedRef : null}
                className={`day-card ${isExpanded ? "expanded" : ""}`}
                onClick={() => !isExpanded && setExpandedIdx(idx)}
                style={{ pointerEvents: expandedIdx !== null && !isExpanded ? "none" : "auto" }}
              >
                {/* Close button (only in expanded) */}
                <button
                  className="close-btn"
                  onClick={(e) => { e.stopPropagation(); setExpandedIdx(null); }}
                  title="Hidio"
                >
                  ✕
                </button>

                <div className="day-header">
                  <div>
                    <div className="day-name">{DAYS[idx]}</div>
                    <div className="day-num">Andro {idx + 1} / 7</div>
                  </div>
                  {hasHena && <span className="hena-badge">🥩 Misy hena</span>}
                </div>

                {/* Small hint when collapsed */}
                {!isExpanded && <div className="click-hint">▼ tsindrio hahita bebe kokoa</div>}

                <div className="meals">
                  {(
                    [
                      { key: "maraina"  as MealType, dish: day.maraina,  isMeat: false },
                      { key: "atoandro" as MealType, dish: day.atoandro, isMeat: day.atoandro.misy_hena },
                      { key: "ariva"    as MealType, dish: day.ariva,    isMeat: day.ariva.misy_hena },
                    ] as Array<{ key: MealType; dish: Dish; isMeat: boolean }>
                  ).map(({ key, dish, isMeat }) => {
                    const meta = MEAL_META[key];
                    return (
                      <div className="meal-row" key={key} style={isExpanded ? { background: meta.bg } : {}}>
                        <div className="meal-label">
                          <div
                            className="meal-icon"
                            style={{ background: `${meta.color}22`, border: `1px solid ${meta.color}55` }}
                          >
                            {meta.emoji}
                          </div>
                          <span className="meal-type" style={{ color: meta.color }}>
                            {meta.label}
                          </span>
                          {isMeat && <span className="meal-hena-tag">🥩 Hena</span>}
                        </div>
                        <div className="meal-name">{dish.name}</div>
                        <div className="meal-ingredients">
                          {dish.ingredient.map((ing) => (
                            <span className="ingr-chip" key={ing}>{ing}</span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* SUMMARY */}
        <div className="summary-section">
          <div className="summary-title">📊 Résumé ny herinandro</div>
          <div className="summary-grid">
            <div className="summary-cell">
              <div className="summary-val" style={{ color: "#c4b5fd" }}>21</div>
              <div className="summary-lab">Loka rehetra</div>
            </div>
            <div className="summary-cell">
              <div className="summary-val" style={{ color: "#fca5a5" }}>{misyHenaCount}</div>
              <div className="summary-lab">Misy hena</div>
            </div>
            <div className="summary-cell">
              <div className="summary-val" style={{ color: "#86efac" }}>{14 - misyHenaCount + 7}</div>
              <div className="summary-lab">Tsy misy hena</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
