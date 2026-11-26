"use client";

import { useState } from "react";

type DirectoryMember = {
  name: string;
  initials: string;
  image?: string;
  description?: string;
  position?: string;
};

export function MemberDirectoryList({
  members,
  defaultRole,
}: {
  members: DirectoryMember[];
  defaultRole: string;
}) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredMembers = members.filter((member) =>
    [
      member.name,
      member.description ?? "",
      member.position ?? "",
      defaultRole,
    ].some((value) => value.toLowerCase().includes(normalizedQuery)),
  );

  return (
    <>
      <div className="directory-controls">
        <label className="directory-search">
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
            aria-label="Search members"
            placeholder="Search by name or role"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && (
            <button
              className="directory-clear"
              type="button"
              onClick={() => setQuery("")}
            >
              Clear
            </button>
          )}
        </label>
        <p className="directory-count" aria-live="polite">
          Showing <strong>{filteredMembers.length}</strong> of{" "}
          <strong>{members.length}</strong> members
        </p>
      </div>

      {filteredMembers.length > 0 ? (
        <div className="team directory-grid" role="list" aria-label="Member list">
          {filteredMembers.map((member, index) => (
            <article
              className={`mem directory-card${index === 0 && !normalizedQuery ? " lead1" : ""}`}
              key={`${member.name}-${index}`}
              role="listitem"
            >
              <div className="av directory-avatar" aria-hidden="true">
                {member.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={member.image} alt="" />
                ) : (
                  member.initials
                )}
              </div>
              <h2>{member.name}</h2>
              <p>{member.description ?? `${defaultRole} member`}</p>
              <span className="role">{member.position ?? defaultRole}</span>
            </article>
          ))}
        </div>
      ) : (
        <div className="directory-empty" role="status">
          <span aria-hidden="true">⌕</span>
          <h2>No members found</h2>
          <p>Try a different name or search term.</p>
        </div>
      )}
    </>
  );
}
