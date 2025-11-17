import React, { useRef } from "react";
import Feed from "./Feed.jsx";
import logo from "../assets/pipperlogo.png";

//dicebear avatar
const getAvatarUrl = (seed, style = "bottts") =>
  `https://api.dicebear.com/7.x/${style}/svg?seed=${encodeURIComponent(seed || "anon")}`;

// LoggedIn-komponenten repræsenterer hovedlayoutet for en bruger, der er logget ind.
// Den modtager `username` og `avatarUrl` som props.
export default function LoggedIn({ username, avatarUrl }) {
  // Opretter en ref til Feed-komponenten for at kunne kalde metoder på den.
  const feedRef = useRef(null);
  // Funktion, der kalder `focusComposer`-metoden på Feed-komponenten for at sætte fokus på tekstfeltet.
  const focusComposer = () => feedRef.current?.focusComposer?.();

  // Vælger den angivne `avatarUrl` fra props, hvis den findes.
  // Ellers genereres en ny avatar baseret på brugernavnet.
  const myAvatar = avatarUrl || getAvatarUrl(username);

  return (
    <div className="shell">
      {/* VENSTRE SIDEBAR: Indeholder navigation, "Post"-knap og brugerprofil. */}
      <aside className="sidebar">
        <div className="brand">
          <img src={logo} alt="Pipper logo" style={{ width: "100px", height: "auto" }} />
        </div>

        <nav className="nav">
          <button className="navbtn"> Home</button>
          <button className="navbtn"> Explore</button>
          <button className="navbtn"> Notifications</button>
          <button className="navbtn"> Messages</button>
          <button className="navbtn"> Profile</button>
        </nav>

        {/* Knappen kalder `focusComposer` for at flytte brugerens fokus til skrivefeltet i Feed. */}
        <button className="postbtn" onClick={focusComposer}>Post</button>

        {/* Viser den aktuelle brugers avatar og navn nederst i sidebaren. */}
        <div className="me">
          <img
            src={myAvatar}
            alt={`${username} avatar`}
            style={{ width: 40, height: 40, borderRadius: "50%" }}
          />
          <div className="me-info">
            <div className="me-name">{username}</div>
            <div className="me-handle" style={{ opacity: .7 }}>{username}</div>
          </div>
        </div>
      </aside>

      {/* CENTER FEED: Hovedindholdet, der viser Feed-komponenten. */}
      <section className="center">
        <Feed ref={feedRef} username={username} avatarUrl={myAvatar} />
      </section>

      {/* HØJRE SIDEBAR: Indeholder søgefelt og trending-emner. */}
      <aside className="rightrail">
        <div className="search">
          <input placeholder="Search" />
        </div>

        <div className="trending">
          <div className="trend-title">Trending</div>
          <div className="chips">
            <button className="chip">Droner</button>
            <button className="chip">Donald Trump</button>
            <button className="chip">Jonatan Spang</button>
            <button className="chip">Lufthavn</button>
            <button className="chip">Rasmus Stoklund</button>
          </div>
        </div>
      </aside>
    </div>
  );
}
