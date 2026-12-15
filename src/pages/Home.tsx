import * as stylex from "@stylexjs/stylex";
import { tokens } from "@lenso/tokens/tokens.stylex.const";
import { GlassButton } from "@lenso/ui";
import { PROFILE } from "../data/profile";
import { PROJECTS } from "../data/projects";
import { I } from "../icons";
import { go } from "../router";
import { ui } from "../ui";

const s = stylex.create({
  hero: { display: "grid", gridTemplateColumns: "minmax(0, 1.05fr) minmax(280px, .95fr)", alignItems: "center", gap: 48, paddingBlock: "72px 76px", "@media (max-width: 760px)": { gridTemplateColumns: "1fr", gap: 28, paddingBlock: "40px 48px" } },
  heroCopy: { minWidth: 0 },
  overline: { display: "flex", alignItems: "center", gap: 10, color: tokens.labelSecondary, fontSize: 14, fontWeight: 550, letterSpacing: "0.01em", marginBottom: 20 },
  dot: { width: 9, height: 9, borderRadius: "50%", backgroundColor: "#3b82f6", boxShadow: "0 0 0 4px rgba(59,130,246,.13)" },
  h1: { fontSize: "clamp(48px, 7.5vw, 82px)", fontWeight: 720, lineHeight: .98, letterSpacing: "-0.065em", margin: "0 0 22px", color: tokens.labelPrimary },
  line: { fontSize: "clamp(19px, 2.25vw, 25px)", fontWeight: 450, letterSpacing: "-0.025em", lineHeight: 1.42, color: tokens.labelSecondary, maxWidth: 560, margin: 0 },
  actions: { display: "flex", alignItems: "center", flexWrap: "wrap", gap: 16, marginTop: 30, "@media (max-width: 560px)": { flexDirection: "column", alignItems: "stretch", gap: 8, marginTop: 24 } },
  cta: { minHeight: 48, borderRadius: 14, paddingInline: 20, "@media (max-width: 560px)": { width: "100%" } },
  secondaryCta: { "@media (max-width: 560px)": { width: "100%", textAlign: "center" } },
  visual: { position: "relative", overflow: "hidden", aspectRatio: "1.16", borderRadius: 24, border: `1px solid ${tokens.separator}`, backgroundColor: tokens.fillSecondary, boxShadow: "0 24px 70px rgba(0,0,0,.12)" },
  image: { width: "100%", height: "100%", display: "block", objectFit: "cover", objectPosition: "center" },
  imageCaption: { position: "absolute", inset: "auto 12px 12px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "12px 14px", border: "1px solid rgba(255,255,255,.18)", borderRadius: 14, backgroundColor: "rgba(15,15,16,.76)", color: "#fff", fontSize: 13, backdropFilter: "blur(14px)" },
  section: { paddingBlock: "36px 64px" },
  sectionHead: { display: "flex", alignItems: "end", justifyContent: "space-between", flexWrap: "wrap", gap: 16 },
  workRow: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16, marginTop: 24, "@media (max-width: 680px)": { gridTemplateColumns: "1fr", gap: 12 } },
  workItem: { display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12, padding: 22, border: `1px solid ${tokens.separator}`, borderRadius: 18, backgroundColor: tokens.backgroundGroupedSecondary, minHeight: 190 },
  workTitle: { fontSize: 20, fontWeight: 650, letterSpacing: "-0.025em", lineHeight: 1.25, margin: 0, color: tokens.labelPrimary },
  workTop: { width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 },
  workIcon: { color: "#3b82f6" },
  skills: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 16, marginTop: 24, "@media (max-width: 680px)": { gridTemplateColumns: "1fr", gap: 12 } },
  skillGroup: { borderTop: `1px solid ${tokens.separator}`, paddingTop: 16 },
  skillName: { fontSize: 15, fontWeight: 650, margin: "0 0 12px", color: tokens.labelPrimary },
  skillList: { display: "flex", flexWrap: "wrap", gap: 8, color: tokens.labelSecondary, fontSize: 14, lineHeight: 1.5 },
  skill: { padding: "5px 10px", border: `1px solid ${tokens.separator}`, borderRadius: 999, backgroundColor: tokens.backgroundGroupedSecondary },
  workLink: { display: "inline-flex", alignItems: "center", gap: 8, marginTop: "auto", minHeight: 44, color: tokens.labelPrimary, textDecoration: "none", fontSize: 14, fontWeight: 600 },
});

export default function Home() {
  const project = PROJECTS.find((item) => item.id === "dropfast");

  return (
    <>
      <section {...stylex.props(ui.wrap, s.hero)} aria-labelledby="home-heading">
        <div {...stylex.props(s.heroCopy)}>
          <p {...stylex.props(s.overline)}><span {...stylex.props(s.dot)} aria-hidden="true" />{PROFILE.tagline}</p>
          <h1 id="home-heading" {...stylex.props(s.h1)}>{PROFILE.name}</h1>
          <p {...stylex.props(s.line)}>{PROFILE.intro}</p>
          <div {...stylex.props(s.actions)}>
            <GlassButton size="lg" variant="prominent" elastic xstyle={s.cta} onClick={() => go("projects")}>Explore projects <I.arrow size={16} /></GlassButton>
            <button type="button" {...stylex.props(s.secondaryCta)} className="text-link" onClick={() => go("about")}>A little about me</button>
          </div>
        </div>
        <figure {...stylex.props(s.visual)}>
          <img {...stylex.props(s.image)} src="/og-portfolio.png" alt="A graphite portrait in a sketchbook beside a browser-based creative workspace" fetchPriority="high" />
          <figcaption {...stylex.props(s.imageCaption)}><span>Code, craft &amp; curiosity</span><span aria-hidden="true">↗</span></figcaption>
        </figure>
      </section>

      <section {...stylex.props(ui.wrap, s.section)} aria-labelledby="featured-heading">
        <div {...stylex.props(s.sectionHead)}>
          <div><span {...stylex.props(ui.eyebrow)}>A few things I make</span><h2 id="featured-heading" {...stylex.props(ui.h2)}>Useful tools, made with care.</h2></div>
          <button type="button" className="text-link" onClick={() => go("projects")}>All projects <I.arrow size={14} /></button>
        </div>
        <div {...stylex.props(s.workRow)}>
          <article {...stylex.props(s.workItem)}>
            <div {...stylex.props(s.workTop)}><span {...stylex.props(ui.eyebrow)}>Featured project</span><I.grid size={20} {...stylex.props(s.workIcon)} /></div>
            <h3 {...stylex.props(s.workTitle)}>{project?.title ?? "Projects"}</h3>
            <p {...stylex.props(ui.muted)}>{project?.subtitle ?? "Tools and experiments in progress."}</p>
            <button type="button" className="text-link" onClick={() => go("projects")}>Explore the project <I.arrow size={14} /></button>
          </article>
          <article {...stylex.props(s.workItem)}>
            <div {...stylex.props(s.workTop)}><span {...stylex.props(ui.eyebrow)}>Off-screen, on paper</span><I.image size={20} {...stylex.props(s.workIcon)} /></div>
            <h3 {...stylex.props(s.workTitle)}>A sketchbook in progress</h3>
            <p {...stylex.props(ui.muted)}>Pencil sketches and anime-inspired digital art, collected in one place.</p>
            <button type="button" className="text-link" onClick={() => go("art")}>Visit the gallery <I.arrow size={14} /></button>
          </article>
        </div>
      </section>

      <section {...stylex.props(ui.wrap, s.section)} aria-labelledby="skills-heading">
        <span {...stylex.props(ui.eyebrow)}>The toolkit</span>
        <h2 id="skills-heading" {...stylex.props(ui.h2)}>What I use and practice.</h2>
        <div {...stylex.props(s.skills)}>
          {PROFILE.skills.map((group) => (
            <section key={group.category} {...stylex.props(s.skillGroup)} aria-label={group.category}>
              <h3 {...stylex.props(s.skillName)}>{group.category}</h3>
              <div {...stylex.props(s.skillList)}>{group.items.map((item) => <span key={item} {...stylex.props(s.skill)}>{item}</span>)}</div>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
