"use client";
import { useState } from "react";
export function Visibility() {
  const [recovered, set] = useState(true);
  return (
    <div className="demo">
      <span className="tag">Ball visibility · reported result</span>
      <strong>{recovered ? "69.5" : "59.4"}%</strong>
      <div className="meter">
        <div style={{ width: recovered ? "69.5%" : "59.4%" }} />
      </div>
      <div className="choices">
        {["Baseline", "With recovery"].map((item, i) => (
          <button
            key={item}
            aria-pressed={recovered === !!i}
            onClick={() => set(!!i)}
          >
            {item}
          </button>
        ))}
      </div>
      <p aria-live="polite">
        {recovered
          ? "8,263 frames recovered · +10.1 percentage points"
          : "The ball was missing in 40.6% of frames."}
      </p>
    </div>
  );
}
export function Shirt() {
  const [color, set] = useState("var(--accent)");
  return (
    <div className="demo shirt">
      <svg viewBox="0 0 240 180" role="img" aria-label="Shirt color preview">
        <path
          d="M92 14Q120 44 148 14L180 26L220 71L187 96L168 77V166H72V77L53 96L20 71L60 26Z"
          fill={color}
        />
        <path
          d="M92 14Q120 62 148 14M39 87L65 63M201 87L175 63M72 156H168"
          stroke="var(--bg)"
          strokeWidth="3"
          fill="none"
        />
        <text
          x="120"
          y="106"
          textAnchor="middle"
          fill="var(--bg)"
          fontSize="36"
          fontWeight="bold"
        >
          JM.
        </text>
      </svg>
      <div className="choices">
        {["Theme", "Ink", "Coral"].map((name, i) => {
          const c = ["var(--accent)", "var(--ink)", "#e06949"][i];
          return (
            <button
              key={name}
              aria-pressed={color === c}
              onClick={() => set(c)}
            >
              {name}
            </button>
          );
        })}
      </div>
      <small>2D concept preview · original app built in 3D</small>
    </div>
  );
}
