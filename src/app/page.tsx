"use client";

import { useState, useCallback, useEffect } from "react";
import lokaData from "../../public/loka.json";

type Dish = {
  name: string;
  ingredient: string[];
};

type LokaData = {
  loka_misy_hena: Dish[];
  loka_tsy_misy_hena: Dish[];
};

const data = lokaData as LokaData;
const allDishes = [
  ...data.loka_misy_hena.map((d) => ({ ...d, category: "Misy hena" })),
  ...data.loka_tsy_misy_hena.map((d) => ({ ...d, category: "Tsy misy hena" })),
];

function getRandomDishes(count: number): (Dish & { category: string })[] {
  const shuffled = [...allDishes].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export default function Home() {
  const [count, setCount] = useState(3);
  const [results, setResults] = useState<(Dish & { category: string })[]>([]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  const randomize = useCallback(() => {
    setIsSpinning(true);
    setTimeout(() => {
      setResults(getRandomDishes(count));
      setAnimKey((k) => k + 1);
      setIsSpinning(false);
    }, 400);
  }, [count]);

  useEffect(() => {
    setResults(getRandomDishes(count));
  }, []);

  const categoryColors: Record<string, { bg: string; text: string; badge: string }> = {
    "Misy hena": {
      bg: "linear-gradient(135deg, #1a0533 0%, #2d0b5a 100%)",
      text: "#e8b4ff",
      badge: "rgba(180,80,255,0.25)",
    },
    "Tsy misy hena": {
      bg: "linear-gradient(135deg, #0a2a1a 0%, #0d3d28 100%)",
      text: "#7fffb2",
      badge: "rgba(50,220,130,0.2)",
    },
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          background: #060a12;
          font-family: 'Outfit', sans-serif;
          min-height: 100vh;
        }

        .page-wrapper {
          min-height: 100vh;
          background: radial-gradient(ellipse at 20% 20%, rgba(120, 40, 255, 0.12) 0%, transparent 50%),
                      radial-gradient(ellipse at 80% 80%, rgba(0, 200, 130, 0.08) 0%, transparent 50%),
                      #060a12;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 48px 20px 60px;
        }

        .hero {
          text-align: center;
          margin-bottom: 48px;
        }

        .hero-badge {
          display: inline-block;
          background: rgba(180, 80, 255, 0.15);
          border: 1px solid rgba(180, 80, 255, 0.35);
          color: #c97eff;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;
          padding: 6px 18px;
          border-radius: 100px;
          margin-bottom: 24px;
        }

        .hero h1 {
          font-size: clamp(36px, 6vw, 72px);
          font-weight: 800;
          line-height: 1.1;
          background: linear-gradient(135deg, #ffffff 0%, #b97cff 40%, #5fffa0 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 16px;
        }

        .hero p {
          color: rgba(255,255,255,0.45);
          font-size: 16px;
          font-weight: 400;
        }

        .controls {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 48px;
          flex-wrap: wrap;
          justify-content: center;
        }

        .count-label {
          color: rgba(255,255,255,0.5);
          font-size: 14px;
          font-weight: 500;
        }

        .count-selector {
          display: flex;
          align-items: center;
          gap: 0;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 14px;
          overflow: hidden;
        }

        .count-btn {
          background: transparent;
          border: none;
          color: rgba(255,255,255,0.7);
          font-size: 20px;
          width: 44px;
          height: 44px;
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
          font-family: 'Outfit', sans-serif;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .count-btn:hover {
          background: rgba(180, 80, 255, 0.2);
          color: #fff;
        }
        .count-btn:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        .count-value {
          color: #fff;
          font-weight: 700;
          font-size: 18px;
          min-width: 32px;
          text-align: center;
        }

        .randomize-btn {
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg, #8b2fff, #5f30e0);
          border: none;
          color: #fff;
          font-family: 'Outfit', sans-serif;
          font-size: 16px;
          font-weight: 700;
          letter-spacing: 0.5px;
          padding: 14px 36px;
          border-radius: 14px;
          cursor: pointer;
          transition: transform 0.15s, box-shadow 0.15s, opacity 0.2s;
          box-shadow: 0 8px 30px rgba(139, 47, 255, 0.4);
        }
        .randomize-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent);
          opacity: 0;
          transition: opacity 0.2s;
        }
        .randomize-btn:hover::before { opacity: 1; }
        .randomize-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 40px rgba(139, 47, 255, 0.5);
        }
        .randomize-btn:active { transform: translateY(0); }
        .randomize-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }

        .spinning .randomize-btn { animation: pulse-btn 0.4s ease; }
        @keyframes pulse-btn {
          0% { transform: scale(1); }
          50% { transform: scale(0.96); }
          100% { transform: scale(1); }
        }

        .results-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 20px;
          width: 100%;
          max-width: 960px;
        }

        .dish-card {
          border-radius: 20px;
          padding: 24px;
          border: 1px solid rgba(255,255,255,0.08);
          position: relative;
          overflow: hidden;
          animation: cardIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
          backdrop-filter: blur(10px);
        }
        .dish-card:nth-child(1) { animation-delay: 0.05s; }
        .dish-card:nth-child(2) { animation-delay: 0.10s; }
        .dish-card:nth-child(3) { animation-delay: 0.15s; }
        .dish-card:nth-child(4) { animation-delay: 0.20s; }
        .dish-card:nth-child(5) { animation-delay: 0.25s; }
        .dish-card:nth-child(6) { animation-delay: 0.30s; }
        .dish-card:nth-child(7) { animation-delay: 0.35s; }

        @keyframes cardIn {
          from { opacity: 0; transform: translateY(24px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }

        .dish-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: inherit;
          opacity: 0.6;
          z-index: 0;
        }
        .dish-card > * { position: relative; z-index: 1; }

        .dish-glow {
          position: absolute;
          width: 120px;
          height: 120px;
          border-radius: 50%;
          top: -30px;
          right: -30px;
          filter: blur(40px);
          opacity: 0.35;
          z-index: 0;
        }

        .dish-number {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          opacity: 0.5;
          margin-bottom: 10px;
        }

        .dish-name {
          font-size: 20px;
          font-weight: 700;
          color: #fff;
          margin-bottom: 14px;
          line-height: 1.3;
        }

        .dish-category {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          font-weight: 600;
          padding: 4px 12px;
          border-radius: 100px;
          margin-bottom: 16px;
          letter-spacing: 0.5px;
        }

        .ingredients-label {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          opacity: 0.45;
          color: #fff;
          margin-bottom: 10px;
        }

        .ingredients-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .ingredient-chip {
          font-size: 13px;
          font-weight: 500;
          padding: 5px 12px;
          border-radius: 100px;
          background: rgba(255,255,255,0.08);
          color: rgba(255,255,255,0.75);
          border: 1px solid rgba(255,255,255,0.1);
          transition: background 0.2s;
        }
        .ingredient-chip:hover {
          background: rgba(255,255,255,0.14);
        }

        .stats-bar {
          display: flex;
          gap: 24px;
          margin-top: 48px;
          flex-wrap: wrap;
          justify-content: center;
        }
        .stat {
          text-align: center;
        }
        .stat-value {
          font-size: 28px;
          font-weight: 800;
          color: #b97cff;
        }
        .stat-label {
          font-size: 12px;
          color: rgba(255,255,255,0.35);
          font-weight: 500;
          letter-spacing: 1px;
          text-transform: uppercase;
          margin-top: 2px;
        }

        @media (max-width: 480px) {
          .results-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="page-wrapper">
        <div className="hero">
          <div className="hero-badge">🍽️ Loka Randomizer</div>
          <h1>Inona ny hanina<br />androany?</h1>
          <p>Avelao ny hasasarana — hiailin-tsaina isika!</p>
        </div>

        <div className={`controls ${isSpinning ? "spinning" : ""}`}>
          <span className="count-label">Isan'ny loka</span>
          <div className="count-selector">
            <button
              className="count-btn"
              onClick={() => setCount((c) => Math.max(1, c - 1))}
              disabled={count <= 1}
            >
              −
            </button>
            <span className="count-value">{count}</span>
            <button
              className="count-btn"
              onClick={() => setCount((c) => Math.min(7, c + 1))}
              disabled={count >= 7}
            >
              +
            </button>
          </div>
          <button
            className="randomize-btn"
            onClick={randomize}
            disabled={isSpinning}
          >
            {isSpinning ? "⏳ Misafidy..." : "🎲 Safidy Tsikera!"}
          </button>
        </div>

        <div className="results-grid" key={animKey}>
          {results.map((dish, i) => {
            const colors = categoryColors[dish.category];
            const glowColor =
              dish.category === "Misy hena" ? "#9944ff" : "#22cc77";
            return (
              <div
                key={`${dish.name}-${i}`}
                className="dish-card"
                style={{ background: colors.bg }}
              >
                <div
                  className="dish-glow"
                  style={{ background: glowColor }}
                />
                <div className="dish-number" style={{ color: colors.text }}>
                  #{String(i + 1).padStart(2, "0")}
                </div>
                <div className="dish-name">{dish.name}</div>
                <div
                  className="dish-category"
                  style={{
                    background: colors.badge,
                    color: colors.text,
                  }}
                >
                  {dish.category === "Misy hena" ? "🥩" : "🥦"}{" "}
                  {dish.category}
                </div>
                <div className="ingredients-label">Ingredients</div>
                <div className="ingredients-list">
                  {dish.ingredient.map((ing) => (
                    <span key={ing} className="ingredient-chip">
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="stats-bar">
          <div className="stat">
            <div className="stat-value">{allDishes.length}</div>
            <div className="stat-label">Loka rehetra</div>
          </div>
          <div className="stat">
            <div className="stat-value">{data.loka_misy_hena.length}</div>
            <div className="stat-label">Misy hena</div>
          </div>
          <div className="stat">
            <div className="stat-value">{data.loka_tsy_misy_hena.length}</div>
            <div className="stat-label">Tsy misy hena</div>
          </div>
        </div>
      </div>
    </>
  );
}
