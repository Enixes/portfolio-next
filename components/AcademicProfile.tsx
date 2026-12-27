import Image from "next/image";
import Link from "next/link";
import { cv } from "@/data/cv";
import { profileMilestones } from "@/data/profile-timeline";
import { tailCachePublication } from "@/data/tailcache";
import { ProfileSwitch } from "./ProfileSwitch";
import { TailCacheSketch } from "./TailCacheSketch";
import "./academic-profile.css";

export function AcademicProfile() {
  return (
    <div className="academic-profile">
      <div className="academic-sheet">
        <div className="academic-nav">
          <Link href="/">← Portfolio</Link>
          <ProfileSwitch current="academic" />
        </div>
        <header>
          <figure>
            <Image src="/profile/asu-portrait-cutout.png" alt="" width={176} height={176}
              sizes="(max-width: 740px) 95px, 176px" loading="eager" />
          </figure>
          <div>
            <h1>{cv.name}</h1>
            <p>I build trading systems at ION Group. My independent research asks how Java caches can keep the slowest requests fast as workloads change.</p>
            <address className="academic-links">
              <a href={`mailto:${cv.email}`}>Email</a>
              <a href={cv.resumeUrl}>Résumé</a>
              <a href="https://orcid.org/0000-0001-6791-522X">ORCID</a>
              <a href={cv.github}>GitHub</a>
              <a href={cv.linkedin}>LinkedIn</a>
            </address>
          </div>
        </header>
        <div className="academic-spread">
          <aside>
            <h2>Current research question</h2>
            <p>When write patterns change, can a Java cache move entries on or off the heap fast enough to meet its latency target?</p>
            <TailCacheSketch />
            <div className="academic-links"><Link href="/field-notes">Read my field notes ↗</Link></div>
          </aside>
          <section>
            <h2>Publications &amp; preprints</h2>
            <article>
              <div className="academic-meta">2026 · Preprint · {tailCachePublication.nextStep}</div>
              <h3><a href={tailCachePublication.preprintUrl}>TailCache: When does off-heap caching improve Java tail latency?</a></h3>
              <p>At the same write rate, changing which keys could be updated reversed which cache had lower p99.9 latency. I reproduced the result on two machines.</p>
              <div className="academic-links">
                <a href={tailCachePublication.preprintUrl}>Zenodo ↗</a>
                <a href="https://github.com/Enixes/TailCache">Code &amp; data ↗</a>
                <Link href="/field-notes/tailcache/where-the-writes-land">Experiment notes ↗</Link>
              </div>
            </article>
            <article>
              <div className="academic-meta">2021 · Cognitive Computation · Peer reviewed</div>
              <h3><a href="https://doi.org/10.1007/s12559-021-09848-3">COVID-19 Infection Detection from Chest X-Ray Images Using Hybrid Social Group Optimization and Support Vector Classifier</a></h3>
              <p>As first author, I developed a method to select image features for a support vector classifier.</p>
              <div className="academic-links">
                <a href="https://doi.org/10.1007/s12559-021-09848-3">Springer ↗</a>
                <a href="https://github.com/Enixes/Hybrid-Social-Group-Optimization-algorithm">Code ↗</a>
              </div>
            </article>
          </section>
        </div>
        <section className="academic-history">
          <h2>Education &amp; experience</h2>
          <ol>
            {profileMilestones.map(({ id, academic, year }) => academic && (
              <li key={id}><span>{academic.dates ?? year}</span>{academic.summary}</li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
