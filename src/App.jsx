import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

import Particles from './reactbits/Particles';
import Noise from './reactbits/Noise';
import TargetCursor from './reactbits/TargetCursor';
import DecryptedText from './reactbits/DecryptedText';
import CountUp from './reactbits/CountUp';
import SpotlightCard from './reactbits/SpotlightCard';
import LogoLoop from './reactbits/LogoLoop';
import GridScan from './reactbits/GridScan';
import Radar from './reactbits/Radar';
import GlitchText from './reactbits/GlitchText';
import Lanyard from './reactbits/Lanyard';

import { GITHUB, TELEGRAM, caretaker, jabberjaw, projects, categories, languages, stats } from './data';
import { ACCENT, INK, MUTED } from './theme';
import { makeBadge } from './badge';

const LayerStack = lazy(() => import('./three/LayerStack'));

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
};

const isTouch = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

function Label({ n, children }) {
  return (
    <div className="label">
      <span className="label__n">[{n}]</span>
      <span className="label__sl">//</span>
      <DecryptedText text={children} animateOn="view" sequential speed={35} encryptedClassName="enc" />
    </div>
  );
}

const Arrow = () => <span aria-hidden>→</span>;

/* ───────────────────────── NAV ───────────────────────── */
function Nav() {
  return (
    <header className="nav">
      <div className="nav__bar">
        <a href="#top" className="nav__logo cursor-target">
          <img src="/media/avatar.png" alt="" /> MRSKELE
        </a>
        <nav className="nav__links">
          <a className="cursor-target" href="#caretaker">CARETAKER</a>
          <a className="cursor-target" href="#jabberjaw">JABBERJAW</a>
          <a className="cursor-target" href="#archivio">ARCHIVIO</a>
          <a className="cursor-target" href="#stack">STACK</a>
        </nav>
        <a className="pill cursor-target" href={GITHUB} target="_blank" rel="noreferrer">
          GITHUB ↗
        </a>
      </div>
    </header>
  );
}

/* ───────────────────────── HERO ───────────────────────── */
function Badge() {
  const [imgs, setImgs] = useState(null);
  useEffect(() => {
    makeBadge().then(setImgs);
  }, []);
  if (!imgs) return null;
  return (
    <Lanyard
      frontImage={imgs.front}
      backImage={imgs.back}
      strapImage={imgs.strap}
      strapColor="#0f0f0f"
      cardColor="#0b0a0a"
      finish="glossy"
      metal="graphite"
      size={0.44}
      strapLength={0.3}
      breeze={0.12}
      damping={0.7}
    />
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__bg">
        <Particles
          particleCount={220}
          particleSpread={12}
          speed={0.06}
          particleColors={[INK, ACCENT, MUTED]}
          connections
          connectionDistance={110}
          particleBaseSize={70}
          sizeRandomness={1.2}
          alphaParticles
          glow={0.4}
          twinkle={0.4}
          depthOfField={0.4}
          hoverEffect="repel"
          clickBurst
        />
      </div>

      <div className="hero__badge">
        <Badge />
      </div>

      <div className="hero__inner">
        <motion.div className="hero__copy" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>
          <div className="prompt">
            <span className="accent">mrskele@github</span>
            <span className="muted">:~$</span> <DecryptedText text="cd ~/portfolio" animateOn="view" sequential speed={60} />
            <span className="caret" />
          </div>
          <h1 className="display">
            IL MIO
            <br />
            <span className="hl">PORTFOLIO</span>
          </h1>
          <p className="lead">
            Appassionato di <b>ethical hacking</b>, con un debole per l’approccio gray hat. Cybersecurity e problem solving: una <b>mod multiplayer</b> scritta da zero,
            un <b>toolkit di network auditing</b> tascabile e strumenti open source per sviluppatori e agenti AI.
          </p>
          <div className="hero__cta">
            <a className="btn btn--solid cursor-target" href="#caretaker">
              VEDI I PROGETTI <Arrow />
            </a>
            <a className="btn cursor-target" href={GITHUB} target="_blank" rel="noreferrer">
              PROFILO GITHUB
            </a>
          </div>
        </motion.div>
      </div>

      <div className="hero__stats">
        {[
          [stats.repos, 'progetti open source', ''],
          [stats.stars, 'stelle su github', '★'],
          [stats.langs, 'linguaggi nei repo', ''],
          [2, 'progetti in evidenza ↓', '']
        ].map(([n, l, suf]) => (
          <div className="stat" key={l}>
            <div className="stat__num">
              <CountUp to={n} duration={1.6} suffix={suf} />
            </div>
            <div className="mono-xs muted">{l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── NOT THE LAST CARETAKER ───────────────────────── */
function TiltVideo() {
  const ref = useRef(null);
  const onMove = e => {
    if (isTouch) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`);
    ref.current.style.setProperty('--ry', `${(x * 14).toFixed(2)}deg`);
    ref.current.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(1)}%`);
    ref.current.style.setProperty('--gy', `${((y + 0.5) * 100).toFixed(1)}%`);
  };
  const reset = () => {
    ref.current.style.setProperty('--rx', '4deg');
    ref.current.style.setProperty('--ry', '-10deg');
  };
  return (
    <div className="tilt" onMouseMove={onMove} onMouseLeave={reset}>
      <div className="tilt__card" ref={ref}>
        <video src="/media/ntlc-hero.mp4" poster="/media/ntlc-hero.jpg" autoPlay muted loop playsInline />
        <div className="tilt__glare" />
        <div className="hud hud--tl mono-xs">
          <span className="dot dot--live" /> 2 GIOCATORI · STESSO MONDO
        </div>
        <div className="hud hud--br mono-xs">GAME {caretaker.gameVersion}</div>
      </div>
      <div className="tilt__layer tilt__layer--1" />
      <div className="tilt__layer tilt__layer--2" />
    </div>
  );
}

function Clip({ k, label }) {
  const v = useRef(null);
  return (
    <a
      className="clip cursor-target"
      href={caretaker.video}
      target="_blank"
      rel="noreferrer"
      data-cursor-label="GUARDA"
      onMouseEnter={() => v.current?.play()}
      onMouseLeave={() => v.current?.pause()}
    >
      <video ref={v} src={`/media/ntlc-${k}.mp4`} poster={`/media/ntlc-${k}.jpg`} muted loop playsInline preload="none" />
      <span className="clip__label mono-xs">▶ {label}</span>
    </a>
  );
}

function Caretaker() {
  return (
    <section className="section" id="caretaker">
      <div className="wrap">
        <Label n="01">in evidenza · mod co-op</Label>
        <div className="feature">
          <motion.div className="feature__copy" {...reveal}>
            <h2 className="h2">
              NOT THE LAST <span className="hl">CARETAKER</span>
            </h2>
            <p className="quote">“You’re not the last anymore.”</p>
            <p className="body">
              Mod <b>multiplayer co-op non ufficiale</b> per <b>The Last Caretaker</b>: gioca la stessa partita con un amico. Hook di gioco in Lua su UE4SS e un
              launcher in C# che controlla che entrambi abbiate la stessa versione della mod e del gioco, e la aggiorna con un clic.
            </p>
            <div className="chips">
              <span className="chip chip--accent">{caretaker.version}</span>
              <span className="chip">2 giocatori</span>
              <span className="chip">{caretaker.stars}★</span>
              {caretaker.langs.map(l => (
                <span className="chip" key={l}>
                  {l}
                </span>
              ))}
            </div>
            <div className="row-links">
              <a className="btn btn--solid cursor-target" href={caretaker.releases} target="_blank" rel="noreferrer">
                SCARICA <Arrow />
              </a>
              <a className="btn cursor-target" href={caretaker.site} target="_blank" rel="noreferrer">
                SITO + VIDEO
              </a>
              <a className="btn btn--ghost cursor-target" href={caretaker.repo} target="_blank" rel="noreferrer">
                REPO ↗
              </a>
            </div>
          </motion.div>
          <motion.div className="feature__visual" {...reveal} transition={{ ...reveal.transition, delay: 0.15 }}>
            <TiltVideo />
          </motion.div>
        </div>

        <div className="setup">
          <motion.div className="setup__head" {...reveal}>
            <h3 className="h3">SETUP IN 4 PASSI</h3>
            <p className="body muted">Fuori dalla stessa Wi-Fi? Con Hamachi o Radmin vi vedete direttamente nel launcher, con Tailscale si usa il codice invito.</p>
          </motion.div>
          <div className="steps">
            {caretaker.steps.map((s, i) => (
              <motion.div className="step" key={s.t} {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }}>
                <span className="step__n">{i + 1}</span>
                <h4>{s.t}</h4>
                <p>{s.d}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="sync">
          <motion.div className="sync__col" {...reveal}>
            <div className="mono-xs accent sync__title">[✓] sincronizzato</div>
            <ul>
              {caretaker.shared.map(s => (
                <li key={s}>
                  <span className="accent">+</span> {s}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div className="sync__col sync__col--dim" {...reveal}>
            <div className="mono-xs muted sync__title">[ ] non ancora</div>
            <ul>
              {caretaker.notYet.map(s => (
                <li key={s}>
                  <span className="muted">–</span> {s}
                </li>
              ))}
            </ul>
            <p className="mono-xs muted fine">Fan-made, non affiliato agli sviluppatori. Serve la propria copia del gioco. Licenza MIT.</p>
          </motion.div>
          <div className="clips">
            {caretaker.clips.map(c => (
              <Clip key={c.k} {...c} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── JABBERJAW ───────────────────────── */
function JabberJaw() {
  const [active, setActive] = useState(0);
  const [step, setStep] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setStep(s => (s + 1) % jabberjaw.flow.length), 2200);
    return () => clearInterval(id);
  }, []);
  return (
    <section className="section section--jj" id="jabberjaw">
      <div className="jj__radar" aria-hidden>
        <Radar color={ACCENT} speed={0.5} ringCount={7} spokeCount={12} targets={5} clutter={0.2} glow={0.6} brightness={0.5} gridOpacity={0.5} mouseInteraction={false} fade={0.4} />
      </div>
      <div className="wrap">
        <Label n="02">in evidenza · hardware hacking</Label>
        <div className="jj">
          <div className="jj__copy">
            <motion.h2 className="h2" {...reveal}>
              JABBER<span className="hl">JAW</span>
            </motion.h2>
            <motion.p className="body" {...reveal}>
              Un travel router <b>GL-AR300M da ~$25</b> trasformato in un toolkit tascabile di <b>network auditing e diagnostica</b>, ispirato allo Shark Jack.
              OpenWrt, <b>POSIX shell puro</b> e vanilla JS: zero framework.
            </motion.p>

            <div className="layers">
              {jabberjaw.layers.map((l, i) => (
                <button
                  key={l.id}
                  className={`layer cursor-target ${active === i ? 'is-active' : ''}`}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => setActive(i)}
                >
                  <span className="layer__head">
                    <span className="layer__n">L{i + 1}</span>
                    <span className="layer__name">{l.name}</span>
                    <span className="layer__meta">{l.meta}</span>
                  </span>
                  <span className="layer__d">{l.d}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="jj__visual">
            <Suspense fallback={null}>
              <LayerStack layers={jabberjaw.layers} active={active} onHover={setActive} />
            </Suspense>
            <div className="jj__hint mono-xs muted">↔ passa sui livelli</div>
          </div>
        </div>

        {/* flusso plug → loot */}
        <motion.div className="flow" {...reveal}>
          <div className="flow__head">
            <h3 className="h3">PLUG &amp; SCAN</h3>
            <p className="body muted">Cosa succede, senza toccare nulla, nel momento in cui il cavo entra nella porta WAN.</p>
          </div>
          <div className="flow__track">
            <div className="flow__line">
              <span className="flow__fill" style={{ width: `${(step / (jabberjaw.flow.length - 1)) * 100}%` }} />
            </div>
            {jabberjaw.flow.map((f, i) => (
              <button key={f.k} className={`flow__node cursor-target ${i <= step ? 'is-done' : ''} ${i === step ? 'is-now' : ''}`} onMouseEnter={() => setStep(i)}>
                <span className="flow__dot" />
                <span className="flow__k">{f.k}</span>
                <span className="flow__t">{f.t}</span>
                <span className="flow__d">{f.d}</span>
              </button>
            ))}
          </div>
        </motion.div>

        <div className="jj__grid">
          <motion.div className="term" {...reveal}>
            <div className="term__bar mono-xs">
              <span className="term__dots">
                <i />
                <i />
                <i />
              </span>
              root@jabberjaw:~# ls /root/payload
            </div>
            <div className="term__body">
              {jabberjaw.payloads.map(([file, name, d]) => (
                <div className="term__row" key={file}>
                  <span className="accent">{file}</span>
                  <span className="term__name">{name}</span>
                  <span className="muted">{d}</span>
                </div>
              ))}
              <div className="term__row term__row--note muted">
                <span>+ payload_custom.sh</span>
                <span>Il tuo modulo</span>
                <span>Script in /root/payload, una riga nella whitelist di loot.sh, una card nel frontend: compare subito nella dashboard.</span>
              </div>
            </div>
          </motion.div>

          <motion.div className="spec" {...reveal}>
            <div className="spec__title mono-xs">scheda tecnica</div>
            <dl>
              {jabberjaw.specs.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="leds">
              {jabberjaw.leds.map(l => (
                <span key={l} className={`led led--${l.toLowerCase()}`}>
                  <i /> LED {l}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="jj__foot">
          <p className="mono-xs muted fine">
            ⚠ Solo per audit autorizzati, diagnostica e scopi educativi. Ispirato alla guida di Samy sulla conversione di un travel router. Licenza {jabberjaw.license}.
          </p>
          <a className="btn btn--solid cursor-target" href={jabberjaw.repo} target="_blank" rel="noreferrer">
            APRI IL REPO <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── ARCHIVIO ───────────────────────── */
function Archive() {
  const [cat, setCat] = useState('all');
  const list = projects.filter(p => cat === 'all' || p.cat === cat);
  return (
    <section className="section" id="archivio">
      <div className="wrap">
        <Label n="03">archivio</Label>
        <div className="archive__head">
          <motion.h2 className="h2" {...reveal}>
            ALTRI <span className="hl">REPO</span>
          </motion.h2>
          <div className="filters">
            {categories.map(c => (
              <button key={c.id} className={`tab cursor-target ${cat === c.id ? 'is-active' : ''}`} onClick={() => setCat(c.id)}>
                {c.label}
              </button>
            ))}
          </div>
        </div>
        <motion.div className="grid" layout>
          {list.map((p, i) => (
            <motion.a
              layout
              key={p.name}
              href={`${GITHUB}/${p.name}`}
              target="_blank"
              rel="noreferrer"
              className="grid__item cursor-target"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
            >
              <SpotlightCard className="card" spotlightColor={ACCENT} intensity={0.18} borderGlow={0.8} spotlightSize={260}>
                <div className="card__top mono-xs">
                  <span>{p.lang}</span>
                  <span className="muted">{p.stars}★</span>
                </div>
                <h3 className="card__title">{p.name}</h3>
                <p className="card__desc">{p.desc}</p>
                <div className="card__tags">
                  {p.tags.map(t => (
                    <span key={t} className="mono-xs">
                      #{t}
                    </span>
                  ))}
                </div>
                <span className="card__go mono-xs">repo ↗</span>
              </SpotlightCard>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────────────────── STACK ───────────────────────── */
function Stack() {
  const logos = languages.map(l => ({ node: <span className="lang">{l}</span>, title: l }));
  return (
    <section className="section section--stack" id="stack">
      <div className="wrap">
        <Label n="04">stack</Label>
        <motion.p className="body stack__lead" {...reveal}>
          Dal <b>Lua</b> iniettato in Unreal Engine al <b>Rust</b> per le GPU AMD, dal <b>POSIX shell</b> su un router da 16&nbsp;MB al <b>TypeScript</b> per Electron,
          VS Code e server MCP.
        </motion.p>
      </div>
      <div className="stack__loop">
        <LogoLoop logos={logos} speed={60} gap={56} logoHeight={44} fadeOut ariaLabel="Linguaggi" />
      </div>
      <div className="stack__loop">
        <LogoLoop logos={[...logos].reverse()} speed={45} direction="right" gap={56} logoHeight={44} fadeOut ariaLabel="Linguaggi" />
      </div>
    </section>
  );
}

/* ───────────────────────── CONTATTI ───────────────────────── */
function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden>
      <path fill="currentColor" d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.6-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.1 1.8 11.6c-1-.3-1-1 .2-1.5L20.5 3c.9-.3 1.6.2 1.4 1.3z" />
    </svg>
  );
}

function Contact() {
  return (
    <section className="contact" id="contatti">
      <div className="contact__bg">
        <GridScan linesColor="#2a2f1c" scanColor={ACCENT} cells={10} depth={3} glow={0.45} reflection={0.25} scanDuration={3} scanDelay={2} parallax={0.6} />
      </div>
      <div className="contact__inner">
        <Label n="05">contatti</Label>
        <h2 className="display display--contact">
          <GlitchText speed={0.6} enableShadows shadowColors={[ACCENT, INK]} intensity={0.35} trigger="hover">
            MRSKELE
          </GlitchText>
        </h2>
        <p className="body">Issue, fork e PR su GitHub. Per tutto il resto, scrivimi su Telegram.</p>
        <div className="contact__links">
          <a className="btn btn--solid btn--big cursor-target" href={GITHUB} target="_blank" rel="noreferrer">
            GITHUB.COM/MRSKELEE ↗
          </a>
          <a className="tg cursor-target" href={TELEGRAM} target="_blank" rel="noreferrer">
            <TelegramIcon /> @MrSkele11
          </a>
        </div>
      </div>
      <footer className="footer mono-xs muted">
        <span>© {new Date().getFullYear()} MRSKELE</span>
        <span className="footer__links">
          <a className="cursor-target" href={GITHUB} target="_blank" rel="noreferrer">
            GITHUB
          </a>
          <a className="cursor-target" href={TELEGRAM} target="_blank" rel="noreferrer">
            TELEGRAM @MRSKELE11
          </a>
        </span>
        <a className="cursor-target" href="#top">
          TORNA SU ↑
        </a>
      </footer>
    </section>
  );
}

export default function App() {
  return (
    <>
      {!isTouch && (
        <TargetCursor
          cursorColor={INK}
          cursorColorOnTarget={ACCENT}
          spinDuration={3}
          blendMode="normal"
          size={30}
          idleSize={4}
          hideIdleCorners
          dotSize={6}
          cornerSize={10}
          thickness={2}
        />
      )}
      <Noise opacity={0.05} fixed />
      <Nav />
      <main>
        <Hero />
        <Caretaker />
        <JabberJaw />
        <Archive />
        <Stack />
        <Contact />
      </main>
    </>
  );
}
