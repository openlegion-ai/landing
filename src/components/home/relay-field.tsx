import { useEffect, useId, useRef } from "react";
import styles from "./team-relay.module.css";

// A twisted wire surface. The latitude rings bulge around the equator while
// the meridians sweep across the front and back of the same solid.
function surface(latitude: number, longitude: number) {
  const belt = Math.sin(latitude);
  const radius = 68 * (1 + 0.10 * Math.cos(3 * latitude));
  const twist = longitude + 1.1 * Math.cos(latitude);
  const x = radius * belt * Math.cos(twist);
  const z = radius * belt * Math.sin(twist);
  const y = 76 * Math.cos(latitude);
  const tiltY = y * 0.95 - z * 0.31;
  return [x * 0.91 - tiltY * 0.42, x * 0.42 + tiltY * 0.91];
}

function curve(count: number, pointAt: (t: number) => number[]) {
  return Array.from({ length: count + 1 }, (_, i) => {
    const [x, y] = pointAt(i / count);
    return `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join("");
}

const longitudeLines = Array.from({ length: 26 }, (_, i) =>
  curve(32, (t) => surface(t * Math.PI, 2 * Math.PI * i / 26)),
);
const meridians = longitudeLines.join("");
// Advancing by one meridian leaves the surface in the same visible pose,
// so the next revolution segment can start without a seam.
const nextMeridians = longitudeLines.slice(1).join("") + longitudeLines[0];
const latitudes = Array.from({ length: 13 }, (_, i) =>
  curve(48, (t) => surface((i + 1) * Math.PI / 14, t * 2 * Math.PI)),
).join("");

// Every fibre shares the same ports. Between them they fan out into a bus.
const fibres = [-2, -1, 0, 1, 2].map((lane) => {
  const bend = lane * 17;
  return `M80,126 C130,126 144,${126 + bend} 180,${126 + bend} S231,126 260,126`;
});

function Bus({ outgoing }: { outgoing?: boolean }) {
  return (
    <g transform={outgoing ? "translate(640 0) scale(-1 1)" : undefined}
      className={outgoing ? styles.outgoing : styles.incoming}>
      {fibres.map((d) => <path key={d} d={d} className={styles.fibre} />)}
      {fibres.map((d, i) => <path key={d} d={d} pathLength="100" className={styles.packet}
        style={{ animationDelay: `${-i * 0.36}s` }} />)}
    </g>
  );
}

function ResearchPage({ second = false }: { second?: boolean }) {
  return (
    <g transform={second ? "translate(198 175) rotate(7)" : "translate(160 75) rotate(-8)"}>
      <g className={styles.sourcePage}>
        <rect x="-15" y="-16" width="30" height="32" rx="4" fill="#1d2a40" stroke="#8aa9cf" />
        <path d="M-9-8h10M-9-2H8M-9 4H5M-9 10h8" stroke="#9eb8d7" strokeWidth="1.5" strokeLinecap="round" />
        <circle className={styles.scanLens} cx="10" cy="7" r="7" fill="#263963" stroke="#cfddff" />
        <path className={styles.scanLens} d="m15 12 5 5" stroke="#cfddff" strokeWidth="2" strokeLinecap="round" />
      </g>
    </g>
  );
}

function DeliveredPage() {
  return (
    <g transform="translate(549 122)">
      <g className={styles.report}>
        <g className={styles.glyph}>
          <path d="M-26-35h33l17 17v49a4 4 0 0 1-4 4h-46a4 4 0 0 1-4-4v-62a4 4 0 0 1 4-4Z"
            fill="#e1eaff" stroke="#f3f6ff" />
          <path d="M7-35v17h17" fill="#afc0ea" />
          <path d="M-20-19h17M-20-12h11" stroke="#3d5279" strokeWidth="2" strokeLinecap="round" />
          <rect x="-20" y="0" width="33" height="22" rx="2" fill="#cfdbf4" stroke="#7d90b6" />
          <path d="M-20 7h33m-33 7h33M-8 0v22" stroke="#8b9cc0" />
          <circle cx="19" cy="27" r="10" fill="#b4fedb" stroke="#263648" />
          <path d="m15 27 3 3 6-7" stroke="#144136" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </g>
  );
}

export function RelayField({ moving }: { moving: boolean }) {
  const id = useId();
  const rotor = useRef<SVGAnimateElement>(null);
  useEffect(() => {
    const animation = rotor.current;
    const scene = animation?.ownerSVGElement;
    if (!animation || !scene || !moving) return;
    if (!animation.hasAttribute("to")) {
      animation.setAttribute("to", nextMeridians);
      animation.beginElement();
    }
    scene.unpauseAnimations();
    return () => scene.pauseAnimations();
  }, [moving]);
  const paint = (name: string) => `url(#${id}-${name})`;
  return (
    <svg viewBox="0 0 640 246" className={styles.field} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${id}-light`}>
          <stop stopColor="#4265ef" stopOpacity=".30" />
          <stop offset=".46" stopColor="#4154d7" stopOpacity=".12" />
          <stop offset="1" stopColor="#17254c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-wire`} x1="0" y1=".06" x2=".94" y2=".9" gradientUnits="objectBoundingBox">
          <stop stopColor="#7edcff" /><stop offset=".28" stopColor="#cfe8ff" />
          <stop offset=".48" stopColor="#7797ff" /><stop offset=".77" stopColor="#8d65ee" />
          <stop offset="1" stopColor="#ebbeff" />
        </linearGradient>
        <radialGradient id={`${id}-core`} cx=".35" cy=".24" r=".85">
          <stop stopColor="#465da4" /><stop offset=".52" stopColor="#1b2857" /><stop offset="1" stopColor="#101328" />
        </radialGradient>
        <pattern id={`${id}-grid`} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".8" fill="#657497" />
        </pattern>
        <radialGradient id={`${id}-fade`} r=".53">
          <stop offset=".42" stopColor="white" /><stop offset="1" stopColor="black" />
        </radialGradient>
        <mask id={`${id}-mask`}><rect width="640" height="246" fill={paint("fade")} /></mask>
      </defs>
      <rect width="640" height="246" fill={paint("grid")} opacity=".47" mask={paint("mask")} />
      <ellipse cx="320" cy="126" rx="188" ry="123" fill={paint("light")} />
      <g fill="none">
        <Bus /><Bus outgoing />
        <g className={styles.sources}>
          <path d="M162 79C207 79 210 111 256 118M198 174C225 174 234 144 259 137"
            stroke="#7f94c3" strokeDasharray="3 5" />
          <ResearchPage /><ResearchPage second />
        </g>
        <g transform="translate(320 126)">
          <g className={styles.orbit}>
            <ellipse rx="105" ry="87" transform="rotate(-24)" stroke="#4b5880" strokeWidth=".8" strokeDasharray="2 8" />
            <ellipse rx="100" ry="82" transform="rotate(-24)" stroke="#565f88" strokeWidth=".7" strokeDasharray="38 18 2 183" />
            <circle cx="96.8" cy="-20.4" r="3" fill="#b2c1ff" />
          </g>
          <g>
            <ellipse rx="70" ry="73" transform="rotate(26)" fill={paint("core")} />
            <path d={latitudes} stroke={paint("wire")} strokeWidth=".62" opacity=".73" />
            <path d={meridians} stroke={paint("wire")} strokeWidth="1.08">
              <animate ref={rotor} attributeName="d" dur="1.35s" begin="indefinite" repeatCount="indefinite" />
            </path>
          </g>
        </g>
        <g transform="translate(64 126)">
          <circle r="27" className={styles.beaconRing} />
          <rect x="-18" y="-18" width="36" height="36" rx="11" className={styles.inputPort} />
          <path className={styles.glyph} d="m-6 -5 6 5-6 5m8 0h5" stroke="#e4f4ff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g transform="translate(576 126)" className={styles.outputDock}>
          <circle r="27" className={styles.outputRing} />
          <rect x="-18" y="-18" width="36" height="36" rx="11" className={styles.outputPort} />
          <g className={styles.glyph}>
            <path d="M-6-8h7l5 5v11H-6zM1-8v5h5M-3 1h6M-3 4h4" className={styles.fileGlyph} />
          </g>
        </g>
        <DeliveredPage />
      </g>
    </svg>
  );
}
