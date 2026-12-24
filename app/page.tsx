import Image from "next/image";
import {
  Bot, CalendarCheck, BarChart3, FileText, MessageCircle, Radar, Route, ScanLine, ShieldCheck, ShoppingCart, Trash2, Wallet,
} from "lucide-react";
import ContactForm from "@/components/site/ContactForm";
import LoopVideo from "@/components/site/LoopVideo";
import ScanCompare from "@/components/site/ScanCompare";
import Signature from "@/components/site/Signature";
import TestTrack from "@/components/site/TestTrack";
import { BUILDS, EMAIL, LINKS, PLACES, SKILLS, WORK } from "@/lib/profile";
import { resumeLink } from "@/lib/resume";

const ICONS: Record<string, typeof Bot> = {
  file: FileText, chat: Bot, phone: MessageCircle, scan: ScanLine, route: Route, radar: Radar,
  bin: Trash2, shield: ShieldCheck, calendar: CalendarCheck, wallet: Wallet, cart: ShoppingCart, chart: BarChart3,
};
const REPOS = "https://github.com/BraWler66";

export default function Home() {
  return (
    <>
      <a className="skip" href="#work">Skip to work</a>
      <div className="hero" id="top">
        <header className="nav">
          <a className="nav-name" href="#top" aria-label="Babar Ali, back to top"><Signature /></a>
          <nav aria-label="Main">
            <a href="#work">Work</a>
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>
        <section className="hero-body">
          <div className="hero-text">
            <h1>I build AI products, from the model to the app.</h1>
            <p>
              I’m Babar Ali, an AI engineer in Islamabad. This little car is AI too: it’s learning to drive right
              now, in your browser.
            </p>
            <div className="hero-actions">
              <a className="button" {...resumeLink}>Download résumé</a>
              <a className="button button-line" href="#work">See my work</a>
            </div>
          </div>
          <TestTrack />
        </section>
      </div>

      <main>
        <section className="work" id="work">
          <div className="work-head">
            <h2>What I build at Neural Lines</h2>
            <p>AI Engineer, July 2025 to now. The products are under NDA, so here is what they do, without names.</p>
          </div>
          <ul className="board">
            {WORK.map((w) => (
              <li key={w.name}>
                <h3>{w.name}</h3>
                <p className="board-fact">{w.fact}</p>
                <p className="board-route">
                  <span>{w.from}</span>
                  <svg viewBox="0 0 24 24" aria-label="becomes" role="img"><path d="M3 12h17M13 5l7 7-7 7" /></svg>
                  <span>{w.to}</span>
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="projects" id="projects">
          <h2>Three projects you can look inside</h2>

          <article className="project">
            <figure>
              <LoopVideo src="/work/vr.mp4" poster="/work/vr-room.webp" width={1280} height={720} aria-label="The Lumora launch video, 57 seconds: the guide listens, visits a shore, a lake and a forest, then shows the models behind it">
                <track kind="captions" src="/work/vr.vtt" srcLang="en" label="English" />
              </LoopVideo>
            </figure>
            <div className="project-text">
              <div>
                <h3>Lumora, an AI guide you talk to in VR</h3>
                <p className="quiet">Final-year project, team of two, 2025 to 2026</p>
              </div>
              <div>
                <p>
                  You sit down in a house by the sea and say what is on your mind. Whisper hears you, a fine-tuned
                  Mistral 7B replies, BERT names the feeling and T5 looks for the cause. That decides which of three
                  places you visit.
                </p>
                <dl className="facts">
                  <div><dt>AI models that run on a single PC, no cloud AI needed</dt><dd>6</dd></div>
                  <div><dt>emotion and topic tags the BERT model was fine-tuned on</dt><dd>55</dd></div>
                  <div><dt>mean error on a 0 to 10 feedback score, 312 test samples</dt><dd>0.79</dd></div>
                </dl>
                <p className="tools">Unity, Meta Quest 3, FastAPI, Whisper, LoRA, BERT, T5, Kokoro</p>
              </div>
            </div>
            <ul className="places">
              {PLACES.map(({ image, name, text }) => (
                <li key={image}>
                  <Image src={`/work/${image}.webp`} alt="" width={900} height={506} sizes="(max-width: 700px) 100vw, 400px" />
                  <h4>{name}</h4>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
            <p className="quiet project-note">Research prototype, not a medical device.</p>
          </article>

          <article className="project project-split">
            <ScanCompare />
            <div>
              <h3>Models that read medical scans</h3>
              <p className="quiet">Computer vision, team project, 2023 to 2024</p>
              <p>
                Drag across the scan to see what the model sees. One Streamlit app runs three YOLOv8 models. A separate
                ResNet50 grades knee arthritis from X-rays on the five-level Kellgren-Lawrence scale.
              </p>
              <p className="quiet">Student research, not a diagnostic tool.</p>
              <p className="tools">YOLOv8, ResNet50, OpenCV, Streamlit</p>
              <p className="project-links">
                <a href={`${REPOS}/YOLOv8_Medical_Imaging`}>Scan models on GitHub</a>
                <a href={`${REPOS}/Knee-Osteoarthritis-Grading-Using-X-ray-Images-ResNet-`}>Knee grading on GitHub</a>
              </p>
            </div>
          </article>

          <article className="project project-split project-flip">
            <figure>
              <LoopVideo src="/work/carla.mp4" poster="/work/carla.webp" width={600} height={326} aria-label="A car driving itself along a road in the CARLA simulator" />
            </figure>
            <div>
              <h3>The bigger version of that little car</h3>
              <p className="quiet">Reinforcement learning, team of two, 2024</p>
              <p>
                The car at the top senses five distances. This one works from raw 640×480 camera frames in the CARLA
                simulator: a deep Q-network learns to steer, losing points for collisions and for crawling along.
              </p>
              <p className="tools">Python, TensorFlow, Xception, OpenCV, CARLA</p>
              <p className="project-links">
                <a href={`${REPOS}/Autonomous-Driving-using-Reinforcement-Learning`}>Driving agent on GitHub</a>
              </p>
            </div>
          </article>
        </section>

        <section className="builds" id="more">
          <h2>More things I’ve built</h2>
          <ul>
            {BUILDS.map((b) => {
              const Icon = ICONS[b.icon];
              return (
                <li key={b.name}>
                  <span className="diamond"><Icon aria-hidden="true" /></span>
                  <h3>{b.name}</h3>
                  <p>{b.text}</p>
                  <p className="tools">{b.tools}</p>
                  {b.repo && <a href={`${REPOS}/${b.repo}`} aria-label={`${b.name} code on GitHub`}>Code on GitHub</a>}
                </li>
              );
            })}
          </ul>
        </section>

        <section className="about" id="about">
          <div className="about-photo">
            <Image src="/work/babar.webp" alt="Babar Ali" width={1047} height={1184} sizes="(max-width: 900px) 100vw, 560px" />
          </div>
          <div className="about-text">
            <h2>Model, API, app. I like owning all three.</h2>
            <p>
              Most of my work sits between a language model and the person using it: finding the right source, checking
              the answer, and putting it in an extension, a phone app or a chat they already have open.
            </p>
            <p>I studied Artificial Intelligence at Bahria University, Islamabad (2022 to 2026).</p>
            <dl className="skills">
              {SKILLS.map(([area, list]) => (
                <div key={area}><dt>{area}</dt><dd>{list}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section className="contact" id="contact">
          <div>
            <h2>Tell me what you’re building</h2>
            <p className="contact-lead">
              {EMAIL ? <a href={`mailto:${EMAIL}`}>{EMAIL}</a> : "The form comes straight to my inbox. Or find me here:"}
            </p>
            <ul>
              {LINKS.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}
              <li><a {...resumeLink}>Résumé (PDF)</a></li>
            </ul>
          </div>
          <ContactForm />
        </section>
      </main>
      <footer className="foot"><p>© 2026 Babar Ali</p><a href="#top">Back to the track</a></footer>
    </>
  );
}
