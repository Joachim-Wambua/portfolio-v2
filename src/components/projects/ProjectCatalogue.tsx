"use client";
import { useState } from "react";
import { categories, type Category, type Project } from "@/types/project";
import { ProjectGrid } from "./ProjectGrid";
import styles from "./projects.module.css";
export default function ProjectCatalogue({ items }: { items: Project[] }) {
  const [category, select] = useState<Category | "All">("All");
  const [query, search] = useState("");
  const words = query.trim().toLowerCase().split(/\s+/);
  const results = items.filter((item) => {
    const index = [
      item.title,
      item.slug,
      item.summary,
      item.status,
      ...item.categories,
      ...item.tags,
    ]
      .join(" ")
      .toLowerCase();
    return (
      (category === "All" || item.categories.includes(category)) &&
      words.every((word) => index.includes(word))
    );
  });
  return (
    <>
      <div className={styles.tools}>
        <div
          className={styles.filters}
          role="group"
          aria-label="Project category"
        >
          {(["All", ...categories] as const).map((key) => (
            <button
              type="button"
              aria-pressed={key === category}
              key={key}
              onClick={() => select(key)}
            >
              {key}
            </button>
          ))}
        </div>
        <input
          type="search"
          aria-label="Search projects"
          placeholder="Search projects or tools"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
      </div>
      <div className={styles.count}>
        <span role="status">
          {results.length} of {items.length} projects
        </span>
        {(query || category !== "All") && (
          <button
            onClick={() => {
              search("");
              select("All");
            }}
          >
            Clear filters
          </button>
        )}
      </div>
      {results.length ? (
        <ProjectGrid items={results} />
      ) : (
        <p>No projects match. Try a broader search or clear the filters.</p>
      )}
    </>
  );
}
