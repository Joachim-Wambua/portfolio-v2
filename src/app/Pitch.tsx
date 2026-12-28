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

// World units follow the 600 x 380 board. Rotate around its centre,
// then project depth onto the SVG with a pinhole camera.
function camera(yaw: number, tilt: number) {
  const c = Math.cos(yaw),
    s = Math.sin(yaw),
    t = Math.cos(tilt),
    u = Math.sin(tilt);
  return ([x, y, z = 0]: readonly [number, number, number?]) => {
    const dx = x - 300,
      dy = y - 190;
    const side = dx * c - dy * s,
      forward = dx * s + dy * c;
    const scale = 1250 / (1250 - forward * u - z * t);
    return [
      +(380 + side * scale).toFixed(2),
      +(249 + (forward * t - z * u) * scale).toFixed(2),
      scale,
    ] as const;
  };
}
type Vertex = readonly [number, number, number?];
const board: Vertex[] = [
  [0, 0],
  [600, 0],
  [600, 380],
  [0, 380],
];
const markings: Vertex[][] = [
  [
    [20, 20],
    [580, 20],
    [580, 360],
    [20, 360],
    [20, 20],
  ],
  [
    [300, 20],
    [300, 360],
  ],
  Array.from(
    { length: 65 },
    (_, i) =>
      [
        300 + 49 * Math.cos((i * Math.PI) / 32),
        190 + 49 * Math.sin((i * Math.PI) / 32),
      ] as Vertex,
  ),
  ...[1, -1].flatMap((sign) => {
    const end = 300 - sign * 280;
    return [
      [
        [end, 85],
        [end + sign * 88, 85],
        [end + sign * 88, 295],
        [end, 295],
      ],
      [
        [end, 140],
        [end + sign * 30, 140],
        [end + sign * 30, 240],
        [end, 240],
      ],
      Array.from({ length: 25 }, (_, i) => [
        end + sign * (88 + 18 * Math.sin((i * Math.PI) / 24)),
        190 - 38 * Math.cos((i * Math.PI) / 24),
      ]),
    ] as Vertex[][];
  }),
];
export default function Pitch() {
  const [play, setPlay] = useState(0);
  const [flat, setFlat] = useState(false);
  const [offset, setOffset] = useState([0, 0]);
  const ball = useRef<SVGAnimateMotionElement>(null);
  const move = moves[play % moves.length];
  const project = flat
    ? camera(0, 0)
    : camera(-0.29 + offset[0] * 0.15, 0.72 + offset[1] * 0.19);
  const line = (vertices: readonly Vertex[]) =>
    "M" + vertices.map((v) => project(v).slice(0, 2).join(",")).join(" L");
  const path = line(move.players.map((i) => home[i]));
  const [x, y] = project(home[move.players[4]]);
  useEffect(() => {
    ball.current?.beginElement();
  }, [play]);
  return (
    <figure>
      <div className="viewbar">
        <span className="tag">Passing patterns</span>
        <button
          type="button"
          className="view"
          onClick={() => {
            setFlat(!flat);
            setOffset([0, 0]);
          }}
        >
          {flat ? "Perspective view" : "Overhead view"}
        </button>
      </div>
      <div
        className="scene"
        onPointerLeave={() => setOffset([0, 0])}
        onPointerMove={(e) => {
          if (
            flat ||
            e.pointerType !== "mouse" ||
            matchMedia("(prefers-reduced-motion: reduce)").matches
          )
            return;
          const box = e.currentTarget.getBoundingClientRect();
          setOffset([
            (2 * (e.clientX - box.left)) / box.width - 1,
            (2 * (e.clientY - box.top)) / box.height - 1,
          ]);
        }}
      >
        <svg
          className="pitch"
          viewBox="0 0 760 520"
          role="img"
          aria-label={`Four passes by the attacking team: ${move.name}`}
        >
          <defs>
            <radialGradient id="turf">
              <stop stopColor="var(--grass)" />
              <stop offset="1" stopColor="var(--field)" />
            </radialGradient>
          </defs>
          {[2, 3].map((i) => {
            const [a, b] = board[i],
              [c, d] = board[(i + 1) % 4];
            return (
              <path
                key={i}
                d={
                  line([
                    [a, b],
                    [c, d],
                    [c, d, -16],
                    [a, b, -16],
                  ]) + "Z"
                }
                fill="var(--edge)"
                stroke="var(--mark)"
              />
            );
          })}
          <path d={line(board) + "Z"} fill="url(#turf)" stroke="var(--mark)" />
          {Array.from({ length: 5 }, (_, i) => {
            const a = 20 + i * 112;
            return (
              <path
                key={a}
                fill="var(--mark)"
                opacity=".10"
                d={line([
                  [a, 20],
                  [a + 56, 20],
                  [a + 56, 360],
                  [a, 360],
                ])}
              />
            );
          })}
          {markings.map((m, i) => (
            <path
              key={i}
              d={line(m)}
              stroke="var(--mark)"
              strokeWidth="1.7"
              fill="none"
            />
          ))}
          {[20, 580].map((a) => {
            const b = a === 20 ? 6 : 594;
            return (
              <g key={a} fill="none" stroke="var(--ink)" strokeWidth="2">
                <path
                  d={line([
                    [a, 170],
                    [a, 170, 14],
                    [a, 210, 14],
                    [a, 210],
                  ])}
                />
                <path
                  opacity=".6"
                  d={line([
                    [a, 170, 14],
                    [b, 170],
                    [b, 210],
                    [a, 210, 14],
                  ])}
                />
              </g>
            );
          })}
          <path
            className="trail"
            key={play}
            d={path}
            fill="none"
            stroke="var(--accent)"
            strokeDasharray="9 7"
            strokeWidth="3"
          />
          <circle
            cx={x}
            cy={y}
            r="22"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
          />
          {[home, away].map((team, n) => (
            <g key={n} fill={n ? "var(--blue)" : "var(--accent)"}>
              {team.map(([a, b]) => {
                const [cx, cy, r] = project([a, b, 9]);
                const [sx, sy] = project([a, b]);
                return (
                  <g key={a}>
                    <ellipse
                      cx={sx}
                      cy={sy}
                      rx={11 * r}
                      ry={7 * r}
                      fill="#071919"
                      opacity=".45"
                    />
                    <circle
                      cx={cx}
                      cy={cy}
                      r={9 * r}
                      stroke="var(--bg)"
                      strokeWidth="2"
                    />
                    <circle
                      cx={cx - 2}
                      cy={cy - 3}
                      r="2.5"
                      fill="white"
                      opacity=".5"
                    />
                  </g>
                );
              })}
            </g>
          ))}
          <circle
            className="ball"
            r="6"
            fill="white"
            stroke="#142423"
            strokeWidth="2"
          >
            <animateMotion
              ref={ball}
              begin="indefinite"
              path={path}
              dur="3.2s"
              fill="freeze"
            />
          </circle>
        </svg>
      </div>
      <figcaption className="caption">
        <div aria-live="polite">
          <b>
            0{(play % moves.length) + 1} / {move.name}
          </b>
          <br />
          Illustrative data
        </div>
        <button
          type="button"
          className="next"
          onClick={() => setPlay(play + 1)}
        >
          Next play <span aria-hidden="true">→</span>
        </button>
      </figcaption>
    </figure>
  );
}
