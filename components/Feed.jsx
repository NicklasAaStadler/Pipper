import React, {
  useImperativeHandle,
  forwardRef,
  useRef,
  useState,
  useEffect,
  useReducer,
} from "react";

// tid der vises i m,h,d format

function timeAgo(isoString) {
  const diff = Date.now() - new Date(isoString).getTime();
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (seconds < 60) return "now";
  if (minutes < 60) return `${minutes}m`;
  if (hours < 24) return `${hours}h`;
  return `${days}d`;
}

// Feed-komponenten viser en strøm af 'pips' (indlæg) og en editor til at oprette nye.
// Den bruger `forwardRef` til at give forældrekomponenter adgang til `focusComposer`-metoden.
const Feed = forwardRef(function Feed({ username, avatarUrl }, ref) {
  // State til at administrere den aktive fane ('discover' eller 'following').
  const [tab, setTab] = useState("discover");
  // State til at holde teksten i 'pip'-editoren.
  const [text, setText] = useState("");
  const [pips, setPips] = useState([]);
  const textareaRef = useRef(null);

  // Bruger `useReducer` som en måde at tvinge en gen-rendering af komponenten.
  const [, force] = useReducer((x) => x + 1, 0);
  useEffect(() => {
    const id = setInterval(force, 30000); // opdatere hvert 30. sekund
    return () => clearInterval(id);
  }, []);

  useImperativeHandle(ref, () => ({
    focusComposer() {
      textareaRef.current?.focus();
      textareaRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    },
  }));

  // Funktion til at poste et nyt 'pip'.
  const post = () => {
    if (!text.trim()) return;
    const newPip = {
      id: Date.now(),
      user: username,
      body: text.trim(),
      at: new Date().toISOString(), // ISO for timeAgo
      avatarUrl,
    };
    setPips([newPip, ...pips]);
    setText("");
  };

  return (
    <div className="feed-wrap">
      {/* Faneblade til at skifte mellem 'Discover' og 'Following' feeds. */}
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

      <div className="feed">
        {/* Kort til at skrive et nyt 'pip'. */}
        <div className="card">
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <img
              src={avatarUrl}
              alt={`${username} avatar`}
              style={{ width: 36, height: 36, borderRadius: "50%" }}
            />
            <div style={{ opacity: 0.8 }}>
              Posting as <strong>{username}</strong>
            </div>
          </div>

          <textarea
            ref={textareaRef}
            rows={3}
            placeholder="What's happening?"
            value={text}
            onChange={(e) => setText(e.target.value)}
            style={{
              width: "100%",
              display: "block",
              padding: "10px 12px",
              borderRadius: 10,
              border: "1px solid #2a3744",
              background: "#0b1116",
              color: "var(--text)",
              resize: "vertical",
            }}
          />
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 10 }}>
            <button className="btn primary" onClick={post}>Pip</button>
          </div>
        </div>

        {/* Viser listen af 'pips' baseret på den valgte fane. */}
        {tab === "discover" &&
          pips.map((p) => (
            <div key={p.id} className="card">
              <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 6 }}>
                <img
                  src={p.avatarUrl}
                  alt={`${p.user} avatar`}
                  style={{ width: 36, height: 36, borderRadius: "50%" }}
                />
                <div>
                  <strong>{p.user}</strong>
                  <span style={{ opacity: 0.6, marginLeft: 8 }}>{timeAgo(p.at)}</span>
                </div>
              </div>
              <div>{p.body}</div>
            </div>
          ))}

        {/* Vises når 'following'-fanen er valgt, og der ikke er nogen fulgte pips. */}
        {tab === "following" && (
          <div className="card empty">
            <div className="muted">You're not following anyone yet. Find some people to follow!</div>
          </div>
        )}
      </div>
    </div>
  );
});

export default Feed;
