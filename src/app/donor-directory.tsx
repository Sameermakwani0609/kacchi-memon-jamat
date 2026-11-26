"use client";

import { useState } from "react";

export function DonorDirectory({ donors }: { donors: string[] }) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredDonors = donors.filter((donor) =>
    donor.toLowerCase().includes(normalizedQuery),
  );

  return (
    <>
      <div className="donor-controls">
        <label className="donor-search">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
          >
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 4.5 4.5" />
          </svg>
          <input
            type="search"
            aria-label="Search donor names"
            placeholder="Search donor names"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && (
            <button
              aria-label="Clear donor search"
              type="button"
              onClick={() => setQuery("")}
            >
              Clear
            </button>
          )}
        </label>
        <p aria-live="polite">
          Showing <strong>{filteredDonors.length}</strong> of{" "}
          <strong>{donors.length}</strong> names
        </p>
      </div>

      {filteredDonors.length > 0 ? (
        <ul className="donor-list">
          {filteredDonors.map((donor) => (
            <li className="donor-card" key={donor}>
              <span className="donor-card-mark" aria-hidden="true">
                ✦
              </span>
              <strong>{donor}</strong>
            </li>
          ))}
        </ul>
      ) : (
        <div className="donor-empty" role="status">
          <h3>No matching names</h3>
          <p>Try another search.</p>
        </div>
      )}
    </>
  );
}
