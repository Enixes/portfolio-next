import Image from "next/image";
import Link from "next/link";
import { cv } from "@/data/cv";
import { profileMilestones } from "@/data/profile-timeline";
import { tailCachePublication } from "@/data/tailcache";
import { ProfilePaper, ProfilePhoto } from "./ProfilePaper";
import { BoardEndCue } from "./BoardEndCue";
import { TailCacheSketch } from "./TailCacheSketch";
import "./academic-profile.css";

export function AcademicProfile({ embedded = false }: { embedded?: boolean }) {
  const journey = embedded ? "#journey" : "/#journey";
  const Name = embedded ? "h2" : "h1";
  return (
    <ProfilePaper>
      <div className="academic-sheet" id="profile-top" tabIndex={-1}>
        <header>
          <figure className="profile-portrait">
            <Image src="/profile/asu-portrait-cutout.png" alt="" width={176} height={176}
              sizes="(max-width: 740px) 95px, 176px" loading="eager" />
            <figcaption>Asu Singh · Noida, India</figcaption>
            <svg viewBox="0 0 64 60" aria-hidden="true">
              <path pathLength="1" d="M8 26 14 5 M22 33 44 12 M30 47 56 41" />
            </svg>
          </figure>
          <div>
            <span className="academic-meta">Case board / 00 · Profile</span>
            <Name className="profile-name">{cv.name}</Name>
            <p>I’m a senior software engineer at ION Group with six years of experience building trading systems. I research Java cache performance and machine learning for medical imaging.</p>
            <div className="profile-actions">
              <a className="journey-start" href={journey}>
                <svg viewBox="0 0 64 30" aria-hidden="true">
                  <path pathLength="1" d="M4 21C16 22 12 4 27 7S39 33 59 9" />
                  <circle cx="5" cy="21" r="3" /><circle cx="27" cy="7" r="3" /><circle cx="45" cy="21" r="3" />
                  <path d="m49 10 11-3-1 11" />
                </svg>
                Watch Journey
              </a>
              <address className="academic-links">
                <a href={`mailto:${cv.email}`}>Email</a>
                <a href={cv.resumeUrl}>Résumé</a>
                <a href="https://orcid.org/0000-0001-6791-522X">ORCID</a>
                <a href={cv.github}>GitHub</a>
                <a href={cv.linkedin}>LinkedIn</a>
              </address>
            </div>
          </div>
        </header>
        <nav aria-label="Academic sections" className="academic-index">
          <a href="#research">Research</a>
          <a href="#experience">Education &amp; experience</a>
          <a href="#awards">Awards</a>
          <a href="#skills">Skills</a>
          <a href="#activities">Activities</a>
        </nav>
        <div className="academic-spread" id="research" tabIndex={-1}>
          <aside>
            <h2>Current research question</h2>
            <p>When write patterns change, can a Java cache move entries on or off the heap fast enough to meet its latency target?</p>
            <TailCacheSketch />
            <div className="academic-links">{embedded ? <a href="#blog-board">Read my field notes ↗</a> : <Link href="/field-notes">Read my field notes ↗</Link>}</div>
          </aside>
          <section>
            <h2>Publications &amp; preprints</h2>
            <article>
              <div className="academic-meta">2026 · Preprint · {tailCachePublication.nextStep}</div>
              <h3><a href={tailCachePublication.preprintUrl}>TailCache: When does off-heap caching improve Java tail latency?</a></h3>
              <p>In my Java 21 benchmark, Caffeine had lower p99.9 response latency when writes targeted 2,048 keys. Chronicle Map was faster when writes spanned all 32,768 keys. I reproduced the reversal on two machines with 4 KiB values, 5% writes and 50,000 requests per second.</p>
              <div className="academic-links">
                <a href={tailCachePublication.preprintUrl}>Zenodo ↗</a>
                <a href="https://github.com/Enixes/TailCache">Code &amp; data ↗</a>
                <Link href="/field-notes/tailcache/where-the-writes-land">Experiment notes ↗</Link>
              </div>
            </article>
            <article>
              <div className="academic-meta">Peer reviewed · First author</div>
              <h3><a href="https://doi.org/10.1007/s12559-021-09848-3">COVID-19 Infection Detection from Chest X-Ray Images Using Hybrid Social Group Optimization and Support Vector Classifier</a></h3>
              <p className="academic-citation">A. K. Singh, A. Kumar, M. Mahmud, M. S. Kaiser &amp; A. Kishore. <cite>Cognitive Computation</cite> 16, 1765–1777 (2024). Published online 4 March 2021.</p>
              <p>When the search for useful X-ray features stalled, I added a mutation step to Social Group Optimization. This helped the algorithm explore new feature sets for a support vector classifier.</p>
              <div className="academic-links">
                <a href="https://doi.org/10.1007/s12559-021-09848-3">Springer ↗</a>
                <a href="https://github.com/Enixes/Hybrid-Social-Group-Optimization-algorithm">Code ↗</a>
              </div>
            </article>
          </section>
        </div>
        <section className="academic-history" id="experience" tabIndex={-1}>
          <h2>Education &amp; experience</h2>
          <ol>
            {profileMilestones.map(({ id, academic }) => academic && (
              <li key={id}>
                <span className="academic-meta">{academic.dates}</span>
                <div>
                  <h3>{academic.title}</h3>
                  <p>{academic.summary}</p>
                  {academic.highlights && (
                    <ul>{academic.highlights.map(item => <li key={item}>{item}</li>)}</ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section id="awards" tabIndex={-1}>
          <h2>Awards &amp; distinctions</h2>
          <div className="academic-awards">
            <dl>
              {cv.recognition.map(({ title, detail }) => (
                <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>
              ))}
            </dl>
            <div className="academic-photos">
              {profileMilestones.map(({ id, preview }) => preview && ["recognition", "football", "ionathon"].includes(id) && (
                <ProfilePhoto key={id} {...preview} />
              ))}
            </div>
          </div>
        </section>
        <div className="academic-spread academic-closing">
          <section id="skills" tabIndex={-1}>
            <h2>Technical skills</h2>
            <dl>
              {cv.academicSkills.map(({ category, items }) => (
                <div key={category}><dt>{category}</dt><dd>{items.map(item => <span key={item}>{item}</span>)}</dd></div>
              ))}
            </dl>
          </section>
          <section id="activities" tabIndex={-1}>
            <h2>Activities</h2>
            <article>
              <h3>ION Football Community</h3>
              <p>I co-founded a Friday football group for colleagues across departments. I managed pitch bookings and finances as the group grew to over 230 members in 18 months.</p>
            </article>
            <article>
              <h3>Competitive programming</h3>
              <p>I reached Specialist on Codeforces and competed in the International Collegiate Programming Contest (ICPC) during my B.Tech.</p>
            </article>
          </section>
        </div>
        <footer className="academic-links">
          <a href={journey}>Watch Journey ↗</a>
          <a href="#profile-top">Back to top ↑</a>
        </footer>
      </div>
      {embedded && <BoardEndCue from="profile" />}
    </ProfilePaper>
  );
}
