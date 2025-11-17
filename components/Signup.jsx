import React, { useRef, useState, useEffect } from "react";
import logo from "../assets/pipperlogo.png";

const getAvatarUrl = (seed, style = "bottts") =>
  `https://api.dicebear.com/7.x/${style}/svg?seed=${encodeURIComponent(seed || "anon")}`;

// Signup-komponenten håndterer oprettelsen af en ny bruger.
// Den viser en startside og en modal dialog til at indtaste et brugernavn.
export default function Signup({ onComplete }) {
  // Ref til at få adgang til dialog-elementet programmatisk.
  const dlg = useRef(null);
  // State til at holde det indtastede brugernavn. Starter med "@".
  const [name, setName] = useState("@");

  // Funktion til at åbne dialogen.
  const open = () => dlg.current?.showModal();
  // Funktion til at lukke dialogen.
  const close = () => dlg.current?.close();

  // Håndterer ændringer i input-feltet.
  const onChange = (e) => {
    let v = e.target.value;
    // Sikrer, at brugernavnet altid starter med "@".
    if (!v.startsWith("@")) v = "@" + v.replace(/^@+/, "");
    setName(v);
  };

  // Håndterer indsendelse af formularen.
  const onSubmit = (e) => {
    e.preventDefault();
    // Genererer et 'seed' til avataren ved at fjerne "@" fra navnet.
    const seed = name.replace(/^@+/, "") || "anon";
    const avatarUrl = getAvatarUrl(seed);
    close();
    // Kalder `onComplete` prop med det nye brugernavn og avatar-URL.
    onComplete?.({ username: name, avatarUrl });
  };

  // useeffect til at lytte efter Escape-tasten for at lukke dialogen.
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    // Rydder op i event listener, når komponenten fjernes.
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section className="Signup" aria-labelledby="pipper-headline">
      <div className="hero-inner">
        {/* Logoet vises øverst på siden. */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <img
            src={logo}
            alt="Pipper logo"
            style={{ width: "120px", height: "auto", marginBottom: "20px" }}
          />
        </div>

        {/* Hovedoverskrift for siden. */}
        <h1 id="pipper-headline" className="headline">
          Join the<br />conversation
        </h1>

        {/* Knapper til at oprette konto eller logge ind. */}
        <div className="cta-row">
          <button className="btn primary" onClick={open}>Create account</button>
          <button className="btn ghost">Sign in</button>
        </div>
      </div>

      {/* Modal dialog til oprettelse af bruger. */}
      <dialog ref={dlg}>
        <form onSubmit={onSubmit}>
          <h3 style={{ marginTop: 0 }}>Create your Pipper account</h3>
          <input
            // `autoFocus` sætter fokus på inputfeltet, når dialogen åbnes.
            autoFocus
            value={name}
            onChange={onChange}
            aria-label="Username"
            placeholder="@username"
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: 10,
              border: "1px solid #2a3744",
              background: "#0b1116",
              color: "var(--text)",
            }}
          />
          {/* Knapper til at fortsætte eller annullere. */}
          <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
            <button className="btn primary" type="submit">Continue</button>
            <button className="btn ghost" type="button" onClick={close}>Cancel</button>
          </div>
        </form>
      </dialog>
    </section>
  );
}
