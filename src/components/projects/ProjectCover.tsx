import type { Project } from "@/types/project";
import { thirds } from "@/data/projects";
import styles from "./projects.module.css";

// Original diagrams, independent of match footage and third-party screenshots.
export function ProjectCover({ kind }: { kind: Project["cover"] }) {
  const a = "var(--accent)",
    b = "var(--blue)",
    c = "var(--mark)",
    surface = "var(--bg)";
  const frame = (
    <g stroke={c} fill="none" strokeWidth="1.5">
      <rect x="68" y="23" width="264" height="134" />
      <path d="M200 23v134M68 55h40v70H68M332 55h-40v70h40" />
      <circle cx="200" cy="90" r="22" />
    </g>
  );
  return (
    <div className={styles.art}>
      <svg viewBox="0 0 400 180" aria-hidden="true">
        {kind === "tracking" && (
          <>
            {frame}
            <path
              d="M93 112Q161 38 216 85T310 63"
              fill="none"
              stroke={a}
              strokeDasharray="5 5"
              strokeWidth="2"
            />
            {[
              [93, 112],
              [143, 68],
              [214, 85],
              [265, 110],
              [308, 63],
              [248, 49],
              [174, 128],
            ].map(([x, y], i) => (
              <circle
                key={x}
                cx={x}
                cy={y}
                r={i === 2 ? 7 : 5}
                fill={i % 2 ? b : a}
              />
            ))}
            <path
              d="M195 78v-12h12m14 0h12v12m0 14v12h-12m-14 0h-12V92"
              stroke={a}
              fill="none"
              strokeWidth="2.5"
            />
          </>
        )}
        {kind === "thirds" && (
          <>
            {thirds.map(({ value }, i) => (
              <rect
                key={i}
                x={68 + 88 * i}
                y="23"
                width="88"
                height="134"
                fill={i === 1 ? b : a}
                opacity={value / 2500}
              />
            ))}
            {frame}
            {thirds.map(({ value }, i) => (
              <text
                key={i}
                x={112 + 88 * i}
                y="97"
                fill="var(--ink)"
                textAnchor="middle"
                fontSize="18"
                fontWeight="bold"
              >
                {value}
              </text>
            ))}
          </>
        )}
        {kind === "shirt" && (
          <g transform="translate(80 0)">
            {[b, a].map((color, i) => (
              <g
                key={color}
                transform={
                  i
                    ? "translate(6 0) rotate(9 120 90)"
                    : "translate(-26 0) rotate(-12 120 90)"
                }
              >
                <path
                  d="M92 20Q120 44 148 20L178 31L206 66L178 87L162 72V154H78V72L62 87L34 66L62 31Z"
                  fill={color}
                  stroke={surface}
                  strokeWidth="2"
                />
                <text
                  x="120"
                  y="102"
                  fill={surface}
                  textAnchor="middle"
                  fontSize="30"
                  fontWeight="bold"
                >
                  JM.
                </text>
              </g>
            ))}
          </g>
        )}
        {kind === "identity" && (
          <>
            {frame}
            {[118, 200, 282].map((x, i) => (
              <g key={x} transform={`translate(${x} 90)`}>
                <rect
                  x="-28"
                  y="-38"
                  width="56"
                  height="76"
                  rx="3"
                  stroke={a}
                  fill={surface}
                  strokeDasharray={i === 1 ? "5 5" : "none"}
                />
                <text x="0" y="8" textAnchor="middle" fill={a} fontSize="24">
                  {i === 1 ? "?" : "07"}
                </text>
              </g>
            ))}
          </>
        )}
        {kind === "art" && (
          <>
            <rect x="86" y="25" width="228" height="130" fill={surface} />
            <circle cx="245" cy="64" r="25" fill={a} />
            <path d="M98 142L160 56L235 142Z" fill={b} />
            <path d="M165 142Q238 45 302 142Z" fill={a} />
          </>
        )}
        {kind === "dashboard" && (
          <>
            <rect
              x="80"
              y="22"
              width="240"
              height="136"
              rx="9"
              stroke={c}
              fill={surface}
            />
            <path
              d="M80 49H320M130 49V158M93 67h24M93 80h24M93 93h24"
              stroke={c}
            />
            {[21, 43, 35, 67, 48, 80].map((h, i) => (
              <rect
                key={i}
                x={148 + 26 * i}
                y={142 - h}
                width="16"
                height={h}
                rx="3"
                fill={i % 2 ? a : b}
              />
            ))}
          </>
        )}
        {kind === "network" &&
          [104, 200, 296].map((x, i) =>
            [...Array([4, 8, 2][i])].map((_, k) => {
              const y = 90 + 18 * (k - ([4, 8, 2][i] - 1) / 2);
              return (
                <g key={x + "-" + k}>
                  {i < 2 &&
                    [...Array(i === 0 ? 8 : 2)].map((_, j) => (
                      <line
                        key={j}
                        x1={x}
                        y1={y}
                        x2={x + 96}
                        y2={90 + 18 * (j - (i === 0 ? 3.5 : 0.5))}
                        stroke={c}
                        opacity=".6"
                      />
                    ))}
                  <circle cx={x} cy={y} r="6" fill={i === 1 ? b : a} />
                </g>
              );
            }),
          )}
        {kind === "chat" && (
          <>
            <path d="M87 31h175v59H135l-27 21V90H87Z" fill={b} />
            <path d="M159 100h153v43h-20v17l-26-17H159Z" fill={a} />
            {[154, 174, 194].map((x) => (
              <circle key={x} cx={x} cy="60" r="5" fill={surface} />
            ))}
          </>
        )}
        {kind === "quiz" && (
          <g transform="rotate(10 200 90)">
            <rect
              x="154"
              y="12"
              width="92"
              height="156"
              rx="14"
              fill={surface}
              stroke={c}
              strokeWidth="3"
            />
            <text
              x="200"
              y="91"
              textAnchor="middle"
              fill={a}
              fontWeight="bold"
              fontSize="68"
            >
              ?
            </text>
            <path d="M170 112h60M170 132h60" stroke={b} strokeWidth="8" />
          </g>
        )}
      </svg>
    </div>
  );
}
