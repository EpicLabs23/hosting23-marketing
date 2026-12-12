import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { Card, Check, Chip, Headline, Logo, LogoTile, Mark, Pop, Rise, Shot, Stage, prog, useScene } from "../kit";
import { C, MONO } from "../theme";

export const Git: React.FC = () => {
  const { at } = useScene();
  const frame = useCurrentFrame();
  const repoAt = at("Repo");
  const hookAt = at("Webhook");
  const pushAt = at("Push");
  const steps = ["git push origin main", "Webhook received", "Deploy command চলছে", "Live ✓"];
  if (frame < repoAt) {
    return (
      <Stage>
        <Headline size={84}>কোড কোথায়?</Headline>
        <div style={{ display: "flex", gap: 34 }}>
          {[
            ["github", "GitHub"],
            ["gitlab", "GitLab"],
            ["bitbucket", "Bitbucket"],
          ].map(([n, l], i) => (
            <Pop key={n} at={at(l)} rotate={i % 2 ? 3 : -3}>
              <LogoTile name={n} label={l} tile={250} size={160} />
            </Pop>
          ))}
        </div>
      </Stage>
    );
  }
  return (
    <Stage>
      <div style={{ position: "relative", width: 920, height: 780 }}>
        <Rise at={repoAt} style={{ position: "absolute", left: 0, top: 0 }}>
          <Shot src="shots/git.png" crop={{ x: 285, y: 115, w: 975, h: 560 }} title="ECP · Clone From Git" width={860} />
        </Rise>
        <Pop at={hookAt} rotate={2} style={{ position: "absolute", right: 0, top: 260 }}>
          <Shot
            src="shots/app-webhook.png"
            crop={{ x: 285, y: 120, w: 975, h: 560 }}
            title="ECP · App · Webhook"
            width={860}
            highlights={[{ x: 300, y: 305, w: 945, h: 75, at: hookAt + 12 }]}
          />
        </Pop>
        <Pop at={pushAt} rotate={-2} style={{ position: "absolute", left: 60, top: 470 }}>
          <Card style={{ fontSize: 40, padding: "24px 34px", minWidth: 640 }}>
            {steps.map((label, i) => {
              const t = pushAt + 6 + i * 14;
              return (
                <Rise key={label} at={t} dist={14}>
                  <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "6px 0", fontFamily: i === 0 ? MONO : undefined, fontSize: 36, color: i === 3 ? C.good : C.ink }}>
                    {frame > t + 10 ? <Check size={38} /> : <span style={{ width: 38, height: 38, borderRadius: 99, border: `4px solid ${C.line}` }} />}
                    {label}
                  </div>
                </Rise>
              );
            })}
          </Card>
        </Pop>
      </div>
    </Stage>
  );
};

export const Backup: React.FC = () => {
  const { at } = useScene();
  const frame = useCurrentFrame();
  const dcAt = at("তিনটা");
  const restoreAt = at("Restore");
  const pulse = (frame % 30) / 30;
  if (frame < dcAt) {
    return (
      <Stage>
        <Rise at={0}>
          <Headline size={84}>
            <Mark at={8} color={C.teal}>Remote Backup</Mark>
          </Headline>
        </Rise>
        <div style={{ display: "flex", gap: 18 }}>
          {[
            ["Database", "Database"],
            ["uploads/", "upload"],
          ].map(([n, k]) => (
            <Pop key={n} at={at(k)}>
              <Chip size={46} dot={C.orange}>{n}</Chip>
            </Pop>
          ))}
        </div>
        <Rise at={restoreAt}>
          <Shot
            src="shots/backups.png"
            crop={{ x: 258, y: 105, w: 1010, h: 220 }}
            title="ECP · Backups"
            width={920}
            highlights={[{ x: 1105, y: 194, w: 92, h: 44, at: at("যেকোনো") }]}
          />
        </Rise>
      </Stage>
    );
  }
  return (
    <Stage>
      <Rise at={dcAt}>
        <Headline size={86}>
          <Mark at={dcAt + 6}>৩টি</Mark> আলাদা ডেটা সেন্টার
        </Headline>
      </Rise>
      <div style={{ position: "relative", width: 900, height: 520 }}>
        {[
          [330, 0],
          [40, 330],
          [620, 330],
        ].map(([x, y], i) => (
          <Pop key={i} at={dcAt + 8 + i * 8} style={{ position: "absolute", left: x, top: y }}>
            <div style={{ width: 240, padding: "26px 0", borderRadius: 24, background: C.card, boxShadow: "0 20px 50px rgba(15,28,27,0.15)", textAlign: "center", border: `4px solid ${C.teal}` }}>
              <div style={{ fontSize: 70 }}>🗄️</div>
              <div style={{ fontSize: 34, fontWeight: 800 }}>DC-{i + 1}</div>
            </div>
          </Pop>
        ))}
        <svg width={900} height={520} style={{ position: "absolute", inset: 0, zIndex: -1 }}>
          {[
            [450, 150, 160, 400],
            [450, 150, 740, 400],
            [280, 440, 620, 440],
          ].map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.teal} strokeWidth={6} strokeDasharray="18 14" strokeDashoffset={-pulse * 64} opacity={prog(frame, dcAt + 20, 15)} />
          ))}
        </svg>
      </div>
      <Rise at={at("Backup setup")}>
        <Chip size={46} dot={C.good}>Setup খুব সহজ</Chip>
      </Rise>
    </Stage>
  );
};

export const Ai: React.FC = () => {
  const { at } = useScene();
  const frame = useCurrentFrame();
  const chatAt = at("Control Panel এ");
  if (frame < chatAt) {
    return (
      <Stage>
        <Rise at={0}>
          <Headline size={88}>অনেক ফিচার, তবুও সহজ</Headline>
        </Rise>
        <div style={{ display: "flex", gap: 24 }}>
          <Pop at={at("MCP")} rotate={-3}>
            <Card>MCP Server</Card>
          </Pop>
          <Pop at={at("AI plugin")} rotate={2.5}>
            <Card>AI Plugin</Card>
          </Pop>
        </div>
        <div style={{ display: "flex", gap: 26 }}>
          {["claude", "googlegemini", "githubcopilot", "cursor"].map((n, i) => (
            <Pop key={n} at={at("AI plugin", 12) + i * 5} rotate={i % 2 ? 3 : -3}>
              <LogoTile name={n} tile={170} size={100} />
            </Pop>
          ))}
        </div>
        <Rise at={at("AI plugin", 12)}>
          <Headline size={56} color={C.muted}>আপনার প্রিয় AI agent থেকেই</Headline>
        </Rise>
      </Stage>
    );
  }
  return (
    <Stage>
      <Rise at={chatAt}>
        <Headline size={76}>
          Chat থেকেই <Mark at={chatAt + 6}>Deploy</Mark>
        </Headline>
      </Rise>
      <Rise at={chatAt + 2}>
        <Shot
          src="shots/ai-chat.png"
          crop={{ x: 300, y: 10, w: 900, h: 610 }}
          title="AI chat · hosting23 plugin"
          width={920}
          zoom={1.08}
          highlights={[{ x: 335, y: 492, w: 770, h: 90, at: chatAt + 45 }]}
        />
      </Rise>
    </Stage>
  );
};

export const Security: React.FC = () => {
  const { at } = useScene();
  const items: [string, string, string][] = [
    ["WAF", "WAF", C.orange],
    ["DDoS Protection", "DDoS", C.teal],
    ["AI Security Checkup", "AI based", C.ink],
    ["Penetration Test", "hacker", C.bad],
  ];
  return (
    <Stage>
      <Pop at={0}>
        <Headline size={84}>
          <Mark at={6} color={C.ink}>Security</Mark>
        </Headline>
      </Pop>
      <Rise at={at("WAF")}>
        <Shot
          src="shots/waf.png"
          crop={{ x: 275, y: 110, w: 985, h: 220 }}
          title="ECP · WAF"
          width={920}
          highlights={[{ x: 305, y: 262, w: 103, h: 37, at: at("WAF", 12) }]}
        />
      </Rise>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "center" }}>
        {items.map(([label, key, color], i) => (
          <Pop key={label} at={at(key)} rotate={i % 2 ? 2 : -2}>
            <Card style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 46, padding: "12px 30px" }}>
              <Check size={44} color={color} />
              {label}
            </Card>
          </Pop>
        ))}
      </div>
    </Stage>
  );
};

// Three beats: the stress of a site being down (and of filling in a ticket
// form), then a direct phone line to an engineer, then "not only servers".
export const Support: React.FC = () => {
  const { at } = useScene();
  const frame = useCurrentFrame();
  const callAt = at("জরুরি");
  const scopeAt = at("শুধু যে");

  if (frame < callAt) {
    const ticketAt = at("formal support ticket");
    const angryAt = at("মাথা আরও গরম");
    const field = (label: string, w: number) => (
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ fontSize: 26, color: C.muted, fontWeight: 600 }}>{label}</div>
        <div style={{ height: 46, width: w, borderRadius: 10, border: `3px solid ${C.line}` }} />
      </div>
    );
    return (
      <Stage>
        <Pop at={0} rotate={-2}>
          <Card style={{ display: "flex", alignItems: "center", gap: 26, border: `4px solid ${C.bad}` }}>
            <span style={{ fontFamily: MONO, fontSize: 64, fontWeight: 700, color: C.bad }}>503</span>
            <span style={{ fontSize: 56, fontWeight: 800 }}>Site down</span>
          </Card>
        </Pop>
        <Rise at={at("মাথা ঠিক")}>
          <Headline size={80}>
            <Mark at={at("মাথা ঠিক", 8)} color={C.bad}>মাথা ঠিক থাকে না</Mark>
          </Headline>
        </Rise>
        <div style={{ position: "relative" }}>
          <Pop at={ticketAt} rotate={1.5}>
            <Card style={{ display: "flex", flexDirection: "column", gap: 16, width: 720 }}>
              <div style={{ fontSize: 40, fontWeight: 800 }}>New support ticket</div>
              {field("Subject", 632)}
              <div style={{ display: "flex", gap: 20 }}>
                {field("Department ▾", 306)}
                {field("Priority ▾", 306)}
              </div>
              {field("Describe the problem", 632)}
            </Card>
          </Pop>
          <Pop at={angryAt} rotate={-8} style={{ position: "absolute", right: -40, bottom: -30 }}>
            <Chip bg={C.bad} color="#fff" size={44} style={{ border: "none" }}>
              মাথা আরও গরম 🔥
            </Chip>
          </Pop>
        </div>
      </Stage>
    );
  }

  if (frame < scopeAt) {
    const engAt = at("real engineer");
    return (
      <Stage>
        <Rise at={callAt}>
          <Headline size={80}>
            জরুরি অবস্থায় <Mark at={callAt + 8}>ডাইরেক্ট ফোন</Mark>
          </Headline>
        </Rise>
        <div style={{ display: "flex", gap: 30 }}>
          <Pop at={at("Mobile")} rotate={-3}>
            <Card style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 54, fontWeight: 800 }}>
              <span style={{ fontSize: 70 }}>📞</span> Mobile
            </Card>
          </Pop>
          <Pop at={at("WhatsApp")} rotate={3}>
            <Card style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 54, fontWeight: 800 }}>
              <Logo name="whatsapp" size={76} /> WhatsApp
            </Card>
          </Pop>
        </div>
        <Pop at={engAt} rotate={-1.5}>
          <Card style={{ display: "flex", alignItems: "center", gap: 28, padding: "30px 44px" }}>
            <span style={{ fontSize: 96 }}>🧑‍💻</span>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ fontSize: 50, fontWeight: 800 }}>আপনার নির্ধারিত engineer</div>
              <div style={{ fontSize: 36, color: C.teal, fontWeight: 700, display: "flex", alignItems: "center", gap: 12 }}>
                <Check size={34} color={C.teal} /> Real human, not a bot
              </div>
            </div>
          </Card>
        </Pop>
        <Pop at={at("সমাধান, সাথে")} rotate={-3}>
          <Chip bg={C.orange} color="#fff" size={52} style={{ border: "none" }}>
            ⚡ সমাধান, সাথে সাথে
          </Chip>
        </Pop>
      </Stage>
    );
  }

  return (
    <Stage>
      <Rise at={scopeAt}>
        <Headline size={78}>শুধু সার্ভার না</Headline>
      </Rise>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, alignItems: "center" }}>
        {(
          [
            ["সার্ভারের সমস্যা", scopeAt + 10],
            ["Website-এর সমস্যা", at("website")],
          ] as [string, number][]
        ).map(([label, t], i) => (
          <Pop key={label} at={t} rotate={i % 2 ? 2 : -2}>
            <Card style={{ display: "flex", alignItems: "center", gap: 22, fontSize: 56, fontWeight: 800 }}>
              <Check size={52} /> {label}
            </Card>
          </Pop>
        ))}
      </div>
      <Rise at={at("আমরা সমাধান")}>
        <Headline size={84}>
          <Mark at={at("আমরা সমাধান", 8)} color={C.teal}>সমাধান দিব</Mark>
        </Headline>
      </Rise>
      <Rise at={at("ইনশাআল্লাহ")}>
        <div style={{ fontSize: 50, fontWeight: 700, color: C.muted }}>ইনশাআল্লাহ</div>
      </Rise>
    </Stage>
  );
};

export const Price: React.FC = () => {
  const { at, voiceFrames } = useScene();
  const frame = useCurrentFrame();
  const zeroAt = at("একটা টাকাও");
  const ctaAt = at("তাই server");
  const bg = frame < ctaAt ? C.orange : C.paper;
  if (frame < ctaAt) {
    return (
      <Stage bg={bg} dots={false}>
        <Pop at={0}>
          <Headline size={110} color="#fff">আর দাম?</Headline>
        </Pop>
        <Rise at={at("Control Panel")}>
          <Headline size={86} color={C.ink}>License fee?</Headline>
        </Rise>
        <Pop at={zeroAt}>
          <Headline size={440} color={C.ink} style={{ lineHeight: 0.9 }}>৳0</Headline>
        </Pop>
      </Stage>
    );
  }
  return (
    <Stage>
      <Rise at={ctaAt}>
        <Headline size={80}>
          কোয়ালিটিতে <Mark at={ctaAt + 6} color={C.teal}>ছাড় নেই</Mark>
        </Headline>
      </Rise>
      <Rise at={at("সর্বনিম্ন")}>
        <Headline size={92}>
          <Mark at={at("সর্বনিম্ন", 6)}>সর্বনিম্ন দামে সেরাটা</Mark>
        </Headline>
      </Rise>
      <Pop at={Math.min(at("Hosting23.com"), voiceFrames - 10)}>
        <Card style={{ padding: "40px 60px", display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
          <Img src={staticFile("brand/hosting23.svg")} style={{ width: 640 }} />
          <div style={{ fontSize: 46, fontWeight: 700, color: C.muted }}>ECP powered hosting</div>
        </Card>
      </Pop>
    </Stage>
  );
};
