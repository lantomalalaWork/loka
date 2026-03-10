export default function AboutPage() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .about-page {
          min-height: 100vh;
          background: radial-gradient(ellipse at 30% 0%, rgba(124,58,237,0.13) 0%, transparent 55%),
                      radial-gradient(ellipse at 80% 100%, rgba(245,158,11,0.08) 0%, transparent 50%),
                      #07090f;
          font-family: 'Outfit', sans-serif;
          padding: 60px 20px 80px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        /* HERO */
        .about-hero {
          text-align: center;
          max-width: 680px;
          margin-bottom: 64px;
        }
        .about-badge {
          display: inline-block;
          background: rgba(245,158,11,0.15);
          border: 1px solid rgba(245,158,11,0.3);
          color: #fcd34d;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 3px;
          text-transform: uppercase;
          padding: 6px 18px;
          border-radius: 100px;
          margin-bottom: 24px;
        }
        .about-hero h1 {
          font-size: clamp(36px, 6vw, 64px);
          font-weight: 900;
          background: linear-gradient(135deg, #fff 0%, #fcd34d 50%, #a78bfa 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1.1;
          margin-bottom: 20px;
        }
        .about-hero p {
          color: rgba(255,255,255,0.45);
          font-size: 17px;
          line-height: 1.7;
          font-weight: 400;
        }

        /* CARDS GRID */
        .about-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 20px;
          max-width: 960px;
          width: 100%;
          margin-bottom: 56px;
        }
        .about-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 20px;
          padding: 28px 24px;
          transition: border-color 0.2s, transform 0.2s;
        }
        .about-card:hover {
          border-color: rgba(255,255,255,0.14);
          transform: translateY(-3px);
        }
        .card-icon {
          font-size: 30px;
          margin-bottom: 14px;
        }
        .card-title {
          font-size: 17px;
          font-weight: 700;
          color: #fff;
          margin-bottom: 8px;
        }
        .card-desc {
          font-size: 14px;
          color: rgba(255,255,255,0.45);
          line-height: 1.65;
        }

        /* RULES SECTION */
        .rules-section {
          max-width: 700px;
          width: 100%;
          margin-bottom: 56px;
        }
        .section-label {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.3);
          margin-bottom: 20px;
          text-align: center;
        }
        .rule-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .rule-item {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 14px;
          padding: 16px 20px;
        }
        .rule-num {
          width: 28px;
          height: 28px;
          border-radius: 8px;
          background: rgba(124,58,237,0.25);
          color: #c4b5fd;
          font-size: 13px;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .rule-text {
          font-size: 14px;
          color: rgba(255,255,255,0.6);
          line-height: 1.6;
        }
        .rule-text strong {
          color: rgba(255,255,255,0.9);
          font-weight: 700;
        }

        /* DATA NUMBERS */
        .data-section {
          max-width: 700px;
          width: 100%;
          background: rgba(255,255,255,0.025);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 20px;
          overflow: hidden;
          margin-bottom: 56px;
        }
        .data-header {
          padding: 18px 24px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          font-size: 14px;
          font-weight: 700;
          color: rgba(255,255,255,0.5);
        }
        .data-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 24px;
          border-bottom: 1px solid rgba(255,255,255,0.04);
        }
        .data-row:last-child { border-bottom: none; }
        .data-label {
          font-size: 14px;
          color: rgba(255,255,255,0.5);
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .data-value {
          font-size: 20px;
          font-weight: 800;
          color: #c4b5fd;
        }

        /* FOOTER */
        .about-footer {
          text-align: center;
          color: rgba(255,255,255,0.2);
          font-size: 13px;
        }
        .about-footer span {
          color: #c4b5fd;
        }

        @media (max-width: 500px) {
          .about-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="about-page">
        {/* HERO */}
        <div className="about-hero">
          <div className="about-badge">🍽️ Momba ny Loka App</div>
          <h1>Inona ity<br />fampiharana ity?</h1>
          <p>
            <strong style={{ color: "rgba(255,255,255,0.75)" }}>Loka App</strong> dia fampiharana malagasy
            natao hampiharana ny fifandimbiasana sakafo isan'andro.
            Manampy anao hisafidy loka maro karazana — amin'ny alàlan'ny{" "}
            <strong style={{ color: "rgba(255,255,255,0.75)" }}>tsikera</strong>{" "}
            na ny{" "}
            <strong style={{ color: "rgba(255,255,255,0.75)" }}>drafitra herinandro</strong>.
          </p>
        </div>

        {/* FEATURE CARDS */}
        <div className="about-grid">
          {[
            {
              icon: "🎲",
              title: "Randomizer",
              desc: "Safidy tsikera — misafidy loka avy hatrany avy amin'ny lisitra loka rehetra. Azonao atao ny mifidy sombina 1 hatramin'ny 7.",
            },
            {
              icon: "📅",
              title: "Drafitra Herinandro",
              desc: "Drafitra loka manontolo 7 andro — Maraina, Atoandro ary Ariva. Loka misy hena i 2 isaky ny herinandro.",
            },
            {
              icon: "🌅",
              title: "Loka Maraina",
              desc: "Sakafo maraina manokana avy amin'ny lokaMaraina.json — vary, atody, trondro, voankazo ary sanda.",
            },
            {
              icon: "🥩",
              title: "Misy & Tsy Misy Hena",
              desc: "Loka roa karazana: misy hena (hen'omby, henakisoa, akoho, trondro…) sy tsy misy hena (atody, tsaramaso, karaoty…).",
            },
            {
              icon: "🔀",
              title: "Averina Indray",
              desc: "Tsindrio ny bokotra dia averina nisafidy ny loka rehetra — tsy miverina ny loka iray ao anatin'ny herinandro iray.",
            },
            {
              icon: "📱",
              title: "Responsive",
              desc: "Aseho tsara na amin'ny finday, tablet, na solosaina. Mazava tsara ny fampiharana.",
            },
          ].map((c) => (
            <div className="about-card" key={c.title}>
              <div className="card-icon">{c.icon}</div>
              <div className="card-title">{c.title}</div>
              <div className="card-desc">{c.desc}</div>
            </div>
          ))}
        </div>

        {/* RULES */}
        <div className="rules-section">
          <div className="section-label">Fitsipika ny Drafitra</div>
          <div className="rule-list">
            {[
              {
                t: "Maraina (7 andro)",
                d: "Loka avy amin'ny <strong>lokaMaraina.json</strong> — maivana sy mety amin'ny maraina.",
              },
              {
                t: "Atoandro + Ariva (14 loka)",
                d: "Avy amin'ny <strong>loka.json</strong> — <strong>2 misy hena</strong> fotsiny isaky ny herinandro manontolo, ny sisa rehetra tsy misy hena.",
              },
              {
                t: "Tsy miverina",
                d: "Ny loka iray dia <strong>tsy aseho indroa</strong> ao anatin'ny herinandro iray — ny fisafidy dia tsy miverina.",
              },
              {
                t: "Safidy tsikera",
                d: "Ny randomizer koa <strong>tsy mamerina loka</strong> ao anatin'ny safidy iray. Safidy madio hatrany.",
              },
            ].map((r, i) => (
              <div className="rule-item" key={i}>
                <div className="rule-num">{i + 1}</div>
                <div
                  className="rule-text"
                  dangerouslySetInnerHTML={{ __html: `<strong>${r.t}</strong> — ${r.d}` }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* DATA */}
        <div className="data-section">
          <div className="data-header">📊 Isa ny loharanom-baovao</div>
          {[
            { label: "🥩 Loka misy hena", value: "65" },
            { label: "🥦 Loka tsy misy hena", value: "32" },
            { label: "🌅 Loka maraina", value: "15" },
            { label: "📋 Loka rehetra", value: "112" },
          ].map((r) => (
            <div className="data-row" key={r.label}>
              <div className="data-label">{r.label}</div>
              <div className="data-value">{r.value}</div>
            </div>
          ))}
        </div>

        {/* FOOTER */}
        <div className="about-footer">
          Natao tamin'ny <span>Next.js</span> · Loka malagasy 🇲🇬
        </div>
      </div>
    </>
  );
}
