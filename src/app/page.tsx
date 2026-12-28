import Link from "next/link";
import Pitch from "./Pitch";
import { Work } from "./Work";
import { Reveal } from "./Studio";
export default function Home() {
  return (
    <main>
      <section className="hero">
        <div>
          <div className="tag">Joachim Mwengi &nbsp; / &nbsp; Data Scientist |  Football Analyst</div>
          <h1>
            Reading <br />
            the game <br />
            <em>in code.</em>
          </h1>
          <p>
            I’m a software engineer working on machine learning for football. I
            build tools that turn match footage into tracking data.
          </p>
          <a className="action" href="#work">
            Explore my work ↓
          </a>
        </div>
        <Pitch />
      </section>
      <section id="work">
        <div className="row">
          <h2>Selected work</h2>
          <Link href="/projects">All projects →</Link>
        </div>
        <Work />
      </section>
      <Reveal>
        <section className="bio">
          <span className="tag">About</span>
          <h2>Joachim Mwengi</h2>
          <p>
            I’m studying computer science at the University of Bonn. My work
            spans full-stack development, computer vision and football
            analytics.
          </p>
          <Link className="textlink" href="/about">
            More about me →
          </Link>
        </section>
      </Reveal>
    </main>
  );
}
