import Link from "next/link";
import { Visibility } from "../../Demos";
export default function Possession() {
  return (
    <main className="sub">
      <Link className="tag" href="/projects">
        ← Projects / More Than a Hack
      </Link>
      <h1>
        Who has <em>the ball?</em>
      </h1>
      <article>
        <div>
          <h2>Recovering missing frames</h2>
          <p>
            My role on Hackulers was ball detection and tracking with YOLO. I
            also helped write the report. My teammates worked on the temporal
            model and state machine that inferred possession.
          </p>
        </div>
        <Visibility />
      </article>
      <h2>What did the gain mean?</h2>
      <p>
        Our pipeline provided a ball position more often. Visibility alone
        doesn’t tell us whether the position was correct or whether the right
        team was assigned possession.
      </p>
      <h2>Where it struggled</h2>
      <p>
        On the 7,500 public labeled frames, our team achieved a macro F1 of
        0.8624 for possession. Transition F1 was 0.3415 at a tolerance of 25
        frames. That makes the moments around turnovers my first choice for a
        closer look.
      </p>
      <h2>Next experiment</h2>
      <p>
        I’d compare the same possession model with recovery on and off, then
        review the turnovers where the prediction changed. That would help
        isolate how much the extra ball positions actually contributed.
      </p>
      <Link className="textlink" href="/projects">
        All projects →
      </Link>
    </main>
  );
}
