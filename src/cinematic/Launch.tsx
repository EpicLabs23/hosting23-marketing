import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill, Easing, Img, Series, interpolate, staticFile, useCurrentFrame,
} from "remotion";

export const FILM_FPS = 30;
export const FILM_WIDTH = 1080;
export const FILM_HEIGHT = 1350;
export const FILM_BEATS = [180, 180, 180, 270, 225, 225] as const;
export const FILM_DURATION = FILM_BEATS.reduce((sum, frames) => sum + frames, 0);

const INK = "#111110";
const PAPER = "#F4F0E9";
const AMBER = "#FF9862";
const SERIF = "Film Bengali Serif, Georgia, serif";
const SANS = "Film Inter, Film Bengali Sans, sans-serif";
const BN = "Film Bengali Sans, Film Inter, sans-serif";

const Fonts = () => (
  <style>{`
    @font-face {font-family: 'Film Bengali Serif';src:url('${staticFile("cinematic/fonts/NotoSerifBengali-Regular.ttf")}') format('truetype');font-weight:400;font-display:block}
    @font-face {font-family: 'Film Bengali Sans';src:url('${staticFile("cinematic/fonts/NotoSansBengali-Regular.ttf")}') format('truetype');font-weight:400;font-display:block}
    @font-face {font-family: 'Film Inter';src:url('${staticFile("cinematic/fonts/Inter_400Regular.ttf")}') format('truetype');font-weight:400;font-display:block}
    @font-face {font-family: 'Film Inter';src:url('${staticFile("cinematic/fonts/Inter_700Bold.ttf")}') format('truetype');font-weight:700;font-display:block}
  `}</style>
);

const ease = Easing.bezier(0.22, 1, 0.36, 1);
const rise = (frame: number, delay = 0, length = 34) =>
  interpolate(frame, [delay, delay + length], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease,
  });

const Reveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  distance?: number;
  style?: React.CSSProperties;
}> = ({ children, delay = 0, distance = 28, style }) => {
  const f = useCurrentFrame();
  const t = rise(f, delay);
  return <div style={{ opacity: t, transform: `translateY(${(1 - t) * distance}px)`, ...style }}>{children}</div>;
};

const eyebrow: React.CSSProperties = {
  fontFamily: SANS, fontSize: 22, fontWeight: 700, letterSpacing: 5,
  textTransform: "uppercase",
};
const bnTitle: React.CSSProperties = {
  fontFamily: SERIF, fontWeight: 400, fontSize: 76, lineHeight: 1.25,
  letterSpacing: -1.5,
};
const body: React.CSSProperties = {
  fontFamily: SANS, fontWeight: 400, fontSize: 30, lineHeight: 1.5,
};

const Rule: React.FC<{light?: boolean}> = ({ light }) => {
  const f = useCurrentFrame();
  return <div style={{ width: 78 * rise(f, 9, 40), height: 3, background: light ? "#B6522A" : AMBER, marginBottom: 24 }} />;
};

type PhotoProps = {
  asset: string;
  title: string[];
  subtitle: string;
  label?: string;
  duration: number;
  zoomEnd?: number;
  position?: string;
  fadeIn?: boolean;
};

const PhotoBeat: React.FC<PhotoProps> = ({
  asset, title, subtitle, label, duration, zoomEnd = 1.08, position = "50% 50%", fadeIn,
}) => {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [0, duration], [1.025, zoomEnd], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const imageIn = fadeIn ? rise(f, 0, 42) : 1;
  return (
    <AbsoluteFill style={{ background: INK, color: PAPER, overflow: "hidden" }}>
      <Img src={staticFile(`cinematic/${asset}`)} style={{
        width: "100%", height: "100%", objectFit: "cover", objectPosition: position,
        transform: `scale(${zoom})`, opacity: imageIn,
      }}/>
      <AbsoluteFill style={{
        background: "radial-gradient(ellipse at 72% 8%,rgba(255,160,92,.17),transparent 56%)",
        opacity: interpolate(f, [0, duration], [0.12, 0.62]), mixBlendMode: "screen",
      }}/>
      <AbsoluteFill style={{
        background: "linear-gradient(180deg, rgba(10,10,10,.16) 0%, transparent 28%, rgba(9,9,9,.03) 42%, rgba(9,9,9,.76) 70%, #0b0b0a 100%)",
      }}/>
      <div style={{ position: "absolute", left: 76, right: 76, bottom: 96 }}>
        <Rule />
        {label ? <Reveal delay={12} style={{ ...eyebrow, color: AMBER, marginBottom: 25 }}>{label}</Reveal> : null}
        {title.map((line, index) => (
          <Reveal key={line} delay={20 + index * 10} style={bnTitle}>{line}</Reveal>
        ))}
        <Reveal delay={48} style={{ ...body, color: "#D6CBC0", marginTop: 22, maxWidth: 940 }}>{subtitle}</Reveal>
      </div>
    </AbsoluteFill>
  );
};

const ProductFrame: React.FC<{file: string; width: number; style?: React.CSSProperties}> = ({ file, width, style }) => (
  <div style={{
    width, borderRadius: 26, padding: 10, background: "linear-gradient(150deg,#42413e,#232221)",
    boxShadow: "0 44px 100px rgba(32,24,18,.24), 0 4px 10px rgba(0,0,0,.16)",
    border: "1px solid #65615b", ...style,
  }}>
    <Img src={staticFile(`shots/${file}`)} style={{ width: "100%", display: "block", borderRadius: 17 }}/>
  </div>
);

const Product: React.FC = () => {
  const f = useCurrentFrame();
  const t = rise(f, 7, 55);
  return (
    <AbsoluteFill style={{ background: PAPER, color: INK, overflow: "hidden" }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 64%,#d4c4b4 0%,#eee5d9 38%,transparent 70%)" }}/>
      <div style={{ position: "absolute", left: 76, right: 76, top: 83 }}>
        <Rule light/>
        <Reveal delay={9} style={{ ...eyebrow, color: "#A44923" }}>Introducing</Reveal>
        <Reveal delay={16} style={{ fontFamily: SANS, fontSize: 115, fontWeight: 700, letterSpacing: -7, lineHeight: 1.02, marginTop: 16 }}>ECP.</Reveal>
        <Reveal delay={29} style={{ fontFamily: BN, fontSize: 44, lineHeight: 1.6, marginTop: 12 }}>আমাদের নিজস্ব কন্ট্রোল প্যানেল</Reveal>
      </div>
      <div style={{
        position: "absolute", left: 65, top: 443, opacity: t,
        transform: `translateY(${(1-t)*98}px) scale(${0.95+0.05*t})`,
        transformOrigin: "50% 50%",
      }}>
        <ProductFrame file="dashboard.png" width={950}/>
      </div>
      <Reveal delay={64} style={{
        position: "absolute", left: 76, right: 76, bottom: 108, borderTop: "1px solid #BCAF9F",
        paddingTop: 26, ...body, color: "#4A433C", fontSize: 28,
      }}>Apps &nbsp;·&nbsp; Databases &nbsp;·&nbsp; Domains</Reveal>
    </AbsoluteFill>
  );
};

const deployModes = [
  { file: "app-webhook.png", name: "Git + Webhooks", description: "Push your code. Deploy with webhooks." },
  { file: "stack-detect.png", name: "Control panel", description: "Detect the stack and configure the app." },
  { file: "ai-chat.png", name: "AI + MCP", description: "Deploy directly from your AI chat." },
] as const;

const Deploy: React.FC = () => {
  const f = useCurrentFrame();
  const active = Math.min(Math.floor(f / 90), 2);
  const within = f - active * 90;
  return (
    <AbsoluteFill style={{ background: "#121211", color: PAPER, overflow: "hidden" }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 52%,rgba(133,77,49,.22),transparent 62%)" }}/>
      <div style={{ position: "absolute", left: 76, right: 76, top: 80 }}>
        <Rule />
        <Reveal delay={9} style={{ ...eyebrow, color: AMBER }}>Your workflow</Reveal>
        <Reveal delay={16} style={{ ...bnTitle, marginTop: 21, fontSize: 70 }}>যেভাবে চান,</Reveal>
        <Reveal delay={23} style={{ ...bnTitle, fontSize: 70 }}>সেভাবেই ডিপ্লয়।</Reveal>
      </div>
      {deployModes.map((mode, i) => {
        // The incoming screenshot dissolves above the previous one. The base
        // screen remains visible through the transition rather than flashing black.
        const local = f - i * 90;
        if (local < 0 || i < active - 1) return null;
        const enter = rise(local, i === 0 ? 12 : 0, 28);
        return (
          <div key={mode.file} style={{ position: "absolute", left: 73, top: 426,
            opacity: enter, transform: `translateY(${(1-enter)*24}px)` }}>
            <ProductFrame file={mode.file} width={934} style={{ boxShadow: "0 24px 100px rgba(0,0,0,.6)" }}/>
          </div>
        );
      })}
      <div style={{ position: "absolute", bottom: 98, left: 76, right: 76 }}>
        <div style={{ display: "flex", gap: 12, marginBottom: 28 }}>
          {deployModes.map((m, i) => (
            <div key={m.file} style={{ height: 3, flex: 1, background: i === active ? AMBER : "#4b413a" }}/>
          ))}
        </div>
        <div style={{ opacity: rise(within, 5, 22), transform: `translateY(${(1-rise(within, 5, 22))*16}px)` }}>
          <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 44, letterSpacing: -1.4 }}>{deployModes[active].name}</div>
          <div style={{ ...body, color: "#D6CBC0", marginTop: 12, fontSize: 27 }}>{deployModes[active].description}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  const t = rise(f, 0, 40);
  const ruleT = rise(f, 44, 45);
  return (
    <AbsoluteFill style={{ background: PAPER, color: INK, alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      <AbsoluteFill style={{
        background: "radial-gradient(ellipse at 50% 15%,#fffaf2 0%,transparent 80%)",
        opacity: t,
      }}/>
      <div style={{ position: "absolute", width: "100%", top: 295, textAlign: "center" }}>
        <Reveal delay={9}>
          <Img src={staticFile("brand/hosting23.svg")} style={{ width: 670, height: 180, objectFit: "contain" }}/>
        </Reveal>
        <div style={{ margin: "48px auto 45px", width: 100 * ruleT, height: 3, background: "#C65A2F" }} />
        <Reveal delay={34} style={{ ...bnTitle, fontSize: 80, color: INK }}>ভাবনা থেকে লাইভ।</Reveal>
        <Reveal delay={48} style={{ ...body, marginTop: 24, color: "#655B52" }}>Web hosting, powered by ECP.</Reveal>
      </div>
      <Reveal delay={69} style={{ position: "absolute", bottom: 138, textAlign: "center" }}>
        <div style={{ ...eyebrow, fontSize: 19, letterSpacing: 4, color: "#8D4328", marginBottom: 16 }}>Start something</div>
        <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 48, letterSpacing: -1.5 }}>hosting23.com</div>
      </Reveal>
    </AbsoluteFill>
  );
};

export const CinematicLaunch: React.FC = () => (
  <AbsoluteFill style={{ background: INK }}>
    <Fonts />
    <Series>
      <Series.Sequence name="01 · The spark" durationInFrames={FILM_BEATS[0]}>
        <PhotoBeat asset="spark.jpg" title={["একটা ভাবনা।", "অসীম সম্ভাবনা।"]} subtitle="Every idea needs a place to live." duration={FILM_BEATS[0]} fadeIn zoomEnd={1.09}/>
      </Series.Sequence>
      <Series.Sequence name="02 · The creator" durationInFrames={FILM_BEATS[1]}>
        <PhotoBeat asset="creator.jpg" title={["আপনি তৈরি করুন।", "বাকিটা সহজ হোক।"]} subtitle="Build what matters. Make going live simpler." duration={FILM_BEATS[1]} zoomEnd={1.07}/>
      </Series.Sequence>
      <Series.Sequence name="03 · Meet ECP" durationInFrames={FILM_BEATS[2]}>
        <Product />
      </Series.Sequence>
      <Series.Sequence name="04 · Deploy your way" durationInFrames={FILM_BEATS[3]}>
        <Deploy />
      </Series.Sequence>
      <Series.Sequence name="05 · Confidence" durationInFrames={FILM_BEATS[4]}>
        <PhotoBeat asset="infrastructure.jpg" title={["নির্ভার থাকুন।", "এগিয়ে যান।"]} label="Built for what’s next" subtitle="Free SSL  ·  Backups  ·  Engineer support" duration={FILM_BEATS[4]} zoomEnd={1.10}/>
      </Series.Sequence>
      <Series.Sequence name="06 · Launch" durationInFrames={FILM_BEATS[5]}>
        <End />
      </Series.Sequence>
    </Series>
    <Audio src={staticFile("cinematic/score.mp3")} />
  </AbsoluteFill>
);
