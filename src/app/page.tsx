import Pitch from "./Pitch";
import ThemeToggle from "./ThemeToggle";

export default function Home() {
  return (
    <>
      <header id="home">
        <a className="logo" href="#home" aria-label="Home">
          JM<span>.</span>
        </a>
        <nav>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <ThemeToggle />
        </nav>
      </header>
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
              I build software that turns football footage into data, from
              tracking the ball to identifying which team has possession.
            </p>
            <a className="action" href="#work">
              Explore my work <span aria-hidden="true">↓</span>
            </a>
          </div>
          <Pitch />
        </section>
        <section id="work">
          <div className="tag">Selected work</div>
          <h2>From footage to football data</h2>
          <details open>
            <summary>Ball tracking &amp; possession inference</summary>
            <p>
              For the More Than a Hack challenge, I worked on ball detection and
              tracking with YOLO. Our pipeline recovered 8,263 frames,
              increasing ball visibility from 59.4% to 69.5%. My teammates used
              temporal models and a state machine to estimate possession.
            </p>
          </details>
          <details>
            <summary>SoccerNet research</summary>
            <p>
              I’m exploring how to keep track of individual players across long
              stretches of play. My first question is how reliably a tracker can
              recover a player’s identity after they disappear from view.
            </p>
          </details>
          <details>
            <summary>Football data analytics mentorship</summary>
            <p>
              In the FDAM mentorship, I’m working with Python, pandas and
              StatsBomb event data to explore how teams move the ball across the
              pitch.
            </p>
          </details>
        </section>
        <section id="about">
          <div className="tag">About</div>
          <h2>Joachim Mwengi</h2>
          <p>
            I’m pursuing an MSc in Computer Science at the University of Bonn. I
            work at the intersection of software engineering, computer vision
            and football analytics.
          </p>
        </section>
        <footer>
          <a href="https://github.com/Joachim-Wambua">GitHub</a>
          <a href="#home">Back to top ↑</a>
        </footer>
      </main>
    </>
  );
}
