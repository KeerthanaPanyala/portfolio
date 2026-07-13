"use client";

import { useEffect } from "react";
import {
  profile,
  coverage,
  stats,
  projects,
  experience,
  education,
  toolkit,
  about,
  cta,
} from "../content";

// deterministic, even scatter of the countries she reports on
const isCovered = (i) => (i * 7) % coverage.total < coverage.covered;

// one hue per category, cycling through the six-color scale
const hue = (i) => ({ "--c": `var(--c${(i % 6) + 1})` });

export default function Page() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      {/* ============ dark band: nav + hero + country rule ============ */}
      <header className="band">
        <nav className="nav">
          <div className="wrap nav-in">
            <a href="#top" className="nav-mark">
              {profile.initials}<span>.</span>
            </a>
            <ul className="nav-links">
              <li><a href="#work">Work</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
        </nav>

        <div className="wrap hero" id="top">
          <div>
            <div className="eyebrow on-dark">
              {profile.role} · {profile.company} · {profile.location}
            </div>
            <h1>
              {profile.headline[0]}
              <br />
              <em>{profile.headline[1]}</em>
            </h1>
            <p className="hero-deck">{profile.deck}</p>
            <div className="actions">
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>Email me</a>
              <a className="btn btn-ghost" href={profile.resume}>Résumé ↓</a>
              <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>

          <div className="portrait-wrap">
            <img className="portrait" src={profile.photo} alt={profile.name} />
            <div className="portrait-chip">
              <div className="v">{profile.chip.v}</div>
              <div className="k">{profile.chip.k}</div>
            </div>
          </div>
        </div>

        {/* the signature: every country on earth, the ones she reports on lit */}
        <div className="wrap rule-field">
          <div className="rule-dots" aria-hidden="true">
            {Array.from({ length: coverage.total }).map((_, i) => (
              <span
                key={i}
                className={"rd" + (isCovered(i) ? " on" : "")}
                style={{ "--i": i }}
              />
            ))}
          </div>
          <p className="rule-cap">
            <span>
              <b>■</b> {coverage.footnote[0]} {coverage.footnote[1]}
            </span>
            <span>{coverage.value}</span>
          </p>
        </div>
      </header>

      <main>
        {/* ---------- stats ---------- */}
        <section className="wrap">
          <div className="stats">
            {stats.map((s) => (
              <div className="stat" key={s.k}>
                <div className="v">{s.v}</div>
                <div className="k" style={{ whiteSpace: "pre-line" }}>{s.k}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- work ---------- */}
        <section className="wrap section" id="work">
          <div className="section-head reveal">
            <div className="eyebrow">Selected work</div>
            <h2 className="section-title">Six questions, and what I did about them.</h2>
            <p className="lede">
              Every project below started as someone&rsquo;s open question. The outcome line is the part that mattered.
            </p>
          </div>

          <div className="cards">
            {projects.map((p, i) => (
              <article className="card reveal" key={p.title} style={hue(i)}>
                <span className="card-tag">{p.tag}</span>
                <h3>{p.title}</h3>
                <ul className="qao">
                  <li><span className="lbl">Question</span><span className="val">{p.question}</span></li>
                  <li><span className="lbl">Approach</span><span className="val">{p.approach}</span></li>
                  <li><span className="lbl">Outcome</span><span className="val">{p.outcome}</span></li>
                </ul>
                <div className="card-stack">{p.stack}</div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- experience + education ---------- */}
        <section className="wrap section" id="experience">
          <div className="split">
            <div>
              <div className="section-head reveal">
                <div className="eyebrow">Experience</div>
                <h2 className="section-title">Where I&rsquo;ve worked</h2>
              </div>
              <ul className="tl reveal">
                {experience.map((e) => (
                  <li className="tl-item" key={e.role + e.org}>
                    <div className="tl-when">{e.when}</div>
                    <div className="tl-role">{e.role}</div>
                    <div className="tl-org">{e.org}</div>
                    <ul className="tl-points">
                      {e.points.map((pt) => <li key={pt}>{pt}</li>)}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="section-head reveal">
                <div className="eyebrow">Education</div>
                <h2 className="section-title">What I studied</h2>
              </div>
              <ul className="tl reveal">
                {education.map((e) => (
                  <li className="tl-item" key={e.role}>
                    <div className="tl-when">{e.when}</div>
                    <div className="tl-role">{e.role}</div>
                    <div className="tl-org">{e.org}</div>
                    <ul className="tl-points">
                      {e.points.map((pt) => <li key={pt}>{pt}</li>)}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------- about ---------- */}
        <section className="wrap section" id="about">
          <div className="split">
            <div className="reveal">
              <div className="eyebrow">About</div>
              <h2 className="section-title">The short version</h2>
            </div>
            <div className="prose reveal">
              {about.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </div>
        </section>

        {/* ---------- toolkit ---------- */}
        <section className="wrap section">
          <div className="section-head reveal">
            <div className="eyebrow">Toolkit</div>
            <h2 className="section-title">What I reach for</h2>
          </div>
          <div className="kit-cols reveal">
            {toolkit.map((g, i) => (
              <div className="kit-group" key={g.name} style={hue(i)}>
                <div className="kit-name">{g.name}</div>
                <div className="chips">
                  {g.items.map((it) => <span className="chip" key={it}>{it}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* ---------- contact ---------- */}
      <section className="contact" id="contact">
        <div className="wrap reveal">
          <div className="eyebrow">Contact</div>
          <h2>{cta.heading}</h2>
          <p className="lede">{cta.sub}</p>
          <div className="actions">
            <a className="btn btn-primary" href={`mailto:${profile.email}`}>{profile.email}</a>
            <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn btn-ghost" href={profile.resume}>Résumé ↓</a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap footer-in">
          <span className="mono">{profile.name} · {profile.location}</span>
          <span className="mono">Built with Next.js</span>
        </div>
      </footer>
    </>
  );
}
