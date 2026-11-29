import type { CSSProperties } from "react";
import { heroStats } from "../data/stats";

export function HeroStats() {
  return (
    <ul className="hero-stats">
      {heroStats.map(({ prefix = "", value, suffix = "", label }, i) => (
        <li key={label} className="stat-card spotlight" style={{ "--delay": `${i * 120}ms` } as CSSProperties}>
          <p className="stat-value">
            <span aria-hidden="true">
              {prefix}
              <span className="stat-num" style={{ "--target": value } as CSSProperties} />
              {suffix}
            </span>
            <span className="visually-hidden">
              {prefix}
              {value}
              {suffix}
            </span>
          </p>
          <p className="stat-label">{label}</p>
        </li>
      ))}
    </ul>
  );
}
