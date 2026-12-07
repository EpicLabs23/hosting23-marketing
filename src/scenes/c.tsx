import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Chip, Headline, Mark, Pop, Rise, Shot, Stage, Window, typed, useScene } from "../kit";
import { C, MONO } from "../theme";

export const Terminal: React.FC = () => {
  const { at } = useScene();
  return (
    <Stage>
      <Rise at={0}>
        <Headline size={84}>
          <Mark at={8} color={C.ink}>Web Terminal</Mark>
        </Headline>
      </Rise>
      <Rise at={4}>
        <Shot src="shots/terminal.png" crop={{ x: 282, y: 115, w: 700, h: 330 }} title="ECP · Terminal" width={920} zoom={1.1} />
      </Rise>
      <div style={{ display: "flex", gap: 20 }}>
        <Pop at={at("যা খুশি")}><Chip size={44} dot={C.orange}>যা খুশি তাই</Chip></Pop>
        <Pop at={at("নিরাপত্তা")}><Chip size={44} dot={C.good}>ঝুঁকি নেই</Chip></Pop>
      </div>
    </Stage>
  );
};

const ACTIONS: [string, string][] = [
  ["Upload", "File upload"],
  ["Folder", "Folder upload"],
  ["Download", "download"],
  ["Compress", "compress"],
  ["Extract", "uncompress"],
  ["New", "create"],
  ["Delete", "delete"],
  ["Rename", "rename"],
  ["Copy", "copy"],
  ["Move", "move"],
  ["chmod", "permission"],
];

export const Files: React.FC = () => {
  const { at } = useScene();
  const frame = useCurrentFrame();
  let active = -1;
  ACTIONS.forEach(([, key], i) => {
    if (frame >= at(key)) active = i;
  });
  return (
    <Stage>
      <Rise at={0}>
        <Headline size={84}>
          <Mark at={8} color={C.teal}>File Manager</Mark>
        </Headline>
      </Rise>
      <Rise at={4}>
        <Shot src="shots/files.png" crop={{ x: 285, y: 110, w: 960, h: 500 }} title="ECP · File Manager" width={920} />
      </Rise>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", maxWidth: 920 }}>
        {ACTIONS.map(([label], i) => (
          <span
            key={label}
            style={{
              padding: "10px 22px",
              borderRadius: 14,
              fontSize: 34,
              fontWeight: 700,
              background: i === active ? C.orange : i < active ? C.ink : C.card,
              color: i <= active ? "#fff" : C.muted,
              border: `2px solid ${i <= active ? "transparent" : C.line}`,
              scale: i === active ? "1.1" : "1",
            }}
          >
            {label}
          </span>
        ))}
      </div>
      <Pop at={at("Everything")} rotate={-3}>
        <Headline size={110} color={C.orangeDeep}>Everything.</Headline>
      </Pop>
    </Stage>
  );
};

export const Editor: React.FC = () => {
  const { at } = useScene();
  return (
    <Stage>
      <Rise at={0}>
        <Headline size={84}>
          Code <Mark at={8}>Editor</Mark>
        </Headline>
      </Rise>
      <Rise at={4}>
        <Shot src="shots/editor.png" crop={{ x: 290, y: 150, w: 960, h: 640 }} title="ECP · Code Editor" width={920} zoom={1.12} />
      </Rise>
      <Rise at={at("পরিচিত")}>
        <Chip size={46} dot={C.teal}>পরিচিত, সুন্দর editor, এখানেই</Chip>
      </Rise>
    </Stage>
  );
};

export const Cron: React.FC = () => {
  const { at } = useScene();
  const frame = useCurrentFrame();
  const setAt = at("Cron");
  const runAt = at("সময় হলেই");
  const hand = interpolate(frame, [0, runAt], [250, 360], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Stage>
      <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
        <Rise at={0}>
          <div style={{ position: "relative", width: 230, height: 230, borderRadius: 999, background: C.card, border: `9px solid ${C.ink}`, boxShadow: "0 20px 50px rgba(15,28,27,0.15)" }}>
            <div style={{ position: "absolute", left: 107, top: 40, width: 8, height: 76, background: C.ink, borderRadius: 4, transformOrigin: "4px 76px", rotate: `${hand}deg` }} />
            <div style={{ position: "absolute", left: 106, top: 22, width: 10, height: 94, background: C.orange, borderRadius: 4, transformOrigin: "5px 94px", rotate: `${hand * 12}deg` }} />
          </div>
        </Rise>
        <Rise at={setAt}>
          <div>
            <div style={{ fontFamily: MONO, fontSize: 64, fontWeight: 700, color: C.orangeDeep }}>{typed("0 0 * * *", frame, setAt + 4, 14) || " "}</div>
            <div style={{ fontSize: 40, fontWeight: 700 }}>প্রতিদিন রাত ১২টা</div>
          </div>
        </Rise>
      </div>
      <Rise at={setAt}>
        <Shot src="shots/cron.png" crop={{ x: 275, y: 120, w: 985, h: 330 }} title="ECP · Cron Jobs" width={920} />
      </Rise>
      <Pop at={runAt}>
        <Chip size={44} bg={C.good} color="#fff" style={{ border: "none" }}>
          ✓ 00:00 — Report তৈরি হয়েছে
        </Chip>
      </Pop>
    </Stage>
  );
};

const LOG = [
  ["INFO", "Server listening on :3000", C.good],
  ["INFO", "GET /api/orders 200 12ms", C.good],
  ["WARN", "Slow query (812ms)", C.warn],
  ["ERROR", "Missing env DATABASE_URL", C.bad],
] as const;

export const Logs: React.FC = () => {
  const { at } = useScene();
  const frame = useCurrentFrame();
  const usageAt = at("CPU");
  if (frame < usageAt) {
    return (
      <Stage>
        <Rise at={0}>
          <Headline size={84}>App চালু হচ্ছে না?</Headline>
        </Rise>
        <Rise at={at("App Log")}>
          <Window title="App Log · my-app" dark width={920}>
            {LOG.map(([lvl, msg, color], i) => (
              <Rise key={i} at={at("App Log") + 6 + i * 7} dist={16}>
                <div style={{ fontFamily: MONO, fontSize: 30, padding: "6px 0", display: "flex", gap: 18, background: lvl === "ERROR" ? "rgba(193,67,67,0.18)" : "transparent" }}>
                  <span style={{ color, width: 110, fontWeight: 700 }}>{lvl}</span>
                  <span>{msg}</span>
                </div>
              </Rise>
            ))}
          </Window>
        </Rise>
        <Pop at={at("System Log")} rotate={-2}>
          <Chip size={44} dot={C.teal}>System Log</Chip>
        </Pop>
      </Stage>
    );
  }
  return (
    <Stage>
      <Rise at={usageAt}>
        <Headline size={86}>
          <Mark at={usageAt + 6} color={C.teal}>Resource Usage</Mark>
        </Headline>
      </Rise>
      <Rise at={usageAt + 4}>
        <Shot src="shots/dashboard.png" crop={{ x: 270, y: 110, w: 990, h: 400 }} title="ECP · Dashboard" width={920} />
      </Rise>
      <Pop at={at("Bandwidth")} rotate={2}>
        <Shot src="shots/resource.png" crop={{ x: 275, y: 100, w: 985, h: 300 }} title="ECP · Resource Usage" width={860} />
      </Pop>
    </Stage>
  );
};

