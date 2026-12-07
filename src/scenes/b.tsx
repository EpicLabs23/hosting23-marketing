import React from "react";
import { useCurrentFrame } from "remotion";
import { Card, Chip, Headline, Logo, LogoTile, Mark, Pop, Rise, Shot, Stage, useScene } from "../kit";
import { C } from "../theme";

export const Databases: React.FC = () => {
  const { at } = useScene();
  return (
    <Stage>
      <Pop at={0}>
        <Headline size={120}>Database?</Headline>
      </Pop>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30 }}>
        <Pop at={at("MySQL")} rotate={-2}>
          <LogoTile name="mysql" label="MySQL" tile={230} size={150} />
        </Pop>
        <Pop at={at("Postgres")} rotate={2}>
          <LogoTile name="postgresql" label="PostgreSQL" tile={230} size={140} />
        </Pop>
        <Pop at={at("MSSQL")} rotate={2}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <div style={{ width: 230, height: 230, borderRadius: 55, background: "#CC2927", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 62, fontWeight: 800, boxShadow: "0 16px 40px rgba(15,28,27,0.12)" }}>
              MSSQL
            </div>
            <div style={{ fontSize: 34, fontWeight: 700 }}>SQL Server</div>
          </div>
        </Pop>
        <Pop at={at("MongoDB")} rotate={-2}>
          <LogoTile name="mongodb" label="MongoDB" tile={230} size={150} />
        </Pop>
      </div>
      <Pop at={at("এর বাইরেও")}>
        <Chip size={46}>
          <Logo name="mariadb" size={56} />
          <Logo name="redis" size={52} />+ আরও যা লাগে
        </Chip>
      </Pop>
    </Stage>
  );
};

export const DbBrowse: React.FC = () => {
  const { at } = useScene();
  return (
    <Stage>
      <Rise at={0}>
        <Headline size={84}>
          Database <Mark at={8} color={C.teal}>Browsing</Mark>
        </Headline>
      </Rise>
      <div style={{ position: "relative", width: 920, height: 800 }}>
        <Pop at={at("phpMyAdmin")} rotate={-2} style={{ position: "absolute", left: 0, top: 0 }}>
          <Shot src="shots/phpmyadmin.png" crop={{ x: 0, y: 0, w: 1000, h: 540 }} title="phpMyAdmin" width={820} />
        </Pop>
        <Pop at={at("pgAdmin")} rotate={2} style={{ position: "absolute", right: 0, top: 380 }}>
          <Shot src="shots/pgadmin.png" crop={{ x: 280, y: 430, w: 1000, h: 390 }} title="pgAdmin · shop_db" width={780} />
        </Pop>
      </div>
    </Stage>
  );
};

export const OneClick: React.FC = () => {
  const { at } = useScene();
  const frame = useCurrentFrame();
  const storeAt = at("One-Click");
  if (frame < storeAt) {
    return (
      <Stage>
        <Pop at={at("WordPress")} rotate={-3}>
          <Card style={{ display: "flex", alignItems: "center", gap: 30 }}>
            <Logo name="wordpress" size={120} />
            WordPress সাইট?
          </Card>
        </Pop>
        <Pop at={at("n8n")} rotate={2.5}>
          <Card style={{ display: "flex", alignItems: "center", gap: 30 }}>
            <Logo name="n8n" size={120} />
            n8n অটোমেশন?
          </Card>
        </Pop>
      </Stage>
    );
  }
  const n8nAt = at("সেটআপের");
  return (
    <Stage>
      <Rise at={storeAt}>
        <Headline size={88}>
          <Mark at={storeAt + 8}>One-Click</Mark> Apps
        </Headline>
      </Rise>
      <div style={{ position: "relative", width: 920, height: 720 }}>
        <Rise at={storeAt + 4} style={{ position: "absolute", left: 0, top: 0 }}>
          <Shot src="shots/wp-setup.png" crop={{ x: 280, y: 90, w: 980, h: 600 }} title="ECP · WordPress setup" width={820} />
        </Rise>
        <Pop at={n8nAt} rotate={2} style={{ position: "absolute", right: 0, top: 230 }}>
          <Shot
            src="shots/n8n.png"
            crop={{ x: 270, y: 100, w: 990, h: 470 }}
            title="ECP · n8n"
            width={820}
            highlights={[{ x: 470, y: 214, w: 100, h: 40, at: n8nAt + 14 }]}
          />
        </Pop>
      </div>
    </Stage>
  );
};

export const Domain: React.FC = () => {
  const { at } = useScene();
  const zoneAt = at("DNS");
  const sslAt = at("SSL");
  return (
    <Stage>
      <Rise at={0}>
        <Headline size={84}>
          নিজের <Mark at={10}>Domain</Mark>-এ
        </Headline>
      </Rise>
      <div style={{ position: "relative", width: 920, height: 760 }}>
        <Rise at={at("ECP থেকেই")} style={{ position: "absolute", left: 0, top: 0 }}>
          <Shot
            src="shots/domains.png"
            crop={{ x: 270, y: 100, w: 990, h: 400 }}
            title="ECP · Domains"
            width={900}
            highlights={[{ x: 528, y: 178, w: 140, h: 255, at: sslAt + 6 }]}
          />
        </Rise>
        <Pop at={zoneAt} rotate={2} style={{ position: "absolute", left: 40, top: 360 }}>
          <Shot src="shots/zone.png" crop={{ x: 280, y: 200, w: 980, h: 420 }} title="ECP · Zone Editor" width={860} />
        </Pop>
      </div>
      <Pop at={at("ফ্রিতেই")} rotate={-4}>
        <Chip size={52} style={{ border: `3px solid ${C.good}` }}>
          <Logo name="letsencrypt" size={64} /> SSL ফ্রি ✓
        </Chip>
      </Pop>
    </Stage>
  );
};

export const Port: React.FC = () => {
  const { at } = useScene();
  const mapAt = at("Custom Port");
  return (
    <Stage>
      <Rise at={0}>
        <Headline size={84}>
          <Mark at={mapAt} color={C.teal}>Custom Port Mapping</Mark>
        </Headline>
      </Rise>
      <Rise at={4}>
        <Shot
          src="shots/port-maps.png"
          crop={{ x: 280, y: 110, w: 980, h: 690 }}
          title="ECP · Port Maps"
          width={920}
          highlights={[{ x: 300, y: 380, w: 930, h: 72, at: mapAt + 4 }]}
        />
      </Rise>
    </Stage>
  );
};
