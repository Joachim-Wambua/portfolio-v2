import Link from "next/link";
import { Visibility, Shirt } from "./Demos";
import { Reveal } from "./Studio";
export function Work() {
  return (
    <>
      <Reveal>
        <article>
          <div>
            <div className="tag">01 / Computer vision · Hackulers</div>
            <h2>Who has the ball?</h2>
            <p>
              A missed detection can break a possession sequence. I worked on
              YOLO ball detection and tracking for More Than a Hack. Compare how
              often the ball appeared in our tracking data.
            </p>
            <Link className="action" href="/projects/possession">
              Read the case study →
            </Link>
          </div>
          <Visibility />
        </article>
      </Reveal>
      <Reveal>
        <article>
          <div>
            <div className="tag">02 / Software engineering</div>
            <h2>Design a shirt in 3D</h2>
            <p>
              I built a web app for customizing T-shirts. This small,
              interactive sketch demonstrates a design choice from the project.
              Pick a color and see it applied to the garment.
            </p>
            <a
              className="textlink"
              href="https://joachimmwengi.vercel.app/portfolio"
            >
              Earlier project gallery →
            </a>
          </div>
          <Shirt />
        </article>
      </Reveal>
    </>
  );
}
