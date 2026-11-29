
"use client";
import { useEffect, useState } from "react";

const tools = [
  { label: "Flashcards", href: "/flashcards", icon: "cards" },
  { label: "Notes", href: "/study/notes", icon: "notes" },
  { label: "Quizzes", href: "/quiz", icon: "quiz" },
];

function Icon({ name, size = 27 }) {
  const common = { width: size, height: size, viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
  const paths = {
    cards: <><rect x="9" y="8" width="25" height="31" rx="5"/><path d="M15 16h13M15 22h13M15 28h8"/><path d="M35 14h3a3 3 0 0 1 3 3v21a3 3 0 0 1-3 3H17"/></>,
    notes: <><path d="M13 6h18l7 7v29H13z"/><path d="M31 6v8h7M19 21h13M19 27h13M19 33h8"/></>,
    quiz: <><rect x="7" y="7" width="34" height="34" rx="10"/><path d="m16 24 5 5 11-12"/></>,
    book: <><path d="M7 11c7-3 12-2 17 2v27c-5-4-10-5-17-2z"/><path d="M41 11c-7-3-12-2-17 2v27c5-4 10-5 17-2z"/><path d="M12 18h6M12 24h6M30 18h6M30 24h6"/></>,
    profile: <><circle cx="24" cy="17" r="7"/><path d="M10 41a14 14 0 0 1 28 0"/></>,
  };
  return <svg {...common}>{paths[name] || paths.book}</svg>;
}

function FeatureArtwork() {
  return <svg className="mb-home-art" viewBox="0 0 260 210" aria-hidden="true">
    <circle cx="136" cy="108" r="77" fill="#204A32"/>
    <circle cx="136" cy="108" r="55" stroke="#70977A" strokeWidth="1.5" fill="none"/>
    <ellipse cx="136" cy="108" rx="28" ry="76" transform="rotate(38 136 108)" stroke="#A7C7AE" strokeWidth="1.5" fill="none"/>
    <ellipse cx="136" cy="108" rx="28" ry="76" transform="rotate(-38 136 108)" stroke="#A7C7AE" strokeWidth="1.5" fill="none"/>
    <circle cx="136" cy="108" r="10" fill="#DDE9DE"/>
    <circle cx="203" cy="52" r="6" fill="#F58B69"/>
    <circle cx="68" cy="153" r="3" fill="#B8D2BE"/>
  </svg>;
}

export default function StudyPage() {
  const [greeting, setGreeting] = useState("Welcome back.");
  useEffect(() => {
    const hour = new Date().getHours();
    setGreeting(hour < 12 ? "Good morning." : hour < 18 ? "Good afternoon." : "Good evening.");
  }, []);

  return <main className="mb-home-v4">
    <header className="mb-home-v4-header">
      <a href="/study" className="mb-home-v4-brand" aria-label="Mah Buddy Home">
        <img src="/mah-buddy-logo.svg" alt="Mah Buddy" width="42" height="42"/>
        <span className="mb-home-v4-brand-copy"><strong>Mah Buddy</strong><small>YOUR LEARNING SPACE</small></span>
      </a>
      <a href="/profile" className="mb-home-v4-profile" aria-label="Open profile"><Icon name="profile" size={21}/></a>
    </header>
    <div className="mb-home-v4-content">
      <section className="mb-home-v4-welcome">
        <span className="mb-home-v4-eyebrow">A SPACE TO LEARN AND GROW</span>
        <h1>{greeting}</h1>
        <p>Make room for new ideas. Learn at your own pace.</p>
      </section>
      <section className="mb-home-v4-feature" aria-labelledby="mb-home-v4-feature-title">
        <div className="mb-home-v4-feature-copy">
          <span className="mb-home-v4-feature-label">YOUR STUDY SPACE</span>
          <h2 id="mb-home-v4-feature-title">Make room for<br/>new ideas.</h2>
          <p>Your subjects, your tools, your own pace.</p>
          <a href="/library" className="mb-home-v4-feature-link">Explore resources</a>
        </div>
        <FeatureArtwork/>
      </section>
      <section className="mb-home-v4-tools" aria-labelledby="mb-home-v4-tools-title">
        <div className="mb-home-v4-section-head">
          <span className="mb-home-v4-eyebrow">READY WHEN YOU ARE</span>
          <h2 id="mb-home-v4-tools-title">Study tools</h2>
        </div>
        <div className="mb-home-v4-tool-grid">
          {tools.map(tool => <a href={tool.href} className="mb-home-v4-tool" key={tool.label}>
            <span className="mb-home-v4-tool-icon"><Icon name={tool.icon} size={29}/></span>
            <span className="mb-home-v4-tool-label">{tool.label}</span>
          </a>)}
        </div>
      </section>
      <a href="/study/progress" className="mb-home-v4-continue">
        <span className="mb-home-v4-continue-icon"><Icon name="book" size={25}/></span>
        <span className="mb-home-v4-continue-copy">
          <small>YOUR LEARNING JOURNEY</small>
          <strong>Continue learning</strong>
          <span>Pick up from your recent study activity.</span>
        </span>
      </a>
    </div>
    <style jsx>{`
      .mb-home-v4{--home-bg:#0B0F0C;--home-surface:#121713;--home-card:#151B17;--home-border:#29332C;--home-text:#F2F5F2;--home-muted:#9BA79E;--home-green:#D6E5D9;min-height:100dvh;padding:0 0 calc(110px + env(safe-area-inset-bottom));overflow:hidden;background:var(--home-bg);color:var(--home-text);font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased}
      .mb-home-v4-header{position:sticky;top:0;z-index:30;display:flex;align-items:center;justify-content:space-between;min-height:70px;padding:0 max(18px,calc((100vw - 760px)/2));border-bottom:1px solid rgba(220,232,222,.08);background:rgba(11,15,12,.94);backdrop-filter:blur(20px)}
      .mb-home-v4-brand{display:flex;align-items:center;gap:10px;color:var(--home-text);text-decoration:none}
      .mb-home-v4-brand img{display:block;width:42px;height:42px;object-fit:contain}
      .mb-home-v4-brand-copy{display:flex;flex-direction:column;gap:3px}
      .mb-home-v4-brand-copy strong{font-size:15px;font-weight:600;letter-spacing:-.035em}
      .mb-home-v4-brand-copy small{color:#87958B;font-size:8px;font-weight:600;letter-spacing:.13em}
      .mb-home-v4-profile{display:grid;place-items:center;width:42px;height:42px;border:1px solid var(--home-border);border-radius:15px;background:var(--home-card);color:var(--home-green);text-decoration:none;transition:background .18s,border-color .18s,transform .18s}
      .mb-home-v4-profile:hover{background:#202922;border-color:#405346;transform:translateY(-1px)}
      .mb-home-v4-content{width:min(100%,760px);margin:0 auto;padding:31px 20px 36px}
      .mb-home-v4-welcome{margin:4px 0 25px}
      .mb-home-v4-eyebrow{color:#A8B9AC;font-size:9px;font-weight:600;letter-spacing:.13em}
      .mb-home-v4-welcome h1{margin:13px 0 8px;color:var(--home-text);font-size:clamp(35px,8vw,46px);font-weight:550;line-height:1.05;letter-spacing:-.065em}
      .mb-home-v4-welcome p{margin:0;color:var(--home-muted);font-size:13px;line-height:1.6}
      .mb-home-v4-feature{position:relative;display:flex;align-items:center;min-height:252px;overflow:hidden;border:1px solid #294331;border-radius:26px;background:#17271D}
      .mb-home-v4-feature-copy{position:relative;z-index:1;width:68%;padding:28px 0 28px 25px}
      .mb-home-v4-feature-label{color:#A9C9B1;font-size:8px;font-weight:650;letter-spacing:.14em}
      .mb-home-v4-feature h2{margin:13px 0 9px;color:#F2F7F3;font-size:clamp(27px,6vw,35px);font-weight:550;line-height:1.05;letter-spacing:-.06em}
      .mb-home-v4-feature p{max-width:230px;margin:0 0 18px;color:#B5C8BA;font-size:11px;line-height:1.55}
      .mb-home-v4-feature-link{display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:0 15px;border:1px solid #D4E3D7;border-radius:12px;background:#DCE9DE;color:#183B27;font-size:11px;font-weight:600;text-decoration:none;transition:background .18s,transform .18s}
      .mb-home-v4-feature-link:hover{background:#F0F6F0;transform:translateY(-1px)}
      .mb-home-art{position:absolute;right:-23px;bottom:-13px;width:53%;max-width:260px;height:auto;pointer-events:none}
      .mb-home-v4-tools{margin-top:34px}
      .mb-home-v4-section-head{margin-bottom:15px}
      .mb-home-v4-section-head h2{margin:6px 0 0;color:var(--home-text);font-size:23px;font-weight:550;letter-spacing:-.045em}
      .mb-home-v4-tool-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:11px}
      .mb-home-v4-tool{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-width:0;min-height:125px;padding:15px 8px;border:1px solid var(--home-border);border-radius:20px;background:var(--home-card);color:var(--home-text);text-decoration:none;transition:transform .18s,border-color .18s,background .18s}
      .mb-home-v4-tool:hover{transform:translateY(-2px);border-color:#46564A;background:#19211B}
      .mb-home-v4-tool-icon{display:grid;place-items:center;width:57px;height:57px;border:1px solid #35443A;border-radius:18px;background:#202A23;color:#D8E5DA}
      .mb-home-v4-tool-label{color:#E9EEE9;font-size:12px;font-weight:550;text-align:center;letter-spacing:-.015em}
      .mb-home-v4-continue{display:flex;align-items:center;gap:14px;margin-top:16px;padding:17px;border:1px solid var(--home-border);border-radius:20px;background:var(--home-surface);color:var(--home-text);text-decoration:none;transition:border-color .18s,background .18s}
      .mb-home-v4-continue:hover{border-color:#46564A;background:#171D18}
      .mb-home-v4-continue-icon{display:grid;place-items:center;flex:0 0 48px;width:48px;height:48px;border:1px solid #35443A;border-radius:16px;background:#202A23;color:#B9D0BF}
      .mb-home-v4-continue-copy{display:flex;flex-direction:column;gap:5px;min-width:0}
      .mb-home-v4-continue-copy small{color:#89978D;font-size:8px;font-weight:650;letter-spacing:.12em}
      .mb-home-v4-continue-copy strong{color:var(--home-text);font-size:14px;font-weight:600;letter-spacing:-.025em}
      .mb-home-v4-continue-copy span{color:var(--home-muted);font-size:10px;line-height:1.45}
      @media(min-width:700px){.mb-home-v4-content{padding:40px 28px 44px}.mb-home-v4-welcome{margin-bottom:29px}.mb-home-v4-feature{min-height:280px}.mb-home-v4-feature-copy{padding-left:34px}.mb-home-art{right:5px;bottom:-20px;width:42%}.mb-home-v4-tool{min-height:145px}.mb-home-v4-tool-icon{width:64px;height:64px;border-radius:20px}}
      @media(max-width:390px){.mb-home-v4-content{padding:26px 14px 30px}.mb-home-v4-feature{min-height:238px;border-radius:22px}.mb-home-v4-feature-copy{width:75%;padding-left:19px}.mb-home-v4-feature h2{font-size:27px}.mb-home-art{right:-40px;width:58%;opacity:.88}.mb-home-v4-tool-grid{gap:8px}.mb-home-v4-tool{min-height:116px;border-radius:17px}.mb-home-v4-tool-icon{width:51px;height:51px;border-radius:16px}}
      @media(prefers-reduced-motion:reduce){.mb-home-v4 *{animation:none!important;transition:none!important}}
      :global(html[data-theme="light"]) .mb-home-v4{--home-bg:#F7F9F6;--home-surface:#FFFFFF;--home-card:#FFFFFF;--home-border:#E2E9E2;--home-text:#17231C;--home-muted:#718077;background:var(--home-bg);color:var(--home-text)}
      :global(html[data-theme="light"]) .mb-home-v4-header{border-bottom-color:rgba(28,65,43,.08);background:rgba(250,252,249,.94)}
      :global(html[data-theme="light"]) .mb-home-v4-profile{background:#FFFFFF;color:#174B35}
      :global(html[data-theme="light"]) .mb-home-v4-profile:hover{background:#EDF4EE;border-color:#C9D9CC}
      :global(html[data-theme="light"]) .mb-home-v4-welcome h1{color:#17231C}
      :global(html[data-theme="light"]) .mb-home-v4-tool{background:#FFFFFF;color:#17231C}
      :global(html[data-theme="light"]) .mb-home-v4-tool:hover{background:#F1F6F1;border-color:#C9D9CC}
      :global(html[data-theme="light"]) .mb-home-v4-tool-icon{border-color:#DCE7DD;background:#EEF4EE;color:#174B35}
      :global(html[data-theme="light"]) .mb-home-v4-tool-label{color:#17231C}
      :global(html[data-theme="light"]) .mb-home-v4-continue{background:#FFFFFF}
      :global(html[data-theme="light"]) .mb-home-v4-continue:hover{background:#F1F6F1;border-color:#C9D9CC}
      :global(html[data-theme="light"]) .mb-home-v4-continue-icon{border-color:#DCE7DD;background:#EEF4EE;color:#174B35}
    `}</style>
  </main>;
}
