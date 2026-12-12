import { HtmlInCanvasMotionBlur } from "@remotion/motion-blur";
import React, { createContext, useContext } from "react";
import {
  AbsoluteFill,
  Easing,
  getInputProps,
  Img,
  staticFile,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { makeClock } from "./align";
import { C, DISPLAY, MONO } from "./theme";

// ---------------------------------------------------------------------------
// Scene context: lets a scene place a visual beat where a word is spoken.
// ---------------------------------------------------------------------------

type SceneInfo = { id: string; text: string; voiceFrames: number; frames: number };
const SceneCtx = createContext<SceneInfo>({ id: "", text: "", voiceFrames: 90, frames: 90 });
export const SceneProvider = SceneCtx.Provider;

export const useScene = () => {
  const s = useContext(SceneCtx);
  const { fps } = useVideoConfig();
  const clock = makeClock(s.id, s.text, s.voiceFrames, fps);
  // Frame at which `keyword` is spoken (aligned to the clip's pauses when
  // src/voiceover-align.json is current, else assuming even pacing).
  const at = (keyword: string, offset = 0) => {
    const i = s.text.indexOf(keyword);
    if (i < 0) return offset;
    return clock(i) + offset;
  };
  const frac = (f: number) => Math.round(f * s.frames);
  return { ...s, at, frac };
};

// ---------------------------------------------------------------------------
// Motion helpers
// ---------------------------------------------------------------------------

export const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const prog = (frame: number, start: number, len = 14) =>
  interpolate(frame, [start, start + len], [0, 1], { ...clamp, easing: EASE });

export const usePop = (start: number, damping = 13) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - start, fps, config: { damping, stiffness: 170 } });
};

// Fade + slide up from below.
export const Rise: React.FC<{
  at: number;
  dist?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ at, dist = 70, style, children }) => {
  const frame = useCurrentFrame();
  const p = prog(frame, at, 16);
  return (
    <div style={{ opacity: p, translate: `0px ${(1 - p) * dist}px`, ...style }}>
      {children}
    </div>
  );
};

// Springy scale-in.
export const Pop: React.FC<{
  at: number;
  rotate?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ at, rotate = 0, style, children }) => {
  const s = usePop(at);
  return (
    <div
      style={{
        opacity: Math.min(1, s * 1.6),
        scale: String(0.4 + 0.6 * s),
        rotate: `${rotate * s}deg`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const typed = (text: string, frame: number, start: number, cps = 28, fps = 30) => {
  const n = Math.max(0, Math.floor(((frame - start) / fps) * cps));
  return text.slice(0, n);
};

// ---------------------------------------------------------------------------
// Layout and type
// ---------------------------------------------------------------------------

// Motion blur on the visual area. It draws through a WebGL canvas, which is
// very slow without a working GPU in Chrome (software SwiftShader). Turn it
// off for quick review renders with `npm run render:draft`
// (--props=draft-props.json); keep it on for final renders.
const NO_BLUR = Boolean((getInputProps() as { noBlur?: boolean }).noBlur);
// The blur canvas clips at its own edges, so it covers the whole area above
// the caption band. Content keeps its own box inside it (920x960 at x=113,
// y=0: the old 80/90 margins plus the 33px right, 90px up offset).
const BLUR_W = 1080;
const BLUR_H = 1060; // caption band starts at y=1070
const CONTENT_BOX: React.CSSProperties = { position: "absolute", left: 113, top: 0, width: 920, height: 960 };

const StageBlur: React.FC<{ children: React.ReactNode }> = ({ children }) =>
  NO_BLUR ? (
    <>{children}</>
  ) : (
    <HtmlInCanvasMotionBlur
      durationInFrames={980}
      width={BLUR_W}
      height={BLUR_H}
      style={{ position: "absolute", left: 0, top: 0 }}
    >
      {children}
    </HtmlInCanvasMotionBlur>
  );

export const Stage: React.FC<{
  bg?: string;
  children: React.ReactNode;
  dots?: boolean;
}> = ({ bg = C.paper, children, dots = true }) => (
  <AbsoluteFill
    style={{
      backgroundColor: bg,
      backgroundImage: dots
        ? "radial-gradient(rgba(15,28,27,0.09) 2px, transparent 2px)"
        : undefined,
      backgroundSize: "36px 36px",
      fontFamily: DISPLAY,
      color: C.ink,
    }}
  >
    {/* visual area: everything above the caption band */}
    <StageBlur>
      <div
        style={{
          ...CONTENT_BOX,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 36,
        }}
      >
        {children}
      </div>
    </StageBlur>
  </AbsoluteFill>
);

export const Headline: React.FC<{
  children: React.ReactNode;
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({ children, size = 104, color = C.ink, style }) => (
  <div
    style={{
      fontFamily: DISPLAY,
      fontWeight: 800,
      fontSize: size,
      lineHeight: 1.08,
      letterSpacing: -1,
      textAlign: "center",
      color,
      ...style,
    }}
  >
    {children}
  </div>
);

// Marker-style highlight behind a word, wipes in from the left.
export const Mark: React.FC<{
  at: number;
  color?: string;
  text?: string;
  children: React.ReactNode;
}> = ({ at, color = C.orange, text = "#fff", children }) => {
  const frame = useCurrentFrame();
  const p = prog(frame, at, 12);
  return (
    <span style={{ position: "relative", display: "inline-block", padding: "0 14px" }}>
      <span
        style={{
          position: "absolute",
          inset: "6% 0 2% 0",
          background: color,
          borderRadius: 14,
          transformOrigin: "left center",
          scale: `${p} 1`,
          rotate: "-1.5deg",
        }}
      />
      <span
        style={{
          position: "relative",
          color: interpolateColor(p, text),
        }}
      >
        {children}
      </span>
    </span>
  );
};
const interpolateColor = (p: number, to: string) => (p > 0.5 ? to : "inherit");

export const Chip: React.FC<{
  children: React.ReactNode;
  dot?: string;
  size?: number;
  bg?: string;
  color?: string;
  style?: React.CSSProperties;
}> = ({ children, dot, size = 40, bg = C.card, color = C.ink, style }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: size * 0.35,
      padding: `${size * 0.32}px ${size * 0.6}px`,
      borderRadius: 999,
      background: bg,
      color,
      fontSize: size,
      fontWeight: 700,
      border: `2px solid ${C.line}`,
      boxShadow: "0 10px 30px rgba(15,28,27,0.08)",
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    {dot ? (
      <span style={{ width: size * 0.42, height: size * 0.42, borderRadius: 99, background: dot }} />
    ) : null}
    {children}
  </div>
);

// Tilted white card, like a sticker.
export const Card: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <div
    style={{
      background: C.card,
      borderRadius: 28,
      padding: "26px 44px",
      boxShadow: "0 24px 60px rgba(15,28,27,0.14)",
      fontWeight: 800,
      fontSize: 72,
      ...style,
    }}
  >
    {children}
  </div>
);

// App window frame.
export const Window: React.FC<{
  title: string;
  dark?: boolean;
  width?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ title, dark, width = 900, children, style }) => (
  <div
    style={{
      width,
      borderRadius: 26,
      overflow: "hidden",
      background: dark ? C.night : C.card,
      color: dark ? "#E7EFEC" : C.ink,
      boxShadow: "0 30px 80px rgba(15,28,27,0.22)",
      border: `2px solid ${dark ? C.nightLine : C.line}`,
      ...style,
    }}
  >
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "18px 24px",
        borderBottom: `2px solid ${dark ? C.nightLine : C.line}`,
        background: dark ? "#141D1B" : "#FAFBFA",
      }}
    >
      {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
        <span key={c} style={{ width: 18, height: 18, borderRadius: 99, background: c }} />
      ))}
      <span
        style={{
          marginLeft: 14,
          fontFamily: MONO,
          fontSize: 26,
          fontWeight: 500,
          opacity: 0.7,
        }}
      >
        {title}
      </span>
    </div>
    <div style={{ padding: 30 }}>{children}</div>
  </div>
);

export const Check: React.FC<{ size?: number; color?: string }> = ({
  size = 40,
  color = C.good,
}) => (
  <span
    style={{
      display: "inline-flex",
      width: size,
      height: size,
      borderRadius: 99,
      background: color,
      color: "#fff",
      alignItems: "center",
      justifyContent: "center",
      fontSize: size * 0.62,
      fontWeight: 800,
      flexShrink: 0,
    }}
  >
    ✓
  </span>
);

// ---------------------------------------------------------------------------
// Real ECP screenshots (captured at 1280x820 CSS px, 2x) and brand logos
// ---------------------------------------------------------------------------

export type Box = { x: number; y: number; w: number; h: number };

// A cropped region of a screenshot in a browser frame, with a slow push-in
// and optional highlight boxes that pop in at given frames.
export const Shot: React.FC<{
  src: string;
  crop: Box;
  width?: number;
  title?: string;
  zoom?: number;
  highlights?: (Box & { at: number })[];
  style?: React.CSSProperties;
}> = ({ src, crop, width = 920, title, zoom = 1.06, highlights = [], style }) => {
  const frame = useCurrentFrame();
  const s = width / crop.w;
  const z = interpolate(frame, [0, 240], [1, zoom], { extrapolateRight: "clamp" });
  return (
    <div
      style={{
        width,
        borderRadius: 24,
        overflow: "hidden",
        background: C.card,
        boxShadow: "0 30px 80px rgba(15,28,27,0.22)",
        border: `2px solid ${C.line}`,
        ...style,
      }}
    >
      {title ? (
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 20px", background: "#FAFBFA", borderBottom: `2px solid ${C.line}` }}>
          {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
            <span key={c} style={{ width: 16, height: 16, borderRadius: 99, background: c }} />
          ))}
          <span style={{ marginLeft: 12, fontFamily: MONO, fontSize: 24, opacity: 0.65 }}>{title}</span>
        </div>
      ) : null}
      <div style={{ position: "relative", width, height: crop.h * s, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, scale: String(z), transformOrigin: "50% 40%" }}>
          <Img
            src={staticFile(src)}
            style={{
              position: "absolute",
              width: 1280 * s,
              left: -crop.x * s,
              top: -crop.y * s,
            }}
          />
          {highlights.map((h, i) => (
            <Highlight key={i} at={h.at} style={{ left: (h.x - crop.x) * s, top: (h.y - crop.y) * s, width: h.w * s, height: h.h * s }} />
          ))}
        </div>
      </div>
    </div>
  );
};

const Highlight: React.FC<{ at: number; style: React.CSSProperties }> = ({ at, style }) => {
  const p = usePop(at, 12);
  return (
    <div
      style={{
        position: "absolute",
        borderRadius: 14,
        border: `5px solid ${C.orange}`,
        boxShadow: "0 0 0 9999px rgba(15,28,27,0.18), 0 0 30px rgba(255,111,60,0.6)",
        opacity: Math.min(1, p * 1.4),
        scale: String(1.25 - 0.25 * p),
        ...style,
      }}
    />
  );
};

export const Logo: React.FC<{ name: string; size?: number; style?: React.CSSProperties }> = ({ name, size = 90, style }) => (
  <Img src={staticFile(`logos/${name}.svg`)} style={{ width: size, height: size, objectFit: "contain", ...style }} />
);

// Logo in a white rounded tile, optional label underneath.
export const LogoTile: React.FC<{ name: string; label?: string; size?: number; tile?: number }> = ({
  name,
  label,
  size = 96,
  tile = 170,
}) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
    <div
      style={{
        width: tile,
        height: tile,
        borderRadius: tile * 0.24,
        background: C.card,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 16px 40px rgba(15,28,27,0.12)",
        border: `2px solid ${C.line}`,
      }}
    >
      <Logo name={name} size={size} />
    </div>
    {label ? <div style={{ fontSize: 34, fontWeight: 700 }}>{label}</div> : null}
  </div>
);
