import React, { useState } from "react";

const getAvatarUrl = (seed, style = "bottts") =>
  `https://api.dicebear.com/7.x/${style}/svg?seed=${encodeURIComponent(seed || "anon")}`;

// SignupPreview-komponenten viser en forhåndsvisning af feed'et på signup-siden.
//  bruger hardcodede data til at vise hvordan feed'et ser ud.
export default function SignupPreview() {
  // State til at administrere den aktive fane ('discover' eller 'following').
  const [tab, setTab] = useState("discover");

  // Hardcoded eksempel-pips til forhåndsvisning.
  const samplePips = [
    {
      id: 1,
      user: "@sunny_day",
      body: "What a beautiful morning ☀️🌻",
      time: "2h",
      avatarUrl: getAvatarUrl("sunny_day"),
    },
    {
      id: 2,
      user: "@codewizard",
      body: "Just built my first pip app with React! ⚡️",
      time: "5h",
      avatarUrl: getAvatarUrl("codewizard"),
    },
    {
      id: 3,
      user: "@foodie",
      body: "Nothing beats fresh pizza on a Friday night 🍕",
      time: "1d",
      avatarUrl: getAvatarUrl("foodie"),
    },
  ];

  return (
    <aside className="preview">
      {/* Faneblade til at skifte mellem 'Discover' og 'Following' forhåndsvisning. */}
      <div className="tabs">
        <button
          className={`tab ${tab === "discover" ? "active" : ""}`}
          onClick={() => setTab("discover")}
        >
          Discover
        </button>
        <button
          className={`tab ${tab === "following" ? "active" : ""}`}
          onClick={() => setTab("following")}
        >
          Following
        </button>
      </div>

      {/* Viser enten 'discover'-feedet med eksempel-pips eller en tom 'following'-besked. */}
      <div className="feed">
        {tab === "discover" &&
          samplePips.map((pip) => (
            <div key={pip.id} className="card">
              <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 6 }}>
                <img
                  src={pip.avatarUrl}
                  alt={`${pip.user} avatar`}
                  style={{ width: 36, height: 36, borderRadius: "50%" }}
                />
                <div>
                  <strong>{pip.user}</strong>
                  <span style={{ opacity: 0.6, marginLeft: 8 }}>{pip.time}</span>
                </div>
              </div>
              <div>{pip.body}</div>
            </div>
          ))}

        {/* Vises når 'following'-fanen er valgt. */}
        {tab === "following" && (
          <div className="card empty">
            <div className="title">Following</div>
            <div className="muted">Log in to see posts from people you follow.</div>
          </div>
        )}
      </div>
    </aside>
  );
}
