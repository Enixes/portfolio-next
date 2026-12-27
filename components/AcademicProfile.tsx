import Link from "next/link";
import Image from "next/image";
import { cv } from "@/data/cv";
import { tailCachePublication } from "@/data/tailcache";
import { profileMilestones } from "@/data/profile-timeline";
import "./academic-profile.css";

export function AcademicProfile({ embedded = false }: { embedded?: boolean }) {
  const Name = embedded ? "h2" : "h1";
  const Section = embedded ? "h3" : "h2";
  const Title = embedded ? "h4" : "h3";

  return (
    <div className={embedded ? "academic-profile profile-board" : "academic-profile profile-page"}>
      <div className="academic-sheet">
        <nav aria-label="Profile navigation">
          <Link href={embedded ? "/profile" : "/"}>{embedded ? "Standalone profile ↗" : "← Portfolio"}</Link>
          <Link href="/field-notes">Field notes</Link>
        </nav>
        <div className="academic-columns">
          <header>
            <Image src="/profile/asu-portrait-cutout.png" alt="" width={200} height={200}
              sizes="(max-width: 720px) 96px, 200px" loading={embedded ? "lazy" : "eager"} />
            <div>
              <Name id="profile-board-story-title">{cv.name}</Name>
              <p>{cv.role}<br />ION Group · Noida, India</p>
            </div>
            <address>
              <a href={`mailto:${cv.email}`}>{cv.email}</a>
              <a href={cv.resumeUrl}>Résumé</a>
              <a href="https://orcid.org/0000-0001-6791-522X">ORCID</a>
              <a href={cv.github}>GitHub</a>
              <a href={cv.linkedin}>LinkedIn</a>
            </address>
          </header>
          <div className="academic-body">
            <section>
              <Section>Research interests</Section>
              <p>I build trading systems at ION and study how memory management affects tail latency in Java. My interest in caching began when my team built an off-heap cache to share data across processes.</p>
              <p>I’m now asking how quickly a cache can move entries between on-heap and off-heap storage as write patterns change. Can it adapt fast enough to reduce the number of requests that miss a latency target?</p>
            </section>
            <section>
              <Section>Publications &amp; preprints</Section>
              <article>
                <div className="academic-meta">2026 · Preprint · {tailCachePublication.nextStep}</div>
                <Title><a href={tailCachePublication.preprintUrl}>TailCache: When does off-heap caching improve Java tail latency?</a></Title>
                <p>With 4 KiB values and 5% writes at a fixed arrival rate, Caffeine had lower p99.9 response times when writes targeted 2,048 keys. Chronicle Map led when writes could reach all 32,768 keys. I reproduced the reversal on two machines.</p>
                <div className="academic-links">
                  <a href={tailCachePublication.preprintUrl}>{tailCachePublication.label}</a>
                  <a href="https://github.com/Enixes/TailCache">Code &amp; data</a>
                  <Link href="/field-notes/tailcache/where-the-writes-land">Experiment notes</Link>
                </div>
              </article>
              <article>
                <div className="academic-meta">2021 · Peer reviewed · Cognitive Computation</div>
                <Title><a href="https://doi.org/10.1007/s12559-021-09848-3">COVID-19 Infection Detection from Chest X-Ray Images Using Hybrid Social Group Optimization and Support Vector Classifier</a></Title>
                <p>As first author, I developed a hybrid optimization method to select image features for a support vector classifier.</p>
                <div className="academic-links">
                  <a href="https://doi.org/10.1007/s12559-021-09848-3">Paper on Springer</a>
                  <a href="https://github.com/Enixes/Hybrid-Social-Group-Optimization-algorithm">Code</a>
                </div>
              </article>
            </section>
            <section>
              <Section>Education &amp; experience</Section>
              <ol>
                {profileMilestones.map(({ year, title, detail, link }) => (
                  <li key={year}>
                    <span>{year}</span>
                    <div>
                      <Title>{title}</Title>
                      <p>{detail}{link && <> <a href={link.href}>{link.label}</a></>}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
            {embedded && <footer><a href="#work-board">Engineering projects →</a></footer>}
          </div>
        </div>
      </div>
    </div>
  );
}
