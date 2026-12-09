/**
 * Original full-colour icons for the "system" apps (Resume, Projects, Browser,
 * Settings, Design) and the Start button. Drawn from scratch; no vendor artwork.
 */
import { useId } from "react";

type P = { size?: number | string };

/** Start button: a four-pane window. */
export function StartMark({ size = 22 }: P) {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4cc2ff" />
          <stop offset="1" stopColor="#0067c0" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="9.4" height="9.4" rx="1.6" fill={`url(#${id})`} />
      <rect x="12.6" y="2" width="9.4" height="9.4" rx="1.6" fill={`url(#${id})`} />
      <rect x="2" y="12.6" width="9.4" height="9.4" rx="1.6" fill={`url(#${id})`} />
      <rect x="12.6" y="12.6" width="9.4" height="9.4" rx="1.6" fill={`url(#${id})`} />
    </svg>
  );
}

export function FolderIcon({ size = 48, muted = false }: P & { muted?: boolean }) {
  const id = useId();
  const [a, b, back] = muted ? ["#c7d2fe", "#a5b4fc", "#818cf8"] : ["#ffd75e", "#f6b600", "#e09a00"];
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <path d="M4 11.5A3.5 3.5 0 0 1 7.5 8h10.3a3 3 0 0 1 2.1.9L23 12h17.5a3.5 3.5 0 0 1 3.5 3.5V20H4z" fill={back} />
      <rect x="4" y="15" width="40" height="26" rx="3.5" fill={`url(#${id})`} />
      <rect x="4" y="15" width="40" height="2" rx="1" fill="#fff" opacity=".35" />
    </svg>
  );
}

export function ResumeIcon({ size = 48 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <path d="M11 3.5h18.5L39 13v29a2.5 2.5 0 0 1-2.5 2.5h-25A2.5 2.5 0 0 1 9 42V6a2.5 2.5 0 0 1 2-2.5z" fill="#fff" />
      <path d="M11 3.5h18.5L39 13v29a2.5 2.5 0 0 1-2.5 2.5h-25A2.5 2.5 0 0 1 9 42V6a2.5 2.5 0 0 1 2-2.5z" fill="none" stroke="#b9c6e4" />
      <path d="M29.5 3.5V11a2 2 0 0 0 2 2H39z" fill="#d6e2fb" />
      <circle cx="18" cy="19" r="4.2" fill="#2f6fde" />
      <path d="M11.5 30c.8-4.2 3.4-6.3 6.5-6.3s5.7 2.1 6.5 6.3z" fill="#2f6fde" />
      <rect x="27" y="17" width="8" height="2.2" rx="1.1" fill="#9fb3d9" />
      <rect x="27" y="22" width="6" height="2.2" rx="1.1" fill="#c3d0ea" />
      <rect x="12" y="34" width="23" height="2.2" rx="1.1" fill="#c3d0ea" />
      <rect x="12" y="38.5" width="17" height="2.2" rx="1.1" fill="#c3d0ea" />
    </svg>
  );
}

export function GlobeIcon({ size = 48 }: P) {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#36d1f5" />
          <stop offset="1" stopColor="#1e5bd8" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="19" fill={`url(#${id})`} />
      <g fill="none" stroke="#fff" strokeWidth="1.8" opacity=".9">
        <ellipse cx="24" cy="24" rx="8" ry="19" />
        <path d="M5 24h38M8 14.5h32M8 33.5h32" />
      </g>
    </svg>
  );
}

export function GearIcon({ size = 48 }: P) {
  const id = useId();
  const teeth = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a8b3c4" />
          <stop offset="1" stopColor="#5b6577" />
        </linearGradient>
      </defs>
      <g fill={`url(#${id})`}>
        {teeth.map((r) => (
          <rect key={r} x="20.5" y="3.5" width="7" height="10" rx="2" transform={`rotate(${r} 24 24)`} />
        ))}
        <circle cx="24" cy="24" r="15" />
      </g>
      <circle cx="24" cy="24" r="6.5" fill="#e8ecf2" />
    </svg>
  );
}

export function PaletteIcon({ size = 48 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <path d="M24 5C13 5 4.5 13 4.5 23.2c0 9.6 7.8 17.8 17.6 19.3 3 .5 4.6-1.2 4.6-3.2 0-2.6-2.3-3.4-2.3-5.6 0-2 1.6-3.4 3.7-3.4h5.7c6.6 0 9.7-4.4 9.7-9.2C43.5 12.2 34.6 5 24 5z" fill="#f2d3ae" />
      <path d="M24 5C13 5 4.5 13 4.5 23.2c0 9.6 7.8 17.8 17.6 19.3" fill="none" stroke="#d9a66b" strokeWidth="1.2" />
      <circle cx="14" cy="22" r="3.6" fill="#ef4444" />
      <circle cx="18.5" cy="13.5" r="3.6" fill="#f59e0b" />
      <circle cx="28" cy="11.5" r="3.6" fill="#22c55e" />
      <circle cx="35.5" cy="18" r="3.6" fill="#3b82f6" />
      <circle cx="13.5" cy="31.5" r="3.6" fill="#a855f7" />
    </svg>
  );
}

/** Original Neon-style "N" mark (react-icons has no Neon logo). */
export function NeonGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="62%" height="62%" aria-hidden>
      <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9.2c0 1.8-2.2 2.6-3.4 1.3L10 9.2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="#34d59a" />
    </svg>
  );
}

export function AhrefsGlyph() {
  return (
    <span style={{ fontWeight: 800, fontSize: "0.95em", letterSpacing: "-0.04em", fontFamily: "Inter, system-ui" }}>
      <span style={{ color: "#ff8800" }}>a</span>h
    </span>
  );
}
