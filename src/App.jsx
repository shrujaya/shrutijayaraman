import { useMemo, useState } from 'react';
import {
  profile, facts, skillGroups, now, roles, education, publications, projects, writingNote, showWriting, nav,
  contact,
} from './content';
import {
  useTilt, useCursorGlow, useReveal, useScrollSpy, useGlitchLabel, useDeferredImages,
} from './effects';
import { Pixel } from './pixel';

const RESUME_IDLE = 'résumé ↗';
const RESUME_HOVER = 'hire me ↗';

// Placement and timing live in CSS (.sparkle:nth-child); this is just the count.
const SPARKLES = [0, 1, 2, 3, 4, 5, 6, 7];

const GLOW_BLOBS = [
  { size: 520, alpha: 0.62, blur: 74, dur: 17, delay: 0 },
  { size: 380, alpha: 0.55, blur: 58, dur: 13, delay: -4 },
  // The smallest blob trails the cursor most closely, so it gets the softest
  // edge to keep it from reading as a hot spot.
  { size: 260, alpha: 0.42, blur: 50, dur: 21, delay: -9 },
  { size: 700, alpha: 0.32, blur: 100, dur: 27, delay: -13 },
];

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 84;
  window.scrollTo({ top: id === 'home' ? 0 : top, behavior: 'smooth' });
}

function SectionHead({ icon, kicker, title, accent, meta }) {
  return (
    <div className="section-head">
      <div className="section-head-grid">
        <div className="section-icon"><Pixel sprite={icon} scale={2} /></div>
        <div>
          <div className="section-kicker">{kicker}</div>
          <h1 className="section-title">
            {title} <em>{accent}</em>
          </h1>
          {meta ? <div className="mono-note" style={{ marginTop: 14 }}>{meta}</div> : null}
        </div>
      </div>
    </div>
  );
}


function GithubMark() {
  return (
    <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38
           0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13
           -.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66
           .07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15
           -.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27
           1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95
           .29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
      />
    </svg>
  );
}

// A now entry is a plain string, or parts where an object becomes a link.
function NowItem({ item }) {
  if (typeof item === 'string') return item;
  return item.map((part, i) => (
    typeof part === 'string' ? part : (
      // eslint-disable-next-line react/no-array-index-key
      <a key={i} href={part.href} target="_blank" rel="noreferrer">{part.text}</a>
    )
  ));
}

function Tags({ items }) {
  return (
    <div className="tag-row">
      {items.map((tag) => <span className="pill" key={tag}>{tag}</span>)}
    </div>
  );
}

export default function App() {
  const [flipped, setFlipped] = useState(false);
  const [extraImages, loadExtraImages] = useDeferredImages();
  const sectionIds = useMemo(() => nav.map((n) => n.id), []);
  const { active, pin } = useScrollSpy(sectionIds);
  const resume = useGlitchLabel(RESUME_IDLE);

  useCursorGlow();
  useReveal();
  useTilt();

  return (
    <div className="page">
      <div aria-hidden="true" className="grain" />
      <div aria-hidden="true" className="hatch" />

      <div id="cursor-glow">
        {GLOW_BLOBS.map((b) => (
          <div
            key={b.size}
            className="glow-blob"
            style={{
              width: b.size,
              height: b.size,
              margin: `${-b.size / 2}px 0 0 ${-b.size / 2}px`,
              background: `radial-gradient(closest-side, color-mix(in srgb, var(--glow) ${Math.round(b.alpha * 100)}%, transparent) 0%, color-mix(in srgb, var(--glow) ${Math.round(b.alpha * 40)}%, transparent) 40%, transparent 82%)`,
              filter: `blur(${b.blur}px)`,
              animation: `glowmorph ${b.dur}s ease-in-out ${b.delay}s infinite`,
            }}
          />
        ))}
      </div>

      <header className="site-header">
        <div className="header-inner">
          <div className="brand">
            <Pixel sprite="star" scale={1} className="brand-star" />
            <span className="brand-name">{profile.brand}</span>
          </div>
          <nav className="site-nav">
            {nav.map((item) => (
              <button
                type="button"
                key={item.id}
                className="nav-link"
                onClick={() => {
                  pin(item.id);
                  scrollToSection(item.id);
                }}
              >
                {item.label}
                {active === item.id ? <span className="nav-underline" /> : null}
              </button>
            ))}
            <a
              id="resume-btn"
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => resume.glitchTo(RESUME_HOVER)}
              onMouseLeave={() => resume.reset()}
            >
              <span ref={resume.ref}>{RESUME_IDLE}</span>
            </a>
          </nav>
        </div>
        <div aria-hidden="true" className="progress-track">
          <div id="scroll-progress" />
        </div>
      </header>

      <main>
        {/* ── about ─────────────────────────────────────────── */}
        <section id="home">
          <div className="hero">
            <div>
              <div className="status">
                <span className="status-dot" />
                {profile.status}
              </div>
              <h1>{profile.name}</h1>
              <p className="hero-bio">{profile.bio}</p>
              <div className="hero-links">
                <a className="btn btn-solid" href={`mailto:${profile.email}`}>email</a>
                <a className="btn btn-ghost" href={profile.links.github} target="_blank" rel="noreferrer">github</a>
                <a className="btn btn-ghost" href={profile.links.linkedin} target="_blank" rel="noreferrer">linkedin</a>
                {showWriting ? (
                  <a className="btn btn-ghost" href={profile.links.medium} target="_blank" rel="noreferrer">medium</a>
                ) : null}
              </div>
            </div>
            <div>
              <div className={`portrait-wrap${flipped ? ' is-flipped' : ''}`}>
                <button
                  type="button"
                  className="flip-card"
                  aria-pressed={flipped}
                  aria-label={flipped ? 'Flip back to the pixel avatar' : 'Flip the card to see a photo of me'}
                  onClick={() => {
                    loadExtraImages();
                    setFlipped((f) => !f);
                  }}
                  onPointerEnter={loadExtraImages}
                  onFocus={loadExtraImages}
                >
                  <span className="flip-inner">
                    <span className="portrait flip-face flip-front">
                      <img src={profile.photo} alt="" />
                      {profile.photoWink && extraImages ? (
                        <img className="avatar-wink" src={profile.photoWink} alt="" />
                      ) : null}
                      <span className="sparkles" aria-hidden="true">
                        {SPARKLES.map((s) => <span className="sparkle" key={s} />)}
                      </span>
                    </span>
                    <span className="portrait flip-face flip-back">
                      {profile.photoReal ? (
                        extraImages ? (
                          <img className="photo-real" src={profile.photoReal} alt={profile.name} />
                        ) : null
                      ) : (
                        <span className="photo-soon">
                          <span className="photo-soon-face">:)</span>
                          <span className="portrait-label">photo coming soon</span>
                        </span>
                      )}
                    </span>
                  </span>
                </button>
                <span className="reveal-hint" aria-hidden="true">
                  <span className="reveal-text">
                    {flipped ? <>back to<br />pixel me!!</> : <>click for<br />face reveal!!</>}
                  </span>
                  {/* Curl arrow from Shruti's sketch: one smooth pen stroke
                      with an egg-shaped loop and a slightly lopsided head,
                      tilted to lean the same way as the note. */}
                  <svg className="reveal-arrow" viewBox="0 0 64 46" width="51" height="37">
                    <g className="reveal-arrow-halo">
                      <path d="M62 37.8 C50 38.8 38 38.8 27 39.4 C12.5 40.2 3 34.8 4.3 26 C5.6 17.4 14 11.6 24.6 11.2 C29.2 11 32.4 10.9 35.8 9.6" />
                      <path d="M28 3.8 C30.9 5.6 33.3 7.4 36 9.5 C33 11.5 30.4 13.9 28.4 17.2" />
                    </g>
                    <path d="M62 37.8 C50 38.8 38 38.8 27 39.4 C12.5 40.2 3 34.8 4.3 26 C5.6 17.4 14 11.6 24.6 11.2 C29.2 11 32.4 10.9 35.8 9.6" />
                    <path d="M28 3.8 C30.9 5.6 33.3 7.4 36 9.5 C33 11.5 30.4 13.9 28.4 17.2" />
                  </svg>
                </span>
              </div>
              <div className="portrait-meta">
                <span>{profile.location}</span>
                <span>{profile.year}</span>
              </div>
            </div>
          </div>

          <div className="fact-row">
            {facts.map((fact) => (
              <div className="fact tilt glass" key={fact.label}>
                {fact.badge ? (
                  <span className="fact-badge">
                    <Pixel sprite={fact.badge} scale={1} className="block-m" />
                    {fact.badgeNote ? (
                      <span className="badge-note" aria-hidden="true">{fact.badgeNote}</span>
                    ) : null}
                  </span>
                ) : null}
                <div className="eyebrow">{fact.label}</div>
                <p>
                  {fact.href
                    ? <a className="fact-link" href={fact.href}>{fact.text}</a>
                    : fact.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── now ───────────────────────────────────────────── */}
        <section id="now">
          <SectionHead
            icon="clock"
            kicker="now"
            title="What I'm up to"
            accent="right now"
            meta={now.updated}
          />
          <ul className="now-list">
            {now.items.map((item) => (
              <li className="now-item tilt" key={typeof item === 'string' ? item : item[0]}>
                <span className="now-arrow"><Pixel sprite="arrow" scale={1} /></span>
                <span className="now-text"><NowItem item={item} /></span>
              </li>
            ))}
          </ul>
        </section>

        {/* ── experience ────────────────────────────────────── */}
        <section id="experience">
          <SectionHead icon="briefcase" kicker="experience & education" title="Where I've" accent="been" />

          <div style={{ padding: '18px 0 0' }}>
            {roles.map((role) => (
              <div className="role tilt glass" key={role.org}>
                <div className="role-dates">{role.dates}</div>
                <div>
                  <h3>
                    {role.org}
                    {role.note ? <span className="role-note"> ({role.note})</span> : null}
                  </h3>
                  <div className="role-loc">{role.location}</div>
                </div>
                <div className={role.positions.length > 1 ? 'timeline' : undefined}>
                  {role.positions.map((post) => (
                    <div className="position" key={post.at || post.title}>
                      <div className="position-title">
                        {post.title}
                        {post.at ? (
                          <span className="position-at">
                            {', '}
                            {post.atHref
                              ? <a href={post.atHref} target="_blank" rel="noreferrer">{post.at}</a>
                              : post.at}
                          </span>
                        ) : null}
                      </div>
                      {post.dates ? <div className="position-dates">{post.dates}</div> : null}
                      {post.impact ? <p className="position-impact">{post.impact}</p> : null}
                      {post.tags.length ? <Tags items={post.tags} /> : null}
                      {post.details?.length ? (
                        <details className="position-more">
                          <summary>read more</summary>
                          <ul className="position-details">
                            {post.details.map((line) => <li key={line}>{line}</li>)}
                          </ul>
                        </details>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{ padding: '18px 0 0' }}>
            <div className="sub-label">education</div>
            {education.map((edu) => (
              <div className="edu tilt glass" key={edu.school}>
                <div className="edu-dates">{edu.dates}</div>
                <div>
                  <h3>
                    {edu.degree}
                    {edu.gpa ? <span className="edu-gpa"> (GPA {edu.gpa}/{edu.gpaScale})</span> : null}
                  </h3>
                  <div className="edu-school">{edu.school}</div>
                  {edu.courses.length ? <Tags items={edu.courses} /> : null}
                </div>
                <div className="edu-loc">{edu.location}</div>
              </div>
            ))}
          </div>

        </section>

        {/* ── research ──────────────────────────────────────── */}
        <section id="research">
          <SectionHead icon="paper" kicker="research" title="Where my curiosity" accent="took me" />
          <div style={{ padding: '18px 0 0' }}>
            {publications.map((pub) => (
              <div className="pub tilt glass" key={pub.title}>
                <div className="edu-dates">{pub.year}</div>
                <div>
                  <h3>
                    {pub.url
                      ? <a href={pub.url} target="_blank" rel="noreferrer">{pub.title}</a>
                      : pub.title}
                  </h3>
                  <div className="pub-authors">
                    {pub.authors.map((name, i) => (
                      <span key={name}>
                        {i ? ', ' : ''}
                        {name === pub.self ? <strong>{name}</strong> : name}
                      </span>
                    ))}
                    {pub.authorsNote ? <span className="pub-note"> {pub.authorsNote}</span> : null}
                  </div>
                </div>
                <div className="pub-venue">{pub.status || pub.venue}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── projects ──────────────────────────────────────── */}
        <section id="projects">
          <SectionHead icon="terminal" kicker="projects & skills" title="Things I've" accent="built" />
          <div className="project-grid">
            {projects.map((p) => (
              <div className="project tilt glass" key={p.num}>
                <div className="project-meta">
                  <div className="project-icon"><Pixel sprite={p.icon} scale={1} /></div>
                  <div className="project-meta-right">
                    {p.award ? (
                      <span className="award-badge">
                        <Pixel sprite="trophy" scale={1} />
                        {p.award}
                      </span>
                    ) : null}
                    <div className="project-year">{p.year}</div>
                  </div>
                </div>
                <div className="project-title-row">
                  <h3>{p.title}</h3>
                  <span className="project-links">
                    <a
                      className="repo-link"
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${p.title} on GitHub`}
                      title={`${p.title} on GitHub`}
                    >
                      <GithubMark />
                    </a>
                  </span>
                </div>
                <p>{p.blurb}</p>
                {p.result ? <div className="project-result">{p.result}</div> : null}
                <Tags items={p.tags} />
                {p.how?.length || p.demo ? (
                  // The card's foot: the "how it works" toggle, with the demo
                  // link at the right end of its line so it's the last thing
                  // you see in the card.
                  <div className="project-bottom">
                    {p.how?.length ? (
                      <details className="project-more">
                        <summary>how it works</summary>
                        <ol>
                          {p.how.map((line) => <li key={line}>{line}</li>)}
                        </ol>
                        {p.owned ? (
                          <p className="project-owned"><span>my part</span>{p.owned}</p>
                        ) : null}
                      </details>
                    ) : null}
                    {p.demo ? (
                      <a className="demo-link" href={p.demo} target="_blank" rel="noreferrer">
                        live demo ↗
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            ))}
          </div>

          <div style={{ padding: '22px 0 0' }}>
            <div className="sub-label">what I build with</div>
            {skillGroups.map((group) => (
              <div className="skill-group tilt" key={group.name}>
                <div className="skill-group-name">{group.name}</div>
                <div className="skill-items">
                  {group.items.map((item) => <span className="chip" key={item}>{item}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── writing ───────────────────────────────────────── */}
        {showWriting ? (
          <section id="blog">
            <p className="empty-state">
              <span className="empty-state-icon" aria-hidden="true">✳</span>
              {writingNote}
            </p>
          </section>
        ) : null}

        {/* ── contact ───────────────────────────────────────── */}
        <section id="contact">
          <SectionHead icon="mail" kicker={contact.kicker} title={contact.title} accent={contact.accent} />
          <div className="contact-body">
            <p className="contact-text">{contact.text}</p>
            <div className="contact-links">
              <a className="btn btn-solid" href={`mailto:${profile.email}`}>email</a>
              <a className="btn btn-ghost" href={profile.links.linkedin} target="_blank" rel="noreferrer">linkedin</a>
              <a className="btn btn-ghost" href={profile.resumeUrl} target="_blank" rel="noreferrer">résumé ↗</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-credit">
            <span>Built with <span className="footer-heart">♥</span> and agents</span>
            <span className="footer-copy">© {profile.year}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
