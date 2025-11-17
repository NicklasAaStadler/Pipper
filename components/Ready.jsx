import React from "react";

// Ready-komponenten viser en midlertidig bekræftelsesbesked (overlay),
// efter en bruger har oprettet sig, og før de ser hoved-appen.
export default function Ready({ name }) {
  return (
    // `role="status"` og `aria-live="polite"` er vigtige for tilgængelighed.
    // De sikrer, at skærmlæsere annoncerer beskeden, når den vises, uden at afbryde brugeren.
    <div className="overlay" role="status" aria-live="polite">
      <div className="ready-card">
        <div className="bigcheck">✓</div>
        <div>You're in, <strong>{name}</strong></div>
      </div>
    </div>
  );
}
