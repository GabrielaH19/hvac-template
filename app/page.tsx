"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay } }),
};

const slideLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
};

const slideRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
};

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let v = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      v += step;
      if (v >= target) { v = target; clearInterval(timer); }
      setCount(Math.floor(v));
    }, 20);
    return () => clearInterval(timer);
  }, [target]);
  return <>{count}{suffix}</>;
}

const services = [
  { num: "01", tag: "URGENTE", icon: "🔥", name: "Caldaie", desc: "Riparazione e sostituzione caldaie di tutte le marche. Intervento entro 2 ore garantito." },
  { num: "02", tag: "TECNICO", icon: "❄️", name: "Climatizzatori", desc: "Installazione e manutenzione climatizzatori residenziali e commerciali." },
  { num: "03", tag: "24/7", icon: "💧", name: "Idraulica", desc: "Riparazione perdite, sostituzione tubi, nuovi impianti. Pronto intervento disponibile." },
  { num: "04", tag: "ECO", icon: "🌱", name: "Pompe di calore", desc: "Soluzioni ecologiche ad alta efficienza energetica. Classe A+++. Incentivi disponibili." },
  { num: "05", tag: "CERT.", icon: "⚡", name: "Impianti elettrici", desc: "Installazione e messa a norma impianti elettrici civili e industriali certificati." },
  { num: "06", tag: "RAPIDO", icon: "🛁", name: "Bagni & Cucine", desc: "Ristrutturazione completa impianti. Preventivo gratuito e lavori in tempi rapidi." },
];

const tickerItems = ["Caldaie", "·", "Climatizzatori", "·", "Idraulica", "·", "Pompe di calore", "·", "Impianti elettrici", "·", "Pronto intervento 24/7", "·"];

const zone = ["Milano", "Monza", "Bergamo", "Brescia", "Como", "Varese", "Lecco", "Cremona"];

export default function Home() {
  return (
    <main style={{ fontFamily: "'Arial Black', Arial, sans-serif", background: "#f5f5f5", color: "#111" }}>

      {/* NAV */}
      <motion.nav initial="hidden" animate="visible" variants={fadeUp}
        style={{ background: "#000", padding: "14px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "4px solid #ff0000", position: "sticky", top: 0, zIndex: 100 }}>
        <span style={{ fontSize: 22, fontWeight: 900, color: "#fff", letterSpacing: -1 }}>
          CLIMA<span style={{ color: "#ff0000" }}>PRO</span>
        </span>
        <div style={{ display: "flex", gap: 24, fontSize: 11, color: "#999", letterSpacing: 2, textTransform: "uppercase" as const }}>
          {["Servizi", "Zone", "Chi siamo", "Contatti"].map(l => (
            <span key={l} style={{ cursor: "pointer" }}>{l}</span>
          ))}
        </div>
        <button style={{ background: "#fff", color: "#000", fontSize: 12, fontWeight: 900, padding: "10px 20px", border: "none", cursor: "pointer", textTransform: "uppercase" as const, letterSpacing: 1 }}>
          🚨 EMERGENZA 24/7
        </button>
      </motion.nav>

      {/* HERO */}
      <section style={{ display: "grid", gridTemplateColumns: "3fr 2fr", minHeight: 400 }}>
        <motion.div initial="hidden" animate="visible" variants={slideLeft}
          style={{ background: "#ff0000", padding: "40px 32px", display: "flex", flexDirection: "column", justifyContent: "space-between", borderRight: "6px solid #000" }}>
          <div>
            <motion.div initial="hidden" animate="visible" custom={0.1} variants={fadeUp}
              style={{ fontSize: 10, fontWeight: 900, letterSpacing: 4, textTransform: "uppercase" as const, color: "#000", background: "#fff", display: "inline-block", padding: "4px 10px", marginBottom: 16 }}>
              Pronto intervento · 24/7 · 365 giorni
            </motion.div>
            <motion.h1 initial="hidden" animate="visible" custom={0.2} variants={fadeUp}
              style={{ fontSize: 72, fontWeight: 900, lineHeight: 0.9, color: "#000", letterSpacing: -3, textTransform: "uppercase" as const, marginBottom: 20 }}>
              CALDAIA<br /><em style={{ fontStyle: "normal", color: "#fff", display: "block" }}>ROTTA?</em>ARRIVIAMO.
            </motion.h1>
            <motion.p initial="hidden" animate="visible" custom={0.3} variants={fadeUp}
              style={{ fontSize: 13, color: "#000", lineHeight: 1.6, fontFamily: "Arial, sans-serif", fontWeight: 400, marginBottom: 24 }}>
              Tecnici certificati per caldaie, climatizzatori e impianti idraulici. Intervento garantito entro 2 ore.
            </motion.p>
          </div>
          <motion.div initial="hidden" animate="visible" custom={0.4} variants={fadeUp}
            style={{ display: "flex", gap: 12 }}>
            <button style={{ background: "#fff", color: "#000", padding: "14px 24px", border: "none", fontSize: 12, fontWeight: 900, cursor: "pointer", textTransform: "uppercase" as const, letterSpacing: 1 }}>
              🚨 Emergenza ora
            </button>
            <button style={{ background: "#fff", color: "#000", padding: "14px 24px", border: "none", fontSize: 12, fontWeight: 900, cursor: "pointer", textTransform: "uppercase" as const, letterSpacing: 1 }}>
              Preventivo gratuito
            </button>
          </motion.div>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={slideRight}
          style={{ background: "#000", padding: "32px 24px", display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 11, color: "#ff0000", letterSpacing: 3, textTransform: "uppercase" as const, marginBottom: 16, fontWeight: 900 }}>I nostri servizi</div>
          {[
            { name: "Caldaie", tag: "URGENTE", red: true },
            { name: "Climatizzatori", tag: "TECNICO", red: false },
            { name: "Idraulica", tag: "24/7", red: true },
            { name: "Pompe di calore", tag: "ECO", red: false },
            { name: "Impianti elettrici", tag: "CERT.", red: false },
            { name: "Bagni & Cucine", tag: "RAPIDO", red: true },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.08 }}
              style={{ borderBottom: i < 5 ? "1px solid #222" : "none", padding: "14px 0", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "default" }}>
              <span style={{ fontSize: 15, fontWeight: 900, color: "#fff", textTransform: "uppercase" as const }}>{s.name}</span>
              <span style={{ fontSize: 9, fontWeight: 900, letterSpacing: 1, padding: "3px 8px", textTransform: "uppercase" as const, background: s.red ? "#ff0000" : "#fff", color: s.red ? "#fff" : "#000" }}>{s.tag}</span>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* TICKER */}
      <div style={{ background: "#fff", padding: "10px 0", overflow: "hidden", whiteSpace: "nowrap" as const, borderTop: "3px solid #000", borderBottom: "3px solid #000" }}>
        <motion.div animate={{ x: [0, -1200] }} transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
          style={{ display: "inline-block", whiteSpace: "nowrap" as const }}>
          {[...tickerItems, ...tickerItems, ...tickerItems].map((item, i) => (
            <span key={i} style={{ fontSize: 12, fontWeight: 900, color: "#000", textTransform: "uppercase" as const, letterSpacing: 2, marginRight: 40 }}>{item}</span>
          ))}
        </motion.div>
      </div>

      {/* STATS */}
      <section style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", borderBottom: "4px solid #000" }}>
        {[
          { id: "s1", target: 15, suffix: "+", label: "Anni esperienza", dark: true },
          { id: "s2", target: 3200, suffix: "+", label: "Interventi", dark: false },
          { id: "s3", target: 800, suffix: "+", label: "Emergenze", dark: true },
          { id: "s4", target: 12, suffix: "", label: "Tecnici", dark: false },
        ].map((s, i) => (
          <motion.div key={i} initial="hidden" animate="visible" custom={0.5 + i * 0.1} variants={fadeUp}
            style={{ padding: "24px 20px", textAlign: "center", borderRight: i < 3 ? "3px solid #000" : "none", background: s.dark ? "#000" : "#fff" }}>
            <span style={{ fontSize: 40, fontWeight: 900, display: "block", letterSpacing: -2, color: s.dark ? "#ff0000" : "#000" }}>
              <Counter target={s.target} suffix={s.suffix} />
            </span>
            <span style={{ fontSize: 10, textTransform: "uppercase" as const, letterSpacing: 1, fontWeight: 700, marginTop: 4, display: "block", color: s.dark ? "#fff" : "#666" }}>{s.label}</span>
          </motion.div>
        ))}
      </section>

      {/* SERVIZI */}
      <div style={{ background: "#000", padding: "24px 32px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "4px solid #ff0000" }}>
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          style={{ fontSize: 40, fontWeight: 900, color: "#fff", textTransform: "uppercase" as const, letterSpacing: -2 }}>
          I nostri servizi
        </motion.h2>
        <span style={{ fontSize: 60, fontWeight: 900, color: "#ff0000", lineHeight: 1 }}>06</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)" }}>
        {services.map((s, i) => (
          <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i * 0.08} variants={fadeUp}
            style={{ padding: "28px 24px", borderRight: (i + 1) % 3 !== 0 ? "3px solid #000" : "none", borderBottom: i < 3 ? "3px solid #000" : "none", background: "#fff", cursor: "default" }}
            whileHover={{ background: "#f5f5f5" }}>
            <div style={{ fontSize: 11, fontWeight: 900, color: "#ff0000", letterSpacing: 2, marginBottom: 12, textTransform: "uppercase" as const }}>{s.num} · {s.tag}</div>
            <span style={{ fontSize: 32, marginBottom: 12, display: "block" }}>{s.icon}</span>
            <h3 style={{ fontSize: 18, fontWeight: 900, textTransform: "uppercase" as const, letterSpacing: -0.5, marginBottom: 8 }}>{s.name}</h3>
            <p style={{ fontSize: 12, color: "#555", lineHeight: 1.5, fontFamily: "Arial, sans-serif", fontWeight: 400 }}>{s.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* PERCHÉ NOI */}
      <section style={{ display: "grid", gridTemplateColumns: "2fr 3fr", borderTop: "4px solid #000" }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideLeft}
          style={{ background: "#ff0000", padding: "40px 32px", borderRight: "4px solid #000" }}>
          <h2 style={{ fontSize: 44, fontWeight: 900, color: "#000", textTransform: "uppercase" as const, letterSpacing: -2, lineHeight: 0.95, marginBottom: 24 }}>
            PERCHÉ<br />SCEGLIERE<br /><em style={{ fontStyle: "normal", color: "#fff" }}>NOI?</em>
          </h2>
          <p style={{ fontSize: 13, color: "#000", lineHeight: 1.6, fontFamily: "Arial, sans-serif", fontWeight: 400 }}>
            Veloci, affidabili e trasparenti. Nessuna sorpresa in fattura.
          </p>
        </motion.div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideRight}
          style={{ padding: "40px 32px", background: "#fff" }}>
          {[
            { n: "01", t: "Intervento in 2 ore", d: "Garantiamo l'arrivo del tecnico entro 2 ore dalla chiamata, 365 giorni l'anno, festivi inclusi." },
            { n: "02", t: "Tecnici certificati F-Gas", d: "Tutti i nostri tecnici hanno le certificazioni richieste dalla normativa italiana vigente." },
            { n: "03", t: "Preventivo trasparente", d: "Nessuna sorpresa in fattura. Il prezzo concordato telefonicamente è quello finale." },
            { n: "04", t: "Garanzia 2 anni", d: "Tutti i lavori eseguiti sono garantiti per 2 anni su parti e manodopera." },
          ].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              style={{ display: "flex", gap: 16, padding: "18px 0", borderBottom: i < 3 ? "2px solid #000" : "none", alignItems: "flex-start" }}>
              <span style={{ fontSize: 28, fontWeight: 900, color: "#ff0000", minWidth: 44, lineHeight: 1 }}>{item.n}</span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 900, textTransform: "uppercase" as const, marginBottom: 3 }}>{item.t}</div>
                <div style={{ fontSize: 12, color: "#555", lineHeight: 1.5, fontFamily: "Arial, sans-serif", fontWeight: 400 }}>{item.d}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ZONE */}
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
        style={{ background: "#000", padding: "40px 32px", borderTop: "4px solid #ff0000" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 24 }}>
          <h2 style={{ fontSize: 36, fontWeight: 900, color: "#fff", textTransform: "uppercase" as const, letterSpacing: -1 }}>Zone servite</h2>
          <p style={{ fontSize: 12, color: "#666", fontFamily: "Arial, sans-serif" }}>Lombardia e dintorni</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 3 }}>
          {zone.map((z, i) => (
            <motion.div key={i} whileHover={{ background: "#ff0000" }}
              style={{ background: "#111", border: "1px solid #222", padding: "14px 16px", fontSize: 13, fontWeight: 900, color: "#fff", textTransform: "uppercase" as const, letterSpacing: 0.5, cursor: "default", transition: "background 0.15s" }}>
              {z}
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* CTA */}
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
        style={{ background: "#ff0000", padding: "48px 32px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center", borderTop: "4px solid #000" }}>
        <h2 style={{ fontSize: 52, fontWeight: 900, color: "#000", textTransform: "uppercase" as const, letterSpacing: -2, lineHeight: 0.9 }}>
          HAI UN<br /><em style={{ fontStyle: "normal", color: "#fff", display: "block" }}>GUASTO?</em>
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {[
            { label: "Emergenza 24/7", value: "+39 02 999 0000" },
            { label: "WhatsApp", value: "Scrivi ora" },
            { label: "Email preventivo", value: "info@climapro.it" },
          ].map((c, i) => (
            <motion.div key={i} whileHover={{ background: "#f0f0f0" }}
              style={{ background: "#fff", padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}>
              <div>
                <div style={{ fontSize: 10, color: "#666", textTransform: "uppercase" as const, letterSpacing: 2, fontWeight: 900, marginBottom: 3 }}>{c.label}</div>
                <div style={{ fontSize: 16, fontWeight: 900, color: "#000" }}>{c.value}</div>
              </div>
              <span style={{ fontSize: 20, color: "#ff0000" }}>→</span>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* FOOTER */}
      <footer style={{ background: "#000", borderTop: "4px solid #ff0000", padding: "16px 32px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 16, fontWeight: 900, color: "#fff" }}>CLIMA<span style={{ color: "#ff0000" }}>PRO</span></span>
        <p style={{ fontSize: 11, color: "#444", fontFamily: "Arial, sans-serif" }}>© 2026 ClimaPro SRL · Via Tecnica 8, Milano · P.IVA 11223344556</p>
      </footer>

    </main>
  );
}