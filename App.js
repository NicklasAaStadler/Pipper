import React, { useState } from "react";
import Signup from "./components/Signup.jsx";
import SignupPreview from "./components/SignupPreview.jsx";
import Ready from "./components/Ready.jsx";
import LoggedIn from "./components/LoggedIn.jsx";
import "./App.css";

export default function App() {
  // State til at styre, hvilken del af appen der vises: 'signup', 'anim' (animation), 'app' (selve appen).
  const [stage, setStage] = useState("signup");
  // State til at gemme den indloggede brugers oplysninger.
  const [user, setUser] = useState({ username: null, avatarUrl: null });

  // Funktion, der håndterer, hvad der sker, efter en bruger har oprettet sig.
  const handleSignedUp = ({ username, avatarUrl }) => {
    // Gemmer brugeroplysningerne.
    setUser({ username, avatarUrl });
    setStage("anim");
    // tid til at åbne appen efter "ready" pop up
    setTimeout(() => setStage("app"), 1500);
  };

  // Hvis brugeren er logget ind og klar, vises hoved-appen (LoggedIn-komponenten).
  if (stage === "app") {
    return <LoggedIn username={user.username} avatarUrl={user.avatarUrl} />;
  }

  // Ellers vises signup-siden.
  return (
    <main className="app">
      <Signup onComplete={handleSignedUp} />
      <SignupPreview />
      {/* Viser kun "Ready"-overlayet under animationstrinnet ('anim'). */}
      {stage === "anim" && <Ready name={user.username} />}
    </main>
  );
}
