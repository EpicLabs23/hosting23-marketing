import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Card, Chip, Headline, Logo, LogoTile, Mark, Pop, Rise, Shot, Stage, useScene } from "../kit";
import { C, MONO } from "../theme";

export const Intro: React.FC = () => {
  const { at } = useScene();
  return (
    <Stage>
      <Pop at={0}>
        <Img src={staticFile("brand/hosting23.svg")} style={{ width: 820 }} />
      </Pop>
      <Rise at={at("কোনো সাধারণ")}>
        <Headline size={96}>কোনো সাধারণ</Headline>
      </Rise>
      <Rise at={at("hosting service")}>
        <Headline size={110}>
          <Mark at={at("hosting service", 6)}>hosting service</Mark> না
        </Headline>
      </Rise>
      <Pop at={at("কেন সেটা")} rotate={-2}>
        <Chip size={48} dot={C.orange}>কেন? বুঝিয়ে বলছি</Chip>
      </Pop>
    </Stage>
  );
};

export const Ecp: React.FC = () => {
  const { at } = useScene();
  return (
    <Stage>
      <Rise at={0}>
        <Headline size={58}>পুরো ecosystem</Headline>
      </Rise>
      <Rise at={at("আমরা নিজেরাই")}>
        <Headline size={84}>
          <Mark at={at("আমরা নিজেরাই", 8)}>নিজেরাই</Mark> বানিয়েছি
        </Headline>
      </Rise>
      <Pop at={at("দীর্ঘ")} rotate={-2}>
        <Chip size={38} dot={C.teal}>দেড় যুগের server management অভিজ্ঞতা</Chip>
      </Pop>
      <Rise at={at("যেন আপনার")}>
        <Shot src="shots/dashboard.png" crop={{ x: 0, y: 0, w: 1280, h: 700 }} title="ECP · Dashboard" width={880} zoom={1.12} />
      </Rise>
    </Stage>
  );
};

export const Audience: React.FC = () => {
  const { at } = useScene();
  const frame = useCurrentFrame();
  const fill = interpolate(frame, [at("জিরো"), at("একশ", 10)], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardsAt = at("সফটওয়্যার");
  const meterAt = at("সার্ভার বিষয়ে");
  if (frame < meterAt) {
    return (
      <Stage>
        <Rise at={0}>
          <Headline size={72}>আমাদের control panel</Headline>
        </Rise>
        <Pop at={at("ECP")} rotate={-3}>
          <Card style={{ padding: "30px 48px" }}>
            <Img src={staticFile("brand/ecp.svg")} style={{ width: 420 }} />
          </Card>
        </Pop>
      </Stage>
    );
  }
  if (frame < cardsAt) {
    return (
      <Stage>
        <Rise at={meterAt}>
          <Headline size={84}>সার্ভারের অভিজ্ঞতা</Headline>
        </Rise>
        <Rise at={at("জিরো", -6)}>
          <Headline size={230} color={C.orangeDeep} style={{ fontFamily: MONO }}>
            {Math.round(fill)}
          </Headline>
        </Rise>
        <Rise at={at("জিরো", -6)}>
          <div style={{ width: 820, height: 44, borderRadius: 99, background: C.line, overflow: "hidden" }}>
            <div style={{ width: `${fill}%`, height: "100%", background: C.orange, borderRadius: 99 }} />
          </div>
        </Rise>
        <Rise at={at("এটা আপনার")}>
          <Headline size={80}>
            <Mark at={at("এটা আপনার", 8)} color={C.teal}>আপনার জন্যই</Mark>
          </Headline>
        </Rise>
      </Stage>
    );
  }
  return (
    <Stage>
      {[
        ["💼", "সফটওয়্যার এজেন্সি", "সফটওয়্যার", -3],
        ["💻", "ফ্রিল্যান্সার", "ফ্রিল্যান্সার", 2.5],
        ["🛍️", "অনলাইন ব্যবসায়ী", "অনলাইন", -2],
      ].map(([icon, label, key, rot]) => (
        <Pop key={label as string} at={at(key as string)} rotate={rot as number}>
          <Card style={{ display: "flex", alignItems: "center", gap: 26 }}>
            <span style={{ fontSize: 80 }}>{icon}</span>
            {label}
          </Card>
        </Pop>
      ))}
      <Rise at={at("Hosting23 আপনার")}>
        <Headline size={84}>
          Hosting23 <Mark at={at("Hosting23 আপনার", 8)}>আপনার জন্যই</Mark>
        </Headline>
      </Rise>
    </Stage>
  );
};

export const Ways: React.FC = () => {
  const { at } = useScene();
  const row = (logos: string[]) => (
    <div style={{ display: "flex", gap: 22, justifyContent: "center", marginTop: 14 }}>
      {logos.map((l) => (
        <Logo key={l} name={l} size={78} />
      ))}
    </div>
  );
  return (
    <Stage>
      <Pop at={at("Webhook")} rotate={-2.5}>
        <Card style={{ textAlign: "center", minWidth: 680 }}>
          Webhook
          {row(["github", "gitlab", "bitbucket"])}
        </Card>
      </Pop>
      <Pop at={at("Control Panel")} rotate={2}>
        <Card style={{ textAlign: "center", minWidth: 680, display: "flex", alignItems: "center", gap: 30, justifyContent: "center" }}>
          <Img src={staticFile("brand/ecp.svg")} style={{ width: 150 }} />
          Control Panel
        </Card>
      </Pop>
      <Pop at={at("prompt")} rotate={-1.5}>
        <Card style={{ textAlign: "center", minWidth: 680 }}>
          শুধু একটা prompt
          {row(["claude", "googlegemini", "githubcopilot", "cursor"])}
        </Card>
      </Pop>
      <Rise at={at("তৃতীয়")}>
        <Headline size={76}>
          <Mark at={at("তৃতীয়", 8)}>কারো সাহায্য ছাড়াই</Mark>
        </Headline>
      </Rise>
    </Stage>
  );
};

const LANGS = [
  "nodedotjs", "python", "php", "go",
  "rust", "dotnet", "ruby", "openjdk",
  "nextdotjs", "laravel", "django", "rubyonrails",
  "deno", "react", "angular", "wordpress",
];

export const Languages: React.FC = () => {
  const { at } = useScene();
  const frame = useCurrentFrame();
  const detectAt = at("জানতেও");
  if (frame < detectAt) {
    const start = at("NodeJS");
    const step = Math.max(3, (at("শতাধিক") - start) / LANGS.length);
    return (
      <Stage>
        <Rise at={0}>
          <Headline size={70}>যেকোনো Language, যেকোনো Framework</Headline>
        </Rise>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 22 }}>
          {LANGS.map((name, i) => (
            <Pop key={name} at={start + i * step} rotate={i % 2 ? 3 : -3}>
              <LogoTile name={name} tile={150} size={84} />
            </Pop>
          ))}
        </div>
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <Pop at={at("শতাধিক")}>
            <Headline size={110} color={C.orangeDeep} style={{ lineHeight: 1 }}>১০০+</Headline>
          </Pop>
          <Pop at={at("আজই")} rotate={-4}>
            <Chip bg={C.ink} color="#fff" size={38}>✨ আজই রিলিজ? সেটাও চলবে</Chip>
          </Pop>
        </div>
      </Stage>
    );
  }
  return (
    <Stage>
      <Rise at={detectAt}>
        <Headline size={80}>
          ECP <Mark at={detectAt + 8} color={C.teal}>নিজেই বুঝে নেয়</Mark>
        </Headline>
      </Rise>
      <Rise at={detectAt + 4}>
        <Shot
          src="shots/stack-detect.png"
          crop={{ x: 128, y: 185, w: 780, h: 420 }}
          title="ECP · Add New App"
          width={920}
          highlights={[{ x: 140, y: 398, w: 760, h: 112, at: detectAt + 26 }]}
        />
      </Rise>
      <Rise at={at("নিজেই করে")}>
        <Chip bg={C.orange} color="#fff" size={46} style={{ border: "none" }}>
          অথবা নিজেই করে ফেলবে
        </Chip>
      </Rise>
    </Stage>
  );
};
