import Link from "next/link";
export default function About() {
  return (
    <main className="sub">
      <div className="tag">About / Bonn, Germany</div>
      <h1>
        Joachim <em>Mwengi</em>
      </h1>
      <p>
        I’m a full-stack software engineer and MSc Computer Science student at
        the University of Bonn. I’m interested in the decisions people make on a
        football pitch and how much of that story a camera can capture.
      </p>
      <article>
        <div>
          <div className="tag">Engineering</div>
          <h2>Building for people</h2>
          <p>
            My projects include e-commerce, dashboards and interactive 3D
            product customization. I like building interfaces that let people
            test an idea for themselves.
          </p>
        </div>
        <div>
          <div className="tag">Research</div>
          <h2>Learning from play</h2>
          <p>
            I’m working on ball tracking, possession inference and football
            event data. I want to build tools that analysts can inspect,
            question and use.
          </p>
        </div>
      </article>
      <Link href="/projects" className="textlink">
        See projects →
      </Link>
      <a
        className="textlink"
        href="https://www.linkedin.com/in/joachim-wambua/"
      >
        Contact me on LinkedIn →
      </a>
    </main>
  );
}
