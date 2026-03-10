"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "🎲 Randomizer" },
  { href: "/semaine", label: "📅 Herinandro" },
  { href: "/about", label: "ℹ️ About" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@500;700;800&display=swap');

        .navbar {
          position: sticky;
          top: 0;
          z-index: 100;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 28px;
          height: 62px;
          background: rgba(7, 9, 15, 0.75);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255,255,255,0.07);
          font-family: 'Outfit', sans-serif;
        }

        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
        }
        .navbar-logo-icon {
          width: 34px;
          height: 34px;
          background: linear-gradient(135deg, #7c3aed, #a78bfa);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 17px;
          box-shadow: 0 4px 14px rgba(124,58,237,0.4);
        }
        .navbar-logo-text {
          font-size: 18px;
          font-weight: 800;
          background: linear-gradient(135deg, #fff, #c4b5fd);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .navbar-links {
          display: flex;
          align-items: center;
          gap: 4px;
          list-style: none;
        }
        .navbar-links a {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 600;
          color: rgba(255,255,255,0.5);
          text-decoration: none;
          transition: background 0.18s, color 0.18s;
          border: 1px solid transparent;
        }
        .navbar-links a:hover {
          background: rgba(255,255,255,0.07);
          color: rgba(255,255,255,0.85);
        }
        .navbar-links a.active {
          background: rgba(124,58,237,0.2);
          border-color: rgba(124,58,237,0.35);
          color: #c4b5fd;
        }

        @media (max-width: 480px) {
          .navbar { padding: 0 14px; }
          .navbar-logo-text { display: none; }
          .navbar-links a { padding: 8px 11px; font-size: 13px; }
        }
      `}</style>

      <nav className="navbar">
        <Link href="/" className="navbar-logo">
          <div className="navbar-logo-icon">🍽️</div>
          <span className="navbar-logo-text">Loka</span>
        </Link>

        <ul className="navbar-links">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={pathname === link.href ? "active" : ""}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
