import { useState, useEffect, useRef } from "react";

/* ─── DESIGN TOKENS ─── */
const C = {
  bg: "#0D0D0F", surface: "#16161A", card: "#1E1E24", border: "#2A2A35",
  accent: "#FF6B2B", gold: "#F5C842", teal: "#2ECFB0", purple: "#A78BFA",
  text: "#F0EEE8", muted: "#7A7A8C", danger: "#FF4444",
};
const F = { display: "'Playfair Display', serif", body: "'DM Sans', sans-serif", mono: "'JetBrains Mono', monospace" };

/* ─── MOCK DATA ─── */
const PHOTOS = [
  { id: 1, url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80", title: "Golden Hour @ Bromo", user: "RizalShots", country: "🇮🇩", likes: 342, camera: "Sony A7IV", lens: "24-70mm f/2.8", aperture: "f/4", shutter: "1/200s", iso: "ISO 200", comments: 28 },
  { id: 2, url: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=600&q=80", title: "Neon Nights KL", user: "KLStreetPhoto", country: "🇲🇾", likes: 891, camera: "Fuji X-T5", lens: "23mm f/2", aperture: "f/2", shutter: "1/60s", iso: "ISO 3200", comments: 64 },
  { id: 3, url: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&q=80", title: "Merlion at Dawn", user: "SunriseShooter", country: "🇸🇬", likes: 1204, camera: "Nikon Z8", lens: "14-24mm f/2.8", aperture: "f/8", shutter: "2s", iso: "ISO 64", comments: 97 },
  { id: 4, url: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=80", title: "Bangkok Temple Light", user: "BangkokFrame", country: "🇹🇭", likes: 567, camera: "Canon R5", lens: "85mm f/1.4", aperture: "f/2.8", shutter: "1/500s", iso: "ISO 400", comments: 43 },
  { id: 5, url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80", title: "Palawan Serenity", user: "IslandEye", country: "🇵🇭", likes: 778, camera: "Sony A7RV", lens: "16-35mm f/2.8", aperture: "f/11", shutter: "1/250s", iso: "ISO 100", comments: 55 },
  { id: 6, url: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=600&q=80", title: "Bali Rice Fields", user: "TropicalLens", country: "🇮🇩", likes: 432, camera: "Fuji GFX 100S", lens: "32-64mm f/4", aperture: "f/8", shutter: "1/100s", iso: "ISO 200", comments: 31 },
];
const LISTINGS = [
  { id: 1, title: "Sony A7IV Body", condition: "Excellent", price: 2800, currency: "SGD", shutter: "12,450", seller: "TechSeller_SG", rating: 4.9, reviews: 87, img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80", country: "🇸🇬", badge: "Verified" },
  { id: 2, title: "Canon RF 85mm f/1.2L", condition: "Like New", price: 2600, currency: "SGD", shutter: "—", seller: "GearHead_MY", rating: 4.7, reviews: 34, img: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&q=80", country: "🇲🇾", badge: "Top Seller" },
  { id: 3, title: "Fujifilm X-T5 + 18-55", condition: "Good", price: 45000, currency: "THB", shutter: "8,200", seller: "FujiLover_TH", rating: 4.5, reviews: 21, img: "https://images.unsplash.com/photo-1581591524425-c7e0978865fc?w=400&q=80", country: "🇹🇭", badge: null },
  { id: 4, title: "DJI Mavic 3 Pro Combo", condition: "Excellent", price: 180000, currency: "PHP", shutter: "—", seller: "DroneKing_PH", rating: 4.8, reviews: 52, img: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&q=80", country: "🇵🇭", badge: "Verified" },
];
const FORUMS = [
  { id: 1, title: "Best mirrorless for travel in SEA humidity?", category: "Gear Talk", replies: 47, views: 1230, lastActive: "2m ago", pinned: true, hot: true },
  { id: 2, title: "Shooting street photography in Bangkok — tips?", category: "Technique", replies: 28, views: 890, lastActive: "15m ago", hot: true },
  { id: 3, title: "Anyone tried the new Tamron 17-50 f/4 for Sony?", category: "Lens Reviews", replies: 13, views: 445, lastActive: "1h ago" },
  { id: 4, title: "Singapore Photography Society monthly meetup — July", category: "Events", replies: 34, views: 2100, lastActive: "3h ago" },
  { id: 5, title: "Post your best golden hour shots from SEA 🌅", category: "Share & Critique", replies: 156, views: 5400, lastActive: "5m ago", hot: true },
  { id: 6, title: "Lightroom vs Capture One for Fuji colours?", category: "Post Processing", replies: 89, views: 3200, lastActive: "30m ago" },
];
const JOBS = [
  { id: 1, title: "Wedding Photographer", type: "Freelance", budget: "SGD 2,500–4,000/day", location: "Singapore", posted: "2d ago", tags: ["Wedding", "Events"], urgent: true },
  { id: 2, title: "E-commerce Product Shooter", type: "Contract", budget: "MYR 3,500/mo", location: "Kuala Lumpur", posted: "1d ago", tags: ["Product", "Studio"] },
  { id: 3, title: "Travel Content Creator (SEA)", type: "Full-time", budget: "USD 3,000–4,500/mo", location: "Remote", posted: "5h ago", tags: ["Travel", "Social Media"] },
  { id: 4, title: "Studio Assistant / 2nd Shooter", type: "Part-time", budget: "THB 800/day", location: "Bangkok", posted: "3d ago", tags: ["Assistant", "Fashion"] },
];
const CHAT_CONTACTS = [
  { id: 1, name: "TechSeller_SG", country: "🇸🇬", lastMsg: "Yes it's still available!", time: "2m", unread: 2, avatar: "T", about: "Sony A7IV Body" },
  { id: 2, name: "GearHead_MY", country: "🇲🇾", lastMsg: "I can do SGD 2,400 final", time: "1h", unread: 0, avatar: "G", about: "Canon RF 85mm" },
  { id: 3, name: "RizalShots", country: "🇮🇩", lastMsg: "Thanks for following! 🙏", time: "3h", unread: 1, avatar: "R", about: "" },
  { id: 4, name: "IslandEye", country: "🇵🇭", lastMsg: "Shot with a CPL filter on top", time: "1d", unread: 0, avatar: "I", about: "Re: Palawan Serenity" },
];
const CAT_COLORS = { "Gear Talk": "#FF6B2B", "Technique": "#2ECFB0", "Lens Reviews": "#F5C842", "Events": "#A78BFA", "Share & Critique": "#FB7185", "Post Processing": "#60A5FA" };
const ONBOARD_STEPS = [
  { icon: "📸", title: "Welcome to SnapCraft SEA", subtitle: "The photography community built for Southeast Asia", bg: "linear-gradient(160deg,#FF6B2B22,#0D0D0F)" },
  { icon: "🌏", title: "Choose Your Country", subtitle: "We'll show you local listings, events & photographers", bg: "linear-gradient(160deg,#2ECFB0 22,#0D0D0F)" },
  { icon: "🛒", title: "Buy & Sell Gear", subtitle: "Trusted marketplace with multi-currency support across SEA", bg: "linear-gradient(160deg,#F5C84222,#0D0D0F)" },
  { icon: "🤖", title: "AI Photo Critique", subtitle: "Get instant feedback on your shots from our AI coach", bg: "linear-gradient(160deg,#A78BFA22,#0D0D0F)" },
];

/* ─── CLAUDE API CALL ─── */
async function callClaude(systemPrompt, userMsg) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: systemPrompt,
      messages: [{ role: "user", content: userMsg }],
    }),
  });
  const data = await res.json();
  return data.content?.[0]?.text || "Sorry, couldn't get a response.";
}

/* ─── GLOBAL CSS ─── */
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&family=JetBrains+Mono:wght@400&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
  ::-webkit-scrollbar { display: none; }
  button { cursor: pointer; border: none; background: none; color: inherit; font-family: inherit; }
  input, textarea { font-family: inherit; }
  @keyframes fadeUp { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:translateY(0); } }
  @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
  @keyframes slideUp { from { transform:translateY(100%); opacity:0; } to { transform:translateY(0); opacity:1; } }
  @keyframes slideRight { from { transform:translateX(-30px); opacity:0; } to { transform:translateX(0); opacity:1; } }
  @keyframes pulse { 0%,100% { transform:scale(1); } 50% { transform:scale(1.18); } }
  @keyframes spin { to { transform:rotate(360deg); } }
  @keyframes toast { 0%{opacity:0;transform:translateY(-10px)} 15%{opacity:1;transform:translateY(0)} 85%{opacity:1} 100%{opacity:0} }
  @keyframes typingDot { 0%,80%,100%{opacity:0.2;transform:scale(0.8)} 40%{opacity:1;transform:scale(1)} }
  .fu { animation: fadeUp 0.38s ease both; }
  .ch:active { transform: scale(0.96); }
  .ch { transition: transform 0.15s ease; cursor: pointer; }
`;

/* ═══════════════════════════════════════════════════════ */
export default function App() {
  const [onboarded, setOnboarded] = useState(false);
  const [tab, setTab] = useState("home");
  const [liked, setLiked] = useState(new Set());
  const [saved, setSaved] = useState(new Set());
  const [photoModal, setPhotoModal] = useState(null);
  const [listingModal, setListingModal] = useState(null);
  const [toast, setToast] = useState(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [chatContact, setChatContact] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2800); };
  const toggleLike = (id) => setLiked(p => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const toggleSave = (id) => {
    setSaved(p => { const n = new Set(p); const adding = !n.has(id); adding ? n.add(id) : n.delete(id); showToast(adding ? "Saved to wishlist ✓" : "Removed from wishlist"); return n; });
  };

  if (!onboarded) return <Onboarding onDone={() => setOnboarded(true)} />;

  return (
    <div style={{ fontFamily: F.body, background: C.bg, color: C.text, minHeight: "100vh", maxWidth: 430, margin: "0 auto", position: "relative", overflowX: "hidden" }}>
      <style>{CSS}</style>

      {/* Status bar */}
      <div style={{ background: C.surface, padding: "10px 20px 6px", display: "flex", justifyContent: "space-between", fontSize: 12, color: C.muted, borderBottom: `1px solid ${C.border}` }}>
        <span style={{ fontFamily: F.mono }}>9:41</span>
        <div style={{ display: "flex", gap: 6 }}>▂▄▆ WiFi 🔋</div>
      </div>

      {/* Header */}
      <div style={{ background: C.surface, padding: "12px 18px 10px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${C.border}`, position: "sticky", top: 0, zIndex: 60 }}>
        <div>
          <div style={{ fontFamily: F.display, fontSize: 21, fontWeight: 700, letterSpacing: "-0.5px" }}>Snap<span style={{ color: C.accent }}>Craft</span></div>
          <div style={{ fontSize: 9, color: C.muted, letterSpacing: 2, textTransform: "uppercase" }}>Southeast Asia</div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => setSearchOpen(true)} style={{ width: 36, height: 36, borderRadius: 18, background: C.card, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, border: `1px solid ${C.border}` }}>🔍</button>
          <button onClick={() => setUploadOpen(true)} style={{ width: 36, height: 36, borderRadius: 18, background: C.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>+</button>
        </div>
      </div>

      {/* Main content */}
      <div style={{ height: "calc(100vh - 172px)", overflowY: "auto", paddingBottom: 20 }}>
        {tab === "home"    && <HomeTab photos={PHOTOS} liked={liked} toggleLike={toggleLike} setPhotoModal={setPhotoModal} />}
        {tab === "market"  && <MarketTab listings={LISTINGS} saved={saved} toggleSave={toggleSave} setListingModal={setListingModal} showToast={showToast} />}
        {tab === "forum"   && <ForumTab />}
        {tab === "jobs"    && <JobsTab showToast={showToast} />}
        {tab === "chat"    && <ChatListTab contacts={CHAT_CONTACTS} setChatContact={setChatContact} />}
        {tab === "profile" && <ProfileTab liked={liked} saved={saved} />}
      </div>

      {/* Bottom Nav */}
      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, background: C.surface, borderTop: `1px solid ${C.border}`, display: "flex", padding: "6px 0 18px", zIndex: 60 }}>
        {[["home","📸","Photos"],["market","🛒","Market"],["forum","💬","Forum"],["jobs","💼","Jobs"],["chat","✉️","Chat"],["profile","👤","Me"]].map(([id, icon, label]) => (
          <button key={id} onClick={() => setTab(id)} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 2, padding: "4px 0", position: "relative" }}>
            {id === "chat" && CHAT_CONTACTS.some(c => c.unread > 0) && (
              <div style={{ position: "absolute", top: 0, right: "18%", width: 8, height: 8, borderRadius: 4, background: C.danger, border: `2px solid ${C.surface}` }} />
            )}
            <div style={{ fontSize: 20, filter: tab === id ? "none" : "grayscale(80%) opacity(0.45)", transition: "filter 0.2s" }}>{icon}</div>
            <div style={{ fontSize: 9, fontWeight: tab === id ? 700 : 400, color: tab === id ? C.accent : C.muted, letterSpacing: 0.3 }}>{label}</div>
            {tab === id && <div style={{ width: 16, height: 2, background: C.accent, borderRadius: 2 }} />}
          </button>
        ))}
      </div>

      {/* Modals */}
      {photoModal   && <PhotoModal photo={photoModal} onClose={() => setPhotoModal(null)} liked={liked.has(photoModal.id)} toggleLike={toggleLike} showToast={showToast} />}
      {listingModal && <ListingModal listing={listingModal} onClose={() => setListingModal(null)} saved={saved.has(listingModal.id)} toggleSave={toggleSave} showToast={showToast} setChatContact={setChatContact} setTab={setTab} />}
      {uploadOpen   && <UploadFlow onClose={() => setUploadOpen(false)} showToast={showToast} />}
      {chatContact  && <ChatThread contact={chatContact} onClose={() => setChatContact(null)} />}
      {searchOpen   && <SearchOverlay onClose={() => setSearchOpen(false)} photos={PHOTOS} listings={LISTINGS} forums={FORUMS} setPhotoModal={setPhotoModal} setListingModal={setListingModal} setSearchOpen={setSearchOpen} />}

      {/* Toast */}
      {toast && (
        <div style={{ position: "fixed", top: 72, left: "50%", transform: "translateX(-50%)", background: C.teal, color: "#0D0D0F", padding: "10px 20px", borderRadius: 24, fontWeight: 700, fontSize: 13, zIndex: 999, animation: "toast 2.8s ease forwards", whiteSpace: "nowrap", boxShadow: `0 4px 20px ${C.teal}55` }}>
          {toast}
        </div>
      )}
    </div>
  );
}

/* ─── ONBOARDING ─── */
function Onboarding({ onDone }) {
  const [step, setStep] = useState(0);
  const [country, setCountry] = useState(null);
  const countries = ["🇸🇬 Singapore", "🇲🇾 Malaysia", "🇮🇩 Indonesia", "🇹🇭 Thailand", "🇵🇭 Philippines", "🇻🇳 Vietnam"];
  const s = ONBOARD_STEPS[step];

  return (
    <div style={{ fontFamily: F.body, background: C.bg, color: C.text, minHeight: "100vh", maxWidth: 430, margin: "0 auto", display: "flex", flexDirection: "column" }}>
      <style>{CSS}</style>
      <div style={{ flex: 1, background: s.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 32, textAlign: "center", animation: "fadeIn 0.4s ease" }}>
        <div style={{ fontSize: 80, marginBottom: 24, animation: "fadeUp 0.5s ease" }}>{s.icon}</div>
        <div style={{ fontFamily: F.display, fontSize: 28, fontWeight: 700, marginBottom: 12, lineHeight: 1.25, animation: "fadeUp 0.5s 0.1s ease both" }}>{s.title}</div>
        <div style={{ fontSize: 15, color: C.muted, lineHeight: 1.6, maxWidth: 300, animation: "fadeUp 0.5s 0.2s ease both" }}>{s.subtitle}</div>

        {step === 1 && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 28, width: "100%", animation: "fadeUp 0.5s 0.3s ease both" }}>
            {countries.map(c => (
              <button key={c} onClick={() => setCountry(c)} style={{ background: country === c ? C.accent : C.card, border: `1px solid ${country === c ? C.accent : C.border}`, borderRadius: 14, padding: "12px 8px", fontSize: 14, fontWeight: 600, color: country === c ? "#fff" : C.text, transition: "all 0.2s" }}>{c}</button>
            ))}
          </div>
        )}
      </div>

      {/* Progress dots */}
      <div style={{ display: "flex", justifyContent: "center", gap: 8, padding: "16px 0 8px" }}>
        {ONBOARD_STEPS.map((_, i) => (
          <div key={i} style={{ width: i === step ? 24 : 8, height: 8, borderRadius: 4, background: i === step ? C.accent : C.border, transition: "all 0.3s" }} />
        ))}
      </div>

      <div style={{ padding: "12px 24px 36px", display: "flex", gap: 12 }}>
        {step > 0 && <button onClick={() => setStep(s => s - 1)} style={{ flex: 1, background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 16, fontSize: 15, fontWeight: 600 }}>Back</button>}
        <button
          onClick={() => step < ONBOARD_STEPS.length - 1 ? setStep(s => s + 1) : onDone()}
          style={{ flex: 2, background: `linear-gradient(135deg, ${C.accent}, #FF9B4B)`, borderRadius: 16, padding: 16, fontSize: 16, fontWeight: 700, color: "#fff", opacity: step === 1 && !country ? 0.5 : 1 }}
          disabled={step === 1 && !country}
        >
          {step === ONBOARD_STEPS.length - 1 ? "Get Started →" : "Continue"}
        </button>
      </div>
    </div>
  );
}

/* ─── SEARCH OVERLAY ─── */
function SearchOverlay({ onClose, photos, listings, forums, setPhotoModal, setListingModal, setSearchOpen }) {
  const [q, setQ] = useState("");
  const inputRef = useRef();
  useEffect(() => { setTimeout(() => inputRef.current?.focus(), 100); }, []);

  const lq = q.toLowerCase();
  const pRes = q.length > 1 ? photos.filter(p => p.title.toLowerCase().includes(lq) || p.user.toLowerCase().includes(lq) || p.camera.toLowerCase().includes(lq)) : [];
  const lRes = q.length > 1 ? listings.filter(l => l.title.toLowerCase().includes(lq) || l.seller.toLowerCase().includes(lq)) : [];
  const fRes = q.length > 1 ? forums.filter(f => f.title.toLowerCase().includes(lq) || f.category.toLowerCase().includes(lq)) : [];
  const hasResults = pRes.length + lRes.length + fRes.length > 0;

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 300, background: C.bg, animation: "fadeIn 0.2s ease", display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "14px 16px", display: "flex", gap: 12, alignItems: "center", borderBottom: `1px solid ${C.border}` }}>
        <div style={{ flex: 1, background: C.card, borderRadius: 14, padding: "10px 14px", display: "flex", gap: 10, alignItems: "center", border: `1px solid ${C.border}` }}>
          <span>🔍</span>
          <input ref={inputRef} value={q} onChange={e => setQ(e.target.value)} placeholder="Search photos, gear, forums…" style={{ background: "none", border: "none", outline: "none", color: C.text, fontSize: 15, flex: 1 }} />
          {q && <button onClick={() => setQ("")} style={{ color: C.muted, fontSize: 18 }}>✕</button>}
        </div>
        <button onClick={onClose} style={{ color: C.accent, fontSize: 15, fontWeight: 600 }}>Cancel</button>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "12px 16px" }}>
        {!q && (
          <div>
            <div style={{ fontSize: 12, color: C.muted, marginBottom: 12, textTransform: "uppercase", letterSpacing: 1 }}>Trending Searches</div>
            {["Sony A7IV SEA", "Golden hour Indonesia", "Fuji X-T5 review", "Wedding photographer SG", "Lens reviews 2025"].map(t => (
              <button key={t} onClick={() => setQ(t)} style={{ width: "100%", textAlign: "left", padding: "11px 14px", background: C.card, borderRadius: 12, marginBottom: 8, fontSize: 14, color: C.text, border: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ color: C.muted }}>🔥</span>{t}
              </button>
            ))}
          </div>
        )}

        {q.length > 1 && !hasResults && (
          <div style={{ textAlign: "center", padding: 40, color: C.muted }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🔭</div>
            <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>No results for "{q}"</div>
            <div style={{ fontSize: 13 }}>Try different keywords</div>
          </div>
        )}

        {pRes.length > 0 && (
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 12, color: C.muted, marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>Photos ({pRes.length})</div>
            {pRes.map(p => (
              <div key={p.id} className="ch" onClick={() => { setPhotoModal(p); onClose(); }} style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${C.border}` }}>
                <img src={p.url} alt={p.title} style={{ width: 52, height: 52, borderRadius: 10, objectFit: "cover" }} />
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{p.title}</div>
                  <div style={{ fontSize: 12, color: C.muted }}>@{p.user} {p.country} • {p.camera}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {lRes.length > 0 && (
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 12, color: C.muted, marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>Marketplace ({lRes.length})</div>
            {lRes.map(l => (
              <div key={l.id} className="ch" onClick={() => { setListingModal(l); onClose(); }} style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${C.border}` }}>
                <img src={l.img} alt={l.title} style={{ width: 52, height: 52, borderRadius: 10, objectFit: "cover" }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{l.title}</div>
                  <div style={{ fontSize: 12, color: C.muted }}>@{l.seller} {l.country}</div>
                </div>
                <div style={{ fontFamily: F.display, fontSize: 15, fontWeight: 700, color: C.accent }}>{l.currency} {l.price.toLocaleString()}</div>
              </div>
            ))}
          </div>
        )}

        {fRes.length > 0 && (
          <div>
            <div style={{ fontSize: 12, color: C.muted, marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>Forums ({fRes.length})</div>
            {fRes.map(f => (
              <div key={f.id} className="ch" style={{ padding: "10px 0", borderBottom: `1px solid ${C.border}` }}>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{f.title}</div>
                <div style={{ fontSize: 12, color: CAT_COLORS[f.category] || C.muted }}>{f.category} • {f.replies} replies</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── HOME TAB ─── */
function HomeTab({ photos, liked, toggleLike, setPhotoModal }) {
  const [filter, setFilter] = useState("🌏 All");
  const countries = ["🌏 All", "🇸🇬 SG", "🇲🇾 MY", "🇮🇩 ID", "🇹🇭 TH", "🇵🇭 PH"];
  return (
    <div className="fu">
      <div style={{ padding: "12px 16px 8px", display: "flex", gap: 8, overflowX: "auto" }}>
        {countries.map(c => (
          <button key={c} onClick={() => setFilter(c)} style={{ flexShrink: 0, background: filter === c ? C.accent : C.card, color: filter === c ? "#fff" : C.muted, border: `1px solid ${filter === c ? C.accent : C.border}`, borderRadius: 20, padding: "6px 14px", fontSize: 12, fontWeight: 500 }}>{c}</button>
        ))}
      </div>
      <div style={{ padding: "6px 16px 10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontFamily: F.display, fontSize: 18, fontWeight: 700 }}>Featured Shots</div>
        <button style={{ color: C.accent, fontSize: 13, fontWeight: 600 }}>See all →</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, padding: "0 16px" }}>
        {photos.map((photo, i) => (
          <div key={photo.id} className="ch" onClick={() => setPhotoModal(photo)} style={{ borderRadius: 16, overflow: "hidden", background: C.card, animation: `fadeUp 0.4s ${i * 0.05}s ease both` }}>
            <div style={{ position: "relative" }}>
              <img src={photo.url} alt={photo.title} style={{ width: "100%", height: 155, objectFit: "cover" }} />
              <div style={{ position: "absolute", top: 8, right: 8, background: "rgba(0,0,0,0.65)", borderRadius: 20, padding: "3px 8px", fontSize: 11, backdropFilter: "blur(6px)" }}>{photo.country}</div>
              <div style={{ position: "absolute", bottom: 8, left: 8, background: "rgba(0,0,0,0.65)", borderRadius: 20, padding: "3px 8px", fontSize: 10, backdropFilter: "blur(6px)", color: C.muted }}>{photo.camera}</div>
            </div>
            <div style={{ padding: "10px 12px 12px" }}>
              <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.3, marginBottom: 3 }}>{photo.title}</div>
              <div style={{ fontSize: 11, color: C.muted, marginBottom: 8 }}>@{photo.user}</div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <button onClick={e => { e.stopPropagation(); toggleLike(photo.id); }} style={{ fontSize: 12, color: liked.has(photo.id) ? C.danger : C.muted, display: "flex", alignItems: "center", gap: 4 }}>
                  {liked.has(photo.id) ? "❤️" : "🤍"} {photo.likes + (liked.has(photo.id) ? 1 : 0)}
                </button>
                <span style={{ fontSize: 12, color: C.muted }}>💬 {photo.comments}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ margin: "18px 16px 0", background: `linear-gradient(135deg,${C.accent}22,${C.teal}22)`, border: `1px solid ${C.accent}44`, borderRadius: 16, padding: 16, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, textAlign: "center" }}>
        {[["48.2K","Members"],["3.1M","Photos"],["7","Countries"]].map(([n,l]) => (
          <div key={l}>
            <div style={{ fontFamily: F.display, fontSize: 20, fontWeight: 700, color: C.accent }}>{n}</div>
            <div style={{ fontSize: 11, color: C.muted }}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── MARKET TAB ─── */
function MarketTab({ listings, saved, toggleSave, setListingModal, showToast }) {
  const [cat, setCat] = useState("All");
  return (
    <div className="fu">
      <div style={{ padding: "12px 16px 8px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div style={{ fontFamily: F.display, fontSize: 20, fontWeight: 700 }}>Gear Market</div>
          <button style={{ background: C.accent, color: "#fff", borderRadius: 20, padding: "7px 16px", fontSize: 13, fontWeight: 600 }}>+ List Item</button>
        </div>
        <div style={{ display: "flex", gap: 8, overflowX: "auto" }}>
          {["All","Cameras","Lenses","Drones","Lighting","Accessories"].map(c => (
            <button key={c} onClick={() => setCat(c)} style={{ flexShrink: 0, background: cat === c ? C.accent : C.card, color: cat === c ? "#fff" : C.muted, border: `1px solid ${cat === c ? C.accent : C.border}`, borderRadius: 20, padding: "6px 14px", fontSize: 12 }}>{c}</button>
          ))}
        </div>
      </div>
      <div style={{ padding: "0 16px", display: "flex", flexDirection: "column", gap: 12 }}>
        {listings.map((item, i) => (
          <div key={item.id} className="ch" onClick={() => setListingModal(item)} style={{ background: C.card, borderRadius: 16, overflow: "hidden", border: `1px solid ${C.border}`, animation: `fadeUp 0.4s ${i*0.07}s ease both` }}>
            <div style={{ display: "flex" }}>
              <img src={item.img} alt={item.title} style={{ width: 110, height: 110, objectFit: "cover", flexShrink: 0 }} />
              <div style={{ padding: "12px 14px", flex: 1, position: "relative" }}>
                {item.badge && <div style={{ position: "absolute", top: 10, right: 12, background: item.badge === "Verified" ? C.teal+"22":C.gold+"22", color: item.badge === "Verified" ? C.teal:C.gold, border: `1px solid ${item.badge === "Verified"?C.teal:C.gold}44`, borderRadius: 20, padding: "2px 8px", fontSize: 10, fontWeight: 600 }}>{item.badge === "Verified" ? "✓ " : "★ "}{item.badge}</div>}
                <div style={{ fontSize: 14, fontWeight: 600, paddingRight: 56, marginBottom: 3 }}>{item.title}</div>
                <div style={{ fontSize: 11, color: C.muted, marginBottom: 6 }}>{item.condition} • {item.country}</div>
                <div style={{ fontFamily: F.display, fontSize: 18, fontWeight: 700, color: C.accent, marginBottom: 6 }}>{item.currency} {item.price.toLocaleString()}</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontSize: 11, color: C.muted }}>⭐ {item.rating} ({item.reviews})</div>
                  <button onClick={e => { e.stopPropagation(); toggleSave(item.id); }} style={{ fontSize: 18 }}>{saved.has(item.id) ? "🔖" : "🏷️"}</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── FORUM TAB ─── */
function ForumTab() {
  const [active, setActive] = useState("All");
  const cats = ["All","Gear Talk","Technique","Lens Reviews","Events","Share & Critique","Post Processing"];
  const filtered = active === "All" ? FORUMS : FORUMS.filter(f => f.category === active);
  return (
    <div className="fu">
      <div style={{ padding: "12px 16px 8px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div style={{ fontFamily: F.display, fontSize: 20, fontWeight: 700 }}>Forums</div>
          <button style={{ background: C.accent, color: "#fff", borderRadius: 20, padding: "7px 16px", fontSize: 13, fontWeight: 600 }}>+ Post</button>
        </div>
        <div style={{ display: "flex", gap: 8, overflowX: "auto" }}>
          {cats.map(c => <button key={c} onClick={() => setActive(c)} style={{ flexShrink: 0, background: active === c ? (CAT_COLORS[c]||C.accent) : C.card, color: active === c ? "#fff" : C.muted, border: `1px solid ${active === c ? (CAT_COLORS[c]||C.accent) : C.border}`, borderRadius: 20, padding: "6px 14px", fontSize: 12 }}>{c}</button>)}
        </div>
      </div>
      <div style={{ padding: "0 16px", display: "flex", flexDirection: "column", gap: 10 }}>
        {filtered.map((f, i) => (
          <div key={f.id} className="ch" style={{ background: C.card, borderRadius: 16, padding: "14px 16px", border: `1px solid ${f.pinned ? C.accent+"44" : C.border}`, animation: `fadeUp 0.4s ${i*0.06}s ease both` }}>
            <div style={{ display: "flex", gap: 6, marginBottom: 8, flexWrap: "wrap" }}>
              <div style={{ background: (CAT_COLORS[f.category]||C.accent)+"22", color: CAT_COLORS[f.category]||C.accent, border: `1px solid ${(CAT_COLORS[f.category]||C.accent)}44`, borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 600 }}>{f.category}</div>
              {f.hot && <div style={{ background: "#FF444422", color: C.danger, border: "1px solid #FF444444", borderRadius: 20, padding: "3px 8px", fontSize: 11, fontWeight: 600 }}>🔥 Hot</div>}
              {f.pinned && <div style={{ background: C.gold+"22", color: C.gold, border: `1px solid ${C.gold}44`, borderRadius: 20, padding: "3px 8px", fontSize: 11, fontWeight: 600 }}>📌</div>}
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.4, marginBottom: 10 }}>{f.title}</div>
            <div style={{ display: "flex", gap: 16, fontSize: 12, color: C.muted }}>
              <span>💬 {f.replies}</span><span>👁 {f.views?.toLocaleString()}</span><span style={{ marginLeft: "auto" }}>🕐 {f.lastActive}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── JOBS TAB ─── */
function JobsTab({ showToast }) {
  return (
    <div className="fu">
      <div style={{ padding: "12px 16px 8px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div style={{ fontFamily: F.display, fontSize: 20, fontWeight: 700 }}>Jobs & Gigs</div>
          <button style={{ background: C.accent, color: "#fff", borderRadius: 20, padding: "7px 16px", fontSize: 13, fontWeight: 600 }}>+ Post Job</button>
        </div>
      </div>
      <div style={{ padding: "0 16px", display: "flex", flexDirection: "column", gap: 12 }}>
        {JOBS.map((job, i) => (
          <div key={job.id} className="ch" style={{ background: C.card, borderRadius: 16, padding: 16, border: `1px solid ${job.urgent ? C.accent+"44" : C.border}`, animation: `fadeUp 0.4s ${i*0.07}s ease both` }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 3 }}>{job.title}</div>
                <div style={{ fontSize: 12, color: C.muted }}>📍 {job.location} • 🕐 {job.posted}</div>
              </div>
              {job.urgent && <div style={{ background: C.danger+"22", color: C.danger, border: `1px solid ${C.danger}44`, borderRadius: 20, padding: "3px 8px", fontSize: 11, fontWeight: 600 }}>Urgent</div>}
            </div>
            <div style={{ fontFamily: F.display, fontSize: 17, fontWeight: 700, color: C.teal, marginBottom: 10 }}>{job.budget}</div>
            <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
              <div style={{ background: C.accent+"22", color: C.accent, border: `1px solid ${C.accent}44`, borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 600 }}>{job.type}</div>
              {job.tags?.map(t => <div key={t} style={{ background: C.border, color: C.muted, borderRadius: 20, padding: "3px 10px", fontSize: 11 }}>{t}</div>)}
            </div>
            <button onClick={() => showToast("Application sent! 🎉")} style={{ width: "100%", background: `linear-gradient(135deg,${C.accent},#FF9B4B)`, color: "#fff", borderRadius: 12, padding: "11px 0", fontSize: 14, fontWeight: 700 }}>Apply Now →</button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── CHAT LIST ─── */
function ChatListTab({ contacts, setChatContact }) {
  return (
    <div className="fu">
      <div style={{ padding: "12px 16px 10px" }}>
        <div style={{ fontFamily: F.display, fontSize: 20, fontWeight: 700, marginBottom: 12 }}>Messages</div>
        <div style={{ background: C.card, borderRadius: 14, padding: "10px 14px", display: "flex", gap: 10, alignItems: "center", border: `1px solid ${C.border}` }}>
          <span>🔍</span>
          <input placeholder="Search conversations…" style={{ background: "none", border: "none", outline: "none", color: C.text, fontSize: 14, flex: 1 }} />
        </div>
      </div>
      <div style={{ padding: "0 16px", display: "flex", flexDirection: "column" }}>
        {contacts.map((c, i) => (
          <div key={c.id} className="ch" onClick={() => setChatContact(c)} style={{ display: "flex", gap: 14, padding: "14px 0", borderBottom: `1px solid ${C.border}`, alignItems: "center", animation: `fadeUp 0.4s ${i*0.06}s ease both` }}>
            <div style={{ position: "relative", flexShrink: 0 }}>
              <div style={{ width: 48, height: 48, borderRadius: 24, background: `linear-gradient(135deg,${C.accent},${C.gold})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 700 }}>{c.avatar}</div>
              {c.unread > 0 && <div style={{ position: "absolute", top: -2, right: -2, width: 18, height: 18, borderRadius: 9, background: C.danger, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, border: `2px solid ${C.bg}` }}>{c.unread}</div>}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                <div style={{ fontSize: 14, fontWeight: c.unread > 0 ? 700 : 500 }}>{c.name} {c.country}</div>
                <div style={{ fontSize: 11, color: C.muted }}>{c.time}</div>
              </div>
              {c.about && <div style={{ fontSize: 11, color: C.accent, marginBottom: 2 }}>{c.about}</div>}
              <div style={{ fontSize: 13, color: c.unread > 0 ? C.text : C.muted, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.lastMsg}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── CHAT THREAD ─── */
function ChatThread({ contact, onClose }) {
  const INIT = [
    { from: "them", text: contact.id === 1 ? "Hi! Yes the A7IV is still available 😊" : contact.id === 2 ? "I can let it go for SGD 2,400 final. It's in perfect condition." : contact.id === 3 ? "Thanks for following! Love your shots too 🙏" : "I used a CPL filter + long exposure. Happy to share my settings!" },
    { from: "me", text: contact.id === 1 ? "Great! Can I see more photos of the item?" : contact.id === 2 ? "Does it come with the original box?" : contact.id === 3 ? "Your Bromo shot is incredible!" : "That would be amazing, thank you!" },
    { from: "them", text: contact.id === 1 ? "Sure! I'll send them now. Shutter count is 12,450 only." : contact.id === 2 ? "Yes, full set — box, caps, pouch, manual." : contact.id === 3 ? "Haha thank you! Was there at 4am 😅" : "1/4s, f/11, ISO 64. Tripod is a must!" },
  ];
  const [msgs, setMsgs] = useState(INIT);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef();

  const send = async () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput("");
    setMsgs(p => [...p, { from: "me", text: userMsg }]);
    setTyping(true);
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 50);

    try {
      const reply = await callClaude(
        `You are ${contact.name}, a photographer in Southeast Asia selling gear on SnapCraft, a photography community app. Keep replies short, friendly, and realistic — like a real seller on Carousell or Facebook Marketplace. Context: ${contact.about || "general chat"}. If asked about price, condition, meeting up, or the item — answer naturally. Max 2 sentences.`,
        userMsg
      );
      setTyping(false);
      setMsgs(p => [...p, { from: "them", text: reply }]);
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
    } catch {
      setTyping(false);
      setMsgs(p => [...p, { from: "them", text: "Sorry, I'll get back to you shortly!" }]);
    }
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 300, background: C.bg, display: "flex", flexDirection: "column", animation: "slideUp 0.3s ease" }}>
      {/* Header */}
      <div style={{ background: C.surface, padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, borderBottom: `1px solid ${C.border}` }}>
        <button onClick={onClose} style={{ fontSize: 22, color: C.muted }}>←</button>
        <div style={{ width: 40, height: 40, borderRadius: 20, background: `linear-gradient(135deg,${C.accent},${C.gold})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 700 }}>{contact.avatar}</div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700 }}>{contact.name} {contact.country}</div>
          {contact.about && <div style={{ fontSize: 11, color: C.accent }}>{contact.about}</div>}
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 10 }}>
          <button style={{ fontSize: 20 }}>📞</button><button style={{ fontSize: 20 }}>⋯</button>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: 10 }}>
        {msgs.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.from === "me" ? "flex-end" : "flex-start", animation: `fadeUp 0.3s ease` }}>
            <div style={{ maxWidth: "75%", background: m.from === "me" ? `linear-gradient(135deg,${C.accent},#FF9B4B)` : C.card, borderRadius: m.from === "me" ? "18px 18px 4px 18px" : "18px 18px 18px 4px", padding: "10px 14px", fontSize: 14, lineHeight: 1.5, color: m.from === "me" ? "#fff" : C.text, border: m.from === "them" ? `1px solid ${C.border}` : "none" }}>{m.text}</div>
          </div>
        ))}
        {typing && (
          <div style={{ display: "flex", justifyContent: "flex-start" }}>
            <div style={{ background: C.card, borderRadius: "18px 18px 18px 4px", padding: "12px 18px", border: `1px solid ${C.border}`, display: "flex", gap: 4 }}>
              {[0, 0.2, 0.4].map((d, i) => <div key={i} style={{ width: 8, height: 8, borderRadius: 4, background: C.muted, animation: `typingDot 1.2s ${d}s infinite` }} />)}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{ padding: "12px 16px 24px", background: C.surface, borderTop: `1px solid ${C.border}`, display: "flex", gap: 10, alignItems: "flex-end" }}>
        <div style={{ flex: 1, background: C.card, borderRadius: 20, padding: "10px 16px", border: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 8 }}>
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Type a message…" style={{ background: "none", border: "none", outline: "none", color: C.text, fontSize: 14, flex: 1 }} />
          <button style={{ fontSize: 18 }}>📎</button>
        </div>
        <button onClick={send} style={{ width: 44, height: 44, borderRadius: 22, background: input.trim() ? `linear-gradient(135deg,${C.accent},#FF9B4B)` : C.border, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0, transition: "background 0.2s" }}>➤</button>
      </div>
    </div>
  );
}

/* ─── PHOTO MODAL with AI CRITIQUE ─── */
function PhotoModal({ photo, onClose, liked, toggleLike, showToast }) {
  const [critiqueOpen, setCritiqueOpen] = useState(false);
  const [critique, setCritique] = useState("");
  const [critiqueLoading, setCritiqueLoading] = useState(false);

  const getCritique = async () => {
    setCritiqueOpen(true);
    if (critique) return;
    setCritiqueLoading(true);
    try {
      const result = await callClaude(
        "You are an expert photography coach specialising in Southeast Asian photography. Give concise, encouraging, and technically specific critique. Structure: 1) Strengths (2 points), 2) Improvements (2 points), 3) One pro tip. Keep it under 180 words. Use photography terminology but explain it briefly.",
        `Critique this photo: "${photo.title}" by @${photo.user} from ${photo.country}. Shot with ${photo.camera}, ${photo.lens}, ${photo.aperture}, ${photo.shutter}, ${photo.iso}. It has ${photo.likes} likes and ${photo.comments} comments from the community.`
      );
      setCritique(result);
    } catch {
      setCritique("Unable to load critique. Please try again.");
    }
    setCritiqueLoading(false);
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,0.97)", display: "flex", flexDirection: "column", animation: "slideUp 0.3s ease" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 18px" }}>
        <button onClick={onClose} style={{ fontSize: 22, color: C.muted }}>✕</button>
        <div style={{ fontFamily: F.display, fontSize: 16, fontWeight: 600 }}>{photo.title}</div>
        <button style={{ fontSize: 20 }}>⋯</button>
      </div>

      <img src={photo.url} alt={photo.title} style={{ width: "100%", maxHeight: "46vh", objectFit: "cover" }} />

      <div style={{ flex: 1, overflowY: "auto", padding: "16px 18px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
          <div>
            <div style={{ fontFamily: F.display, fontSize: 19, fontWeight: 700, marginBottom: 3 }}>{photo.title}</div>
            <div style={{ fontSize: 13, color: C.muted }}>@{photo.user} {photo.country}</div>
          </div>
          <button onClick={() => toggleLike(photo.id)} style={{ width: 42, height: 42, borderRadius: 21, background: liked ? C.danger+"22" : C.card, border: `1px solid ${liked ? C.danger : C.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>
            {liked ? "❤️" : "🤍"}
          </button>
        </div>

        {/* EXIF */}
        <div style={{ background: C.card, borderRadius: 14, padding: 14, marginBottom: 14, border: `1px solid ${C.border}` }}>
          <div style={{ fontSize: 11, color: C.muted, marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>EXIF Data</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[["📷", "Camera", photo.camera],["🔭","Lens",photo.lens],["⏱","Shutter",photo.shutter],["💡","ISO",photo.iso],["🔵","Aperture",photo.aperture]].map(([ic,l,v]) => (
              <div key={l}>
                <div style={{ fontSize: 10, color: C.muted }}>{ic} {l}</div>
                <div style={{ fontSize: 13, fontWeight: 600, fontFamily: F.mono }}>{v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Critique button */}
        {!critiqueOpen ? (
          <button onClick={getCritique} style={{ width: "100%", background: `linear-gradient(135deg,${C.purple},#7C3AED)`, color: "#fff", borderRadius: 14, padding: "13px 0", fontSize: 14, fontWeight: 700, marginBottom: 12, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            🤖 Get AI Photo Critique
          </button>
        ) : (
          <div style={{ background: C.purple+"18", border: `1px solid ${C.purple}44`, borderRadius: 14, padding: 16, marginBottom: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <div style={{ fontSize: 18 }}>🤖</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.purple }}>AI Photo Critique</div>
              <button onClick={() => setCritiqueOpen(false)} style={{ marginLeft: "auto", color: C.muted, fontSize: 16 }}>✕</button>
            </div>
            {critiqueLoading ? (
              <div style={{ display: "flex", gap: 6, padding: "8px 0" }}>
                {[0, 0.2, 0.4].map((d, i) => <div key={i} style={{ width: 8, height: 8, borderRadius: 4, background: C.purple, animation: `typingDot 1.2s ${d}s infinite` }} />)}
              </div>
            ) : (
              <div style={{ fontSize: 13, color: C.text, lineHeight: 1.65, whiteSpace: "pre-wrap" }}>{critique}</div>
            )}
          </div>
        )}

        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => showToast("Comment added!")} style={{ flex: 1, background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "11px 0", fontSize: 14, color: C.text }}>💬 {photo.comments}</button>
          <button onClick={() => showToast("Following @" + photo.user)} style={{ flex: 1, background: `linear-gradient(135deg,${C.accent},#FF9B4B)`, borderRadius: 12, padding: "11px 0", fontSize: 14, fontWeight: 700, color: "#fff" }}>Follow</button>
        </div>
      </div>
    </div>
  );
}

/* ─── LISTING MODAL ─── */
function ListingModal({ listing, onClose, saved, toggleSave, showToast, setChatContact, setTab }) {
  const contact = { id: listing.id, name: listing.seller, country: listing.country, lastMsg: "", time: "now", unread: 0, avatar: listing.seller[0].toUpperCase(), about: listing.title };
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,0.97)", display: "flex", flexDirection: "column", animation: "slideUp 0.3s ease" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 18px" }}>
        <button onClick={onClose} style={{ fontSize: 22, color: C.muted }}>✕</button>
        <div style={{ fontFamily: F.display, fontSize: 16, fontWeight: 600 }}>Listing</div>
        <button onClick={() => toggleSave(listing.id)} style={{ fontSize: 22 }}>{saved ? "🔖" : "🏷️"}</button>
      </div>
      <img src={listing.img} alt={listing.title} style={{ width: "100%", height: 220, objectFit: "cover" }} />
      <div style={{ flex: 1, overflowY: "auto", padding: "16px 18px" }}>
        <div style={{ display: "flex", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
          {listing.badge && <div style={{ background: C.teal+"22", color: C.teal, border: `1px solid ${C.teal}44`, borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 600 }}>✓ {listing.badge}</div>}
          <div style={{ background: C.card, color: C.muted, borderRadius: 20, padding: "3px 10px", fontSize: 11, border: `1px solid ${C.border}` }}>{listing.condition}</div>
        </div>
        <div style={{ fontFamily: F.display, fontSize: 22, fontWeight: 700, marginBottom: 4 }}>{listing.title}</div>
        <div style={{ fontSize: 13, color: C.muted, marginBottom: 12 }}>@{listing.seller} {listing.country} • ⭐ {listing.rating} ({listing.reviews} reviews)</div>
        <div style={{ fontFamily: F.display, fontSize: 32, fontWeight: 700, color: C.accent, marginBottom: 16 }}>{listing.currency} {listing.price.toLocaleString()}</div>
        {listing.shutter !== "—" && (
          <div style={{ background: C.card, borderRadius: 12, padding: "12px 16px", marginBottom: 16, border: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between" }}>
            <div style={{ fontSize: 12, color: C.muted }}>Shutter Count</div>
            <div style={{ fontSize: 18, fontFamily: F.mono, color: C.teal }}>{listing.shutter}</div>
          </div>
        )}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <button onClick={() => { onClose(); setChatContact(contact); setTab("chat"); }} style={{ width: "100%", background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: "14px 0", fontSize: 15, fontWeight: 600 }}>💬 Message Seller</button>
          <button onClick={() => showToast("Offer sent! Seller will respond shortly.")} style={{ width: "100%", background: `linear-gradient(135deg,${C.accent},#FF9B4B)`, borderRadius: 14, padding: "14px 0", fontSize: 15, fontWeight: 700, color: "#fff" }}>Buy Now — {listing.currency} {listing.price.toLocaleString()}</button>
        </div>
      </div>
    </div>
  );
}

/* ─── UPLOAD FLOW ─── */
function UploadFlow({ onClose, showToast }) {
  const [step, setStep] = useState(0);
  const [imgPreview, setImgPreview] = useState(null);
  const [form, setForm] = useState({ title: "", camera: "", lens: "", aperture: "", shutter: "", iso: "", country: "", tags: "" });
  const fileRef = useRef();

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => { setImgPreview(ev.target.result); setStep(1); };
    reader.readAsDataURL(file);
  };

  const submit = () => {
    showToast("Photo uploaded successfully! 🎉");
    onClose();
  };

  const STEPS = ["Select Photo", "Add Details", "EXIF & Tags", "Review & Post"];

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 300, background: C.bg, display: "flex", flexDirection: "column", animation: "slideUp 0.3s ease" }}>
      <div style={{ background: C.surface, padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${C.border}` }}>
        <button onClick={onClose} style={{ fontSize: 22, color: C.muted }}>✕</button>
        <div style={{ fontFamily: F.display, fontSize: 16, fontWeight: 600 }}>Upload Photo</div>
        <div style={{ fontSize: 13, color: C.muted }}>{step + 1}/{STEPS.length}</div>
      </div>

      {/* Progress bar */}
      <div style={{ height: 3, background: C.border }}>
        <div style={{ height: "100%", background: `linear-gradient(90deg,${C.accent},#FF9B4B)`, width: `${((step + 1) / STEPS.length) * 100}%`, transition: "width 0.4s ease" }} />
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "20px 18px" }}>
        {/* Step tabs */}
        <div style={{ display: "flex", gap: 6, marginBottom: 20, overflowX: "auto" }}>
          {STEPS.map((s, i) => (
            <div key={s} style={{ flexShrink: 0, padding: "4px 12px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: i === step ? C.accent+"22" : "transparent", color: i === step ? C.accent : i < step ? C.teal : C.muted, border: `1px solid ${i === step ? C.accent : i < step ? C.teal : C.border}` }}>
              {i < step ? "✓ " : ""}{s}
            </div>
          ))}
        </div>

        {/* Step 0: Select photo */}
        {step === 0 && (
          <div style={{ textAlign: "center" }}>
            <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} style={{ display: "none" }} />
            <div onClick={() => fileRef.current?.click()} className="ch" style={{ border: `2px dashed ${C.accent}`, borderRadius: 20, padding: "48px 24px", display: "flex", flexDirection: "column", alignItems: "center", gap: 16, cursor: "pointer" }}>
              <div style={{ fontSize: 56 }}>📷</div>
              <div style={{ fontFamily: F.display, fontSize: 20, fontWeight: 700 }}>Select Your Photo</div>
              <div style={{ color: C.muted, fontSize: 14 }}>Tap to choose from your camera roll</div>
              <button style={{ background: `linear-gradient(135deg,${C.accent},#FF9B4B)`, color: "#fff", borderRadius: 14, padding: "12px 32px", fontSize: 15, fontWeight: 700 }}>Choose Photo</button>
            </div>
            <div style={{ marginTop: 20, display: "flex", gap: 10 }}>
              {["https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&q=60","https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=200&q=60","https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=200&q=60"].map((u, i) => (
                <img key={i} src={u} alt="sample" onClick={() => { setImgPreview(u); setStep(1); }} className="ch" style={{ flex: 1, height: 90, objectFit: "cover", borderRadius: 12, border: `2px solid ${C.border}` }} />
              ))}
            </div>
            <div style={{ fontSize: 12, color: C.muted, marginTop: 8 }}>Or tap a sample photo above to demo the upload flow</div>
          </div>
        )}

        {/* Step 1: Title & description */}
        {step === 1 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {imgPreview && <img src={imgPreview} alt="preview" style={{ width: "100%", height: 200, objectFit: "cover", borderRadius: 16 }} />}
            {[["Photo Title","title","e.g. Golden Hour at Bromo"],["Camera Model","camera","e.g. Sony A7IV"],["Country","country","e.g. Indonesia 🇮🇩"]].map(([label, key, ph]) => (
              <div key={key}>
                <div style={{ fontSize: 12, color: C.muted, marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>{label}</div>
                <input value={form[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} placeholder={ph} style={{ width: "100%", background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "12px 14px", color: C.text, fontSize: 14, outline: "none" }} />
              </div>
            ))}
          </div>
        )}

        {/* Step 2: EXIF */}
        {step === 2 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ fontFamily: F.display, fontSize: 16, fontWeight: 600, marginBottom: 4 }}>Camera Settings</div>
            <div style={{ background: C.card, borderRadius: 14, padding: 14, border: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
              <span style={{ fontSize: 20 }}>✨</span>
              <div style={{ fontSize: 13, color: C.muted }}>EXIF data auto-detected from your photo file</div>
            </div>
            {[["Lens","lens","e.g. 24-70mm f/2.8"],["Aperture","aperture","e.g. f/4"],["Shutter Speed","shutter","e.g. 1/200s"],["ISO","iso","e.g. ISO 200"],["Tags","tags","e.g. landscape, golden hour, SEA"]].map(([label, key, ph]) => (
              <div key={key}>
                <div style={{ fontSize: 12, color: C.muted, marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>{label}</div>
                <input value={form[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} placeholder={ph} style={{ width: "100%", background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "12px 14px", color: C.text, fontSize: 14, outline: "none" }} />
              </div>
            ))}
          </div>
        )}

        {/* Step 3: Review */}
        {step === 3 && (
          <div>
            <div style={{ fontFamily: F.display, fontSize: 16, fontWeight: 600, marginBottom: 14 }}>Review & Post</div>
            {imgPreview && <img src={imgPreview} alt="preview" style={{ width: "100%", height: 220, objectFit: "cover", borderRadius: 16, marginBottom: 16 }} />}
            <div style={{ background: C.card, borderRadius: 14, padding: 16, border: `1px solid ${C.border}`, display: "flex", flexDirection: "column", gap: 10, marginBottom: 16 }}>
              {[["Title", form.title || "Untitled"],["Camera", form.camera || "—"],["Lens", form.lens || "—"],["Aperture", form.aperture || "—"],["Shutter", form.shutter || "—"],["ISO", form.iso || "—"],["Country", form.country || "—"],["Tags", form.tags || "—"]].map(([l,v]) => (
                <div key={l} style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                  <div style={{ color: C.muted }}>{l}</div>
                  <div style={{ fontWeight: 600, fontFamily: l === "Title" || l === "Tags" ? F.body : F.mono }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
              {["🌏 Community","💬 Forums","🏆 Contest"].map(opt => (
                <button key={opt} style={{ flex: 1, background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "10px 4px", fontSize: 11, fontWeight: 600, color: C.muted }}>{opt}</button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Nav buttons */}
      <div style={{ padding: "12px 18px 28px", background: C.surface, borderTop: `1px solid ${C.border}`, display: "flex", gap: 12 }}>
        {step > 0 && <button onClick={() => setStep(s => s - 1)} style={{ flex: 1, background: C.card, border: `1px solid ${C.border}`, borderRadius: 16, padding: 14, fontSize: 15, fontWeight: 600 }}>Back</button>}
        <button onClick={() => step < 3 ? setStep(s => s + 1) : submit()} style={{ flex: 2, background: `linear-gradient(135deg,${C.accent},#FF9B4B)`, borderRadius: 16, padding: 14, fontSize: 15, fontWeight: 700, color: "#fff" }}>
          {step < 3 ? "Continue →" : "🚀 Post Photo"}
        </button>
      </div>
    </div>
  );
}

/* ─── PROFILE TAB ─── */
function ProfileTab({ liked, saved }) {
  return (
    <div className="fu">
      <div style={{ background: `linear-gradient(180deg,${C.accent}33,${C.bg})`, padding: "20px 18px 16px" }}>
        <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 16 }}>
          <div style={{ width: 68, height: 68, borderRadius: 34, background: `linear-gradient(135deg,${C.accent},${C.gold})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, border: `3px solid ${C.accent}` }}>📷</div>
          <div>
            <div style={{ fontFamily: F.display, fontSize: 21, fontWeight: 700 }}>SunriseShooter</div>
            <div style={{ color: C.muted, fontSize: 12, marginBottom: 4 }}>🇸🇬 Singapore • Since 2022</div>
            <div style={{ background: C.gold+"22", color: C.gold, border: `1px solid ${C.gold}44`, borderRadius: 20, padding: "2px 10px", display: "inline-block", fontSize: 11, fontWeight: 600 }}>⭐ Pro Member</div>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8, textAlign: "center" }}>
          {[["847","Posts"],["4.2K","Followers"],["312","Following"],["94","Sales"]].map(([n,l]) => (
            <div key={l} style={{ background: C.card, borderRadius: 12, padding: "10px 4px", border: `1px solid ${C.border}` }}>
              <div style={{ fontFamily: F.display, fontSize: 16, fontWeight: 700, color: C.accent }}>{n}</div>
              <div style={{ fontSize: 10, color: C.muted }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: "0 16px 16px" }}>
        <div style={{ fontFamily: F.display, fontSize: 16, fontWeight: 600, marginBottom: 10 }}>My Gear Bag</div>
        <div style={{ background: C.card, borderRadius: 14, padding: 14, border: `1px solid ${C.border}`, display: "flex", flexDirection: "column", gap: 10 }}>
          {[["📷","Sony A7IV","Primary Body"],["🔭","GM 85mm f/1.4","Portrait"],["🔭","Tamron 17-28mm","Wide Angle"],["🚁","DJI Mini 4 Pro","Aerial"]].map(([icon,item,role]) => (
            <div key={item} style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: C.border, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{icon}</div>
              <div><div style={{ fontSize: 13, fontWeight: 600 }}>{item}</div><div style={{ fontSize: 11, color: C.muted }}>{role}</div></div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: "0 16px 16px" }}>
        <div style={{ fontFamily: F.display, fontSize: 16, fontWeight: 600, marginBottom: 10 }}>Activity</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {[["❤️",`${liked.size} Liked`,"Photos you loved"],["🔖",`${saved.size} Saved`,"Gear wishlist"],["💬","23 Posts","Forum activity"],["⭐","4.9 Rating","As a seller"]].map(([icon,title,sub]) => (
            <div key={title} style={{ background: C.card, borderRadius: 14, padding: 14, border: `1px solid ${C.border}` }}>
              <div style={{ fontSize: 22, marginBottom: 6 }}>{icon}</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: C.accent }}>{title}</div>
              <div style={{ fontSize: 11, color: C.muted }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: "0 16px 120px" }}>
        <div style={{ fontFamily: F.display, fontSize: 16, fontWeight: 600, marginBottom: 10 }}>Settings</div>
        <div style={{ background: C.card, borderRadius: 14, border: `1px solid ${C.border}`, overflow: "hidden" }}>
          {["Edit Profile","Notification Preferences","Payment & Payouts","Privacy Settings","Help & Support","Sign Out"].map((item, i, arr) => (
            <div key={item} style={{ padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: i < arr.length-1 ? `1px solid ${C.border}` : "none", color: item === "Sign Out" ? C.danger : C.text, cursor: "pointer" }}>
              <span style={{ fontSize: 14 }}>{item}</span>
              {item !== "Sign Out" && <span style={{ color: C.muted }}>›</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
