import { Activity, BarChart3, Compass, Crown, Lightbulb, Search, Users, Video } from "lucide-react";

const nav = [
  { label: "Overview", icon: BarChart3 },
  { label: "My creator", icon: Activity },
  { label: "Video research", icon: Video },
  { label: "Competitors", icon: Users },
  { label: "Trend discovery", icon: Compass },
  { label: "Content ideas", icon: Lightbulb },
];

export default function App() {
  return <div className="shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark">T</span><span>TikTok <b>Intelligence</b></span></div>
      <div className="workspace-label">WORKSPACE</div>
      <nav>{nav.map(({ label, icon: Icon }, i) => <a className={i === 0 ? "active" : ""} href="#" key={label}><Icon size={18}/>{label}</a>)}</nav>
      <div className="side-bottom"><div className="plan"><Crown size={18}/><div><b>Creator plan</b><small>KSh 100 / 7 days</small></div></div><small className="muted">Your research, made clearer.</small></div>
    </aside>
    <main className="main">
      <header><div><div className="eyebrow">CREATOR WORKSPACE</div><h1>Overview</h1><p className="muted">Understand what is working and plan what to create next.</p></div><button className="primary"><Search size={16}/> Start researching</button></header>
      <section className="welcome"><div><div className="eyebrow light">YOUR CREATOR GROWTH DESK</div><h2>Turn TikTok research into<br/>your next great video.</h2><p>Save videos, compare performance and find content opportunities.</p><button className="white-button">Explore research tools</button></div><div className="orb"><BarChart3 size={76}/></div></section>
      <section className="section-head"><div><h2>Research snapshot</h2><p className="muted">Your collected research will appear here.</p></div><span className="sample-tag">STARTER WORKSPACE</span></section>
      <section className="metrics">
        {[["Videos researched","0","Video"],["Creators tracked","0","Creator"],["Insights generated","0","Insight"],["Reports created","0","Report"]].map(([label,value,kind])=><article className="metric" key={kind}><span>{label}</span><strong>{value}</strong><small>Ready for your first {kind.toLowerCase()}</small></article>)}
      </section>
      <section className="lower-grid"><article className="panel"><div className="panel-title"><h3>Research activity</h3><span className="muted">Last 7 days</span></div><div className="empty-chart"><Activity size={30}/><b>No research activity yet</b><span>Collect a public video to begin building your insights.</span></div></article><article className="panel"><div className="panel-title"><h3>Next steps</h3><span className="muted">Getting started</span></div><ul className="steps"><li><span>01</span><div><b>Set up your creator workspace</b><small>Choose the creator profile you want to study.</small></div></li><li><span>02</span><div><b>Install the research extension</b><small>Collect visible video information while browsing.</small></div></li><li><span>03</span><div><b>Build your first insight</b><small>Compare videos and spot repeatable patterns.</small></div></li></ul></article></section>
      <footer>Independent creator research toolkit · Not affiliated with TikTok.</footer>
    </main>
  </div>;
}
