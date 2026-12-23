"use client";

import { useState, useRef, useEffect } from "react";

type Point = readonly [number, number];
const home: Point[] = [
  [45, 185],
  [122, 122],
  [127, 251],
  [199, 58],
  [224, 175],
  [215, 305],
  [317, 98],
  [319, 264],
  [395, 177],
  [450, 67],
  [471, 293],
];
const away: Point[] = [
  [553, 182],
  [505, 132],
  [518, 236],
  [407, 104],
  [411, 270],
  [372, 213],
  [280, 143],
  [273, 303],
  [259, 62],
  [171, 201],
  [135, 47],
];
// Each sequence indexes the same home players used to draw the markers.
const moves = [
  { name: "Through the middle", players: [2, 4, 6, 8, 9] },
  { name: "Down the wing", players: [1, 3, 6, 9, 8] },
  { name: "Switch of play", players: [3, 4, 7, 10, 8] },
];

function Team({ players, color }: { players: Point[]; color: string }) {
  return (
    <g fill={color} stroke="var(--bg)" strokeWidth="2.5">
      {players.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="8" />
      ))}
    </g>
  );
}

export default function Pitch() {
  const [index, setIndex] = useState(0);
  const animation = useRef<SVGAnimateMotionElement>(null);
  useEffect(() => {
    animation.current?.beginElement();
  }, [index]);
  const move = moves[index];
  const points = move.players.map((i) => home[i]);
  const path = "M" + points.map((pair) => pair.join(" ")).join(" L");
  const [x, y] = points[points.length - 1];
  return (
    <figure>
      <div className="scene">
        <svg
          className="pitch"
          viewBox="0 0 600 380"
          role="img"
          aria-label={`Four passes by the green team: ${move.name}`}
        >
          <rect width="600" height="380" rx="8" fill="var(--field)" />
          <path
            stroke="var(--mark)"
            opacity=".09"
            strokeWidth="56"
            d="M48 20v340M160 20v340M272 20v340M384 20v340M496 20v340"
          />
          <g fill="none" stroke="var(--mark)" strokeWidth="2">
            <rect x="20" y="20" width="560" height="340" />
            <circle cx="300" cy="190" r="49" />
            <path d="M300 20v340M20 85h88v210H20M580 85h-88v210h88M20 140h30v100H20M580 140h-30v100h30M108 152q35 38 0 76M492 152q-35 38 0 76M20 170H6v40h14M580 170h14v40h-14" />
          </g>

          <path
            className="trail"
            d={path}
            stroke="var(--accent)"
            strokeWidth="3"
            strokeDasharray="9 7"
            fill="none"
          />
          <Team players={home} color="var(--accent)" />
          <Team players={away} color="var(--blue)" />
          <circle
            cx={x}
            cy={y}
            r="22"
            stroke="var(--accent)"
            strokeWidth="2"
            fill="none"
          />
          <circle
            key={index}
            className="ball"
            r="6"
            fill="white"
            stroke="#142423"
            strokeWidth="2"
          >
            <animateMotion
              ref={animation}
              begin="indefinite"
              path={path}
              dur="2.8s"
              fill="freeze"
            />
          </circle>
        </svg>
      </div>
      <figcaption className="caption">
        <div aria-live="polite">
          <b>
            0{index + 1} / {move.name}
          </b>
          <br />
          Illustrative data
        </div>
        <button
          className="next"
          type="button"
          onClick={() => setIndex((index + 1) % moves.length)}
        >
          Next play <span aria-hidden="true">→</span>
        </button>
      </figcaption>
    </figure>
  );
}
