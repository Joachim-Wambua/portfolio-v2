import { Work } from "../Work";
import { Reveal } from "../Studio";
export default function Projects() {
  return (
    <main className="sub">
      <span className="tag">Joachim Mwengi / Project index</span>
      <h1>
        Projects<em>.</em>
      </h1>
      <Work />
      <Reveal>
        <h2>Research &amp; practice</h2>
        <details>
          <summary className="summary-title">
            SoccerNet · Research in Progress
          </summary>
          <p>
            When a player disappears behind another player, can a tracker
            identify them correctly when they return? I’m exploring this
            question in long-form game state reconstruction.
          </p>
        </details>
        <details>
          <summary className="summary-title">FDAM · match analysis</summary>
          <p>
            In the Football Data Analytics Mentorship, I used Python and pandas
            to examine where Argentina’s actions took place and how expected
            goals described the chances they created.
          </p>
        </details>
        <details>
          <summary className="summary-title">
            KomezArt · Web Development
          </summary>
          <p>
            My earlier work includes an e-commerce website and a data management
            dashboard for KomezArt.
          </p>
          <a
            className="textlink"
            href="https://joachimmwengi.vercel.app/portfolio"
          >
            Browse earlier work →
          </a>
        </details>
      </Reveal>
    </main>
  );
}
