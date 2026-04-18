import { useState, useEffect, useRef } from "react";
import {
  MapPin, Bell, Search, Filter, Star, Clock, ChevronDown, ChevronRight,
  Heart, Share2, Plus, Minus, Trash2, ShoppingCart, X, Eye, EyeOff,
  Home, Compass, ClipboardList, Bookmark, User, ArrowRight, Check,
  TrendingUp, Package, Zap, Shield, Phone, Mail, Instagram, Twitter,
  Facebook, BarChart2, Settings, LogOut, Menu, ChevronLeft, Bike,
  Store, AlertCircle, RefreshCw, CheckCircle, XCircle, Edit2, ToggleLeft,
  ToggleRight, Upload, Camera, Lock, Unlock, Globe, HelpCircle
} from "lucide-react";

const ORANGE = "#FF6B00";
const GREEN = "#7DC729";
const DARK = "#1A1A1A";
const CREAM = "#FFF8F0";
const GRAY = "#F5F5F5";

const vendors = [
  { id: 1, name: "Mama Titi's Kitchen", cat: "Rice & Soups", rating: 4.9, time: "10–20 min", badge: "Top Rated", badgeColor: "#12B76A", img: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=400&q=80", desc: "Jollof rice, egusi, pounded yam, assorted proteins", items: [
    { id: 101, name: "Special Jollof Rice + Chicken", price: 2200, desc: "Smoky party jollof with peppered chicken", img: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=200&q=80" },
    { id: 102, name: "Egusi Soup + Pounded Yam", price: 2800, desc: "Rich egusi with assorted meat", img: "https://images.unsplash.com/photo-1567364816519-cbc9c4ffe1eb?w=200&q=80" },
    { id: 103, name: "Fried Rice + Turkey", price: 2500, desc: "Nigerian fried rice with seasoned turkey", img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=200&q=80" },
    { id: 104, name: "Beans + Plantain Combo", price: 1400, desc: "Cooked beans with fried plantain", img: "https://images.unsplash.com/photo-1541014741259-de529411b96a?w=200&q=80" },
  ]},
  { id: 2, name: "Suya Spot by Alhaji", cat: "Grills & BBQ", rating: 4.7, time: "15–25 min", badge: "Popular", badgeColor: ORANGE, img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80", desc: "Suya, asun, peppered gizzard, chicken", items: [
    { id: 201, name: "Beef Suya (250g)", price: 1800, desc: "Classic northern spiced skewered beef", img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=200&q=80" },
    { id: 202, name: "Peppered Gizzard", price: 1500, desc: "Spicy grilled chicken gizzard", img: "https://images.unsplash.com/photo-1567364816519-cbc9c4ffe1eb?w=200&q=80" },
    { id: 203, name: "Asun (Goat Meat)", price: 2200, desc: "Smoky peppered goat meat", img: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=200&q=80" },
    { id: 204, name: "Peppered Chicken", price: 2000, desc: "Whole peppered grilled chicken", img: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=200&q=80" },
  ]},
  { id: 3, name: "The Snack Shack", cat: "Snacks & Fast Food", rating: 4.5, time: "5–15 min", badge: "New", badgeColor: "#2563EB", img: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&q=80", desc: "Shawarma, meat pie, sausage roll, chin-chin", items: [
    { id: 301, name: "Chicken Shawarma", price: 1800, desc: "Loaded with grilled chicken & veggies", img: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=200&q=80" },
    { id: 302, name: "Meat Pie", price: 600, desc: "Flaky pastry with seasoned beef filling", img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=200&q=80" },
    { id: 303, name: "Sausage Roll", price: 500, desc: "Crispy roll with pork sausage", img: "https://images.unsplash.com/photo-1625944230945-1b7dd3b949ab?w=200&q=80" },
    { id: 304, name: "Chin-Chin Pack", price: 800, desc: "Crunchy homemade chin-chin", img: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=200&q=80" },
  ]},
  { id: 4, name: "Freshman Buka", cat: "Local Meals", rating: 4.6, time: "10–20 min", badge: null, img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80", desc: "White rice, beans, plantain, stew", items: [
    { id: 401, name: "White Rice + Stew", price: 1200, desc: "Plain white rice with tomato stew", img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=200&q=80" },
    { id: 402, name: "Beans + Bread", price: 900, desc: "Well cooked beans with sliced bread", img: "https://images.unsplash.com/photo-1541014741259-de529411b96a?w=200&q=80" },
    { id: 403, name: "Eba + Okra Soup", price: 1400, desc: "Fresh okra soup with eba", img: "https://images.unsplash.com/photo-1567364816519-cbc9c4ffe1eb?w=200&q=80" },
    { id: 404, name: "Plantain + Egg Sauce", price: 1100, desc: "Fried plantain with peppered egg sauce", img: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=200&q=80" },
  ]},
  { id: 5, name: "Campus Grill House", cat: "Premium Grills", rating: 4.8, time: "20–30 min", badge: "Top Rated", badgeColor: "#12B76A", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80", desc: "Burgers, fries, grilled chicken, milkshakes", items: [
    { id: 501, name: "Signature Smash Burger", price: 3500, desc: "Double smash patty with special sauce", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&q=80" },
    { id: 502, name: "Loaded Fries", price: 1800, desc: "Crispy fries with cheese & jalapeños", img: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=200&q=80" },
    { id: 503, name: "Grilled Chicken Platter", price: 4200, desc: "Full chicken with coleslaw & fries", img: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=200&q=80" },
    { id: 504, name: "Vanilla Milkshake", price: 1500, desc: "Thick, creamy milkshake", img: "https://images.unsplash.com/photo-1572490122747-3a85cee81deb?w=200&q=80" },
  ]},
];

const categories = [
  { icon: "🍚", label: "Rice" }, { icon: "🫙", label: "Swallow" }, { icon: "🍟", label: "Snacks" },
  { icon: "🥤", label: "Drinks" }, { icon: "🍗", label: "Grills" }, { icon: "🥘", label: "Soups" },
  { icon: "🍕", label: "Fast Food" }, { icon: "🧃", label: "Combos" },
];

const testimonials = [
  { name: "Tolu A.", uni: "UNILAG", text: "Fodi saved my life during exams. Jollof rice at my hostel in 15 mins — no cap.", initials: "TA" },
  { name: "Emeka K.", uni: "LASU", text: "The suya delivery is 🔥 Every order arrives hot and fresh. Best app for campus life!", initials: "EK" },
  { name: "Amaka O.", uni: "UI Ibadan", text: "Finally an app that understands Nigerian students. Cheap, fast, and legit vendors!", initials: "AO" },
];

function FodiLogo({ size = 32, showText = true }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="20" fill={ORANGE} />
        <ellipse cx="20" cy="24" rx="12" ry="6" fill="#FFF" opacity="0.9" />
        <ellipse cx="20" cy="19" rx="10" ry="8" fill="#FFC107" />
        <circle cx="16" cy="18" r="1.5" fill={DARK} />
        <circle cx="24" cy="18" r="1.5" fill={DARK} />
        <path d="M16 22 Q20 25 24 22" stroke={DARK} strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M18 11 Q20 8 22 11" stroke={GREEN} strokeWidth="2" strokeLinecap="round" />
      </svg>
      {showText && (
        <span style={{ fontWeight: 800, fontSize: size * 0.7, background: `linear-gradient(135deg, ${ORANGE}, ${GREEN})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: -0.5 }}>
          Fodi
        </span>
      )}
    </div>
  );
}

function StarRating({ rating }) {
  return (
    <span style={{ display: "flex", alignItems: "center", gap: 3, fontSize: 13 }}>
      <Star size={13} fill="#FFC107" color="#FFC107" />
      <span style={{ fontWeight: 600, color: DARK }}>{rating}</span>
    </span>
  );
}

function Badge({ text, color }) {
  return (
    <span style={{ background: color + "15", color, fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 100, border: `1px solid ${color}30` }}>
      {text}
    </span>
  );
}

function VendorCard({ vendor, onClick }) {
  const [hovered, setHovered] = useState(false);
  const [fav, setFav] = useState(false);
  return (
    <div
      onClick={() => onClick(vendor)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: 20, overflow: "hidden", background: "#fff", cursor: "pointer",
        boxShadow: hovered ? "0 8px 32px rgba(0,0,0,0.14)" : "0 2px 12px rgba(0,0,0,0.07)",
        transform: hovered ? "translateY(-4px)" : "none",
        transition: "all 200ms ease-out", border: "1px solid #f0f0f0",
      }}
    >
      <div style={{ position: "relative", height: 180, overflow: "hidden" }}>
        <img src={vendor.img} alt={vendor.name} style={{ width: "100%", height: "100%", objectFit: "cover", transform: hovered ? "scale(1.06)" : "scale(1)", transition: "transform 300ms ease" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.4))" }} />
        <button onClick={e => { e.stopPropagation(); setFav(!fav); }} style={{ position: "absolute", top: 12, right: 12, background: "rgba(255,255,255,0.9)", border: "none", borderRadius: 50, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <Heart size={16} fill={fav ? "#EF4444" : "none"} color={fav ? "#EF4444" : "#666"} />
        </button>
        {vendor.badge && <div style={{ position: "absolute", top: 12, left: 12 }}><Badge text={vendor.badge} color={vendor.badgeColor} /></div>}
      </div>
      <div style={{ padding: "14px 16px" }}>
        <div style={{ fontWeight: 700, fontSize: 16, color: DARK, marginBottom: 4 }}>{vendor.name}</div>
        <div style={{ fontSize: 13, color: "#888", marginBottom: 8 }}>{vendor.cat}</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <StarRating rating={vendor.rating} />
          <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 13, color: "#666" }}>
            <Clock size={13} color="#666" /> {vendor.time}
          </span>
        </div>
      </div>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div style={{ borderRadius: 20, overflow: "hidden", background: "#fff", border: "1px solid #f0f0f0" }}>
      <div style={{ height: 180, background: "linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)", backgroundSize: "200% 100%", animation: "shimmer 1.5s infinite" }} />
      <div style={{ padding: 16 }}>
        {[100, 70, 50].map((w, i) => (
          <div key={i} style={{ height: 14, borderRadius: 8, background: "#f0f0f0", width: `${w}%`, marginBottom: 8 }} />
        ))}
      </div>
    </div>
  );
}

function Modal({ open, onClose, children }) {
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 20 }} onClick={onClose}>
      <div style={{ background: "#fff", borderRadius: 24, maxWidth: 440, width: "100%", maxHeight: "90vh", overflowY: "auto", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }} onClick={e => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}

function SignInModal({ open, onClose, onSignIn, switchToSignUp }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onSignIn(); }, 1200);
  };

  return (
    <Modal open={open} onClose={onClose}>
      <div style={{ padding: 32 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
          <FodiLogo size={36} />
          <button onClick={onClose} style={{ background: "#f5f5f5", border: "none", borderRadius: 50, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <X size={18} color="#666" />
          </button>
        </div>
        <h2 style={{ fontSize: 26, fontWeight: 800, color: DARK, marginBottom: 6 }}>Welcome back! 👋</h2>
        <p style={{ color: "#888", fontSize: 15, marginBottom: 28 }}>Sign in to order your favourite campus meals</p>

        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 13, fontWeight: 600, color: "#444", marginBottom: 6, display: "block" }}>Email address</label>
          <div style={{ position: "relative" }}>
            <Mail size={18} color="#aaa" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="you@university.edu.ng" style={{ width: "100%", padding: "13px 16px 13px 42px", borderRadius: 12, border: "1.5px solid #e0e0e0", fontSize: 15, outline: "none", boxSizing: "border-box", transition: "border 200ms" }} onFocus={e => e.target.style.border = `1.5px solid ${ORANGE}`} onBlur={e => e.target.style.border = "1.5px solid #e0e0e0"} />
          </div>
        </div>

        <div style={{ marginBottom: 8 }}>
          <label style={{ fontSize: 13, fontWeight: 600, color: "#444", marginBottom: 6, display: "block" }}>Password</label>
          <div style={{ position: "relative" }}>
            <Lock size={18} color="#aaa" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
            <input value={password} onChange={e => setPassword(e.target.value)} type={showPw ? "text" : "password"} placeholder="Enter your password" style={{ width: "100%", padding: "13px 48px 13px 42px", borderRadius: 12, border: "1.5px solid #e0e0e0", fontSize: 15, outline: "none", boxSizing: "border-box" }} onFocus={e => e.target.style.border = `1.5px solid ${ORANGE}`} onBlur={e => e.target.style.border = "1.5px solid #e0e0e0"} />
            <button onClick={() => setShowPw(!showPw)} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer" }}>
              {showPw ? <EyeOff size={18} color="#aaa" /> : <Eye size={18} color="#aaa" />}
            </button>
          </div>
        </div>
        <div style={{ textAlign: "right", marginBottom: 24 }}>
          <span style={{ color: ORANGE, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Forgot password?</span>
        </div>

        <button onClick={handleSubmit} style={{ width: "100%", padding: "15px", background: loading ? "#ccc" : ORANGE, color: "#fff", border: "none", borderRadius: 100, fontSize: 16, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, transition: "all 200ms" }}>
          {loading ? <span>Signing in...</span> : <><span>Sign In</span><ArrowRight size={18} /></>}
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "24px 0" }}>
          <div style={{ flex: 1, height: 1, background: "#eee" }} />
          <span style={{ color: "#aaa", fontSize: 13 }}>or continue with</span>
          <div style={{ flex: 1, height: 1, background: "#eee" }} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[{ name: "Google", icon: "G", color: "#EA4335" }, { name: "Apple", icon: "", color: DARK }].map(p => (
            <button key={p.name} style={{ padding: "12px", border: "1.5px solid #e0e0e0", borderRadius: 12, background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, fontSize: 14, fontWeight: 600, color: DARK }}>
              <span style={{ color: p.color, fontWeight: 800, fontSize: 16 }}>{p.icon}</span> {p.name}
            </button>
          ))}
        </div>

        <p style={{ textAlign: "center", marginTop: 24, fontSize: 14, color: "#888" }}>
          Don't have an account?{" "}
          <span onClick={switchToSignUp} style={{ color: ORANGE, fontWeight: 700, cursor: "pointer" }}>Sign Up</span>
        </p>
      </div>
    </Modal>
  );
}

function SignUpModal({ open, onClose, onSignUp, switchToSignIn }) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [role, setRole] = useState("student");
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const otpRefs = useRef([]);

  const handleOtp = (val, idx) => {
    const next = [...otp]; next[idx] = val.slice(-1);
    setOtp(next);
    if (val && idx < 5) otpRefs.current[idx + 1]?.focus();
  };

  const handleNext = () => {
    if (step === 1) setStep(2);
    else if (step === 2) { setLoading(true); setTimeout(() => { setLoading(false); setStep(3); }, 800); }
    else { setLoading(true); setTimeout(() => { setLoading(false); onSignUp(); }, 1000); }
  };

  return (
    <Modal open={open} onClose={onClose}>
      <div style={{ padding: 32 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <FodiLogo size={36} />
          <button onClick={onClose} style={{ background: "#f5f5f5", border: "none", borderRadius: 50, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <X size={18} color="#666" />
          </button>
        </div>

        <div style={{ display: "flex", gap: 6, marginBottom: 28 }}>
          {[1, 2, 3].map(s => (
            <div key={s} style={{ flex: 1, height: 4, borderRadius: 100, background: s <= step ? ORANGE : "#eee", transition: "background 300ms" }} />
          ))}
        </div>

        {step === 1 && (
          <>
            <h2 style={{ fontSize: 24, fontWeight: 800, color: DARK, marginBottom: 6 }}>Create your account</h2>
            <p style={{ color: "#888", fontSize: 14, marginBottom: 24 }}>Join 50,000+ students eating smarter on campus</p>

            <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
              {[{ v: "student", label: "🎓 Student" }, { v: "vendor", label: "🍽️ Vendor" }].map(r => (
                <button key={r.v} onClick={() => setRole(r.v)} style={{ flex: 1, padding: "12px", borderRadius: 12, border: `2px solid ${role === r.v ? ORANGE : "#e0e0e0"}`, background: role === r.v ? ORANGE + "10" : "#fff", color: role === r.v ? ORANGE : "#666", fontWeight: 700, cursor: "pointer", fontSize: 14 }}>
                  {r.label}
                </button>
              ))}
            </div>

            {[{ label: "Full name", val: name, set: setName, icon: <User size={18} color="#aaa" />, ph: "Tunde Adeyemi" }, { label: "Email", val: email, set: setEmail, icon: <Mail size={18} color="#aaa" />, ph: "you@student.edu.ng" }, { label: "Phone number", val: phone, set: setPhone, icon: <Phone size={18} color="#aaa" />, ph: "080 0000 0000" }].map(f => (
              <div key={f.label} style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: "#444", marginBottom: 6, display: "block" }}>{f.label}</label>
                <div style={{ position: "relative" }}>
                  <div style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }}>{f.icon}</div>
                  <input value={f.val} onChange={e => f.set(e.target.value)} placeholder={f.ph} style={{ width: "100%", padding: "13px 16px 13px 42px", borderRadius: 12, border: "1.5px solid #e0e0e0", fontSize: 15, outline: "none", boxSizing: "border-box" }} onFocus={e => e.target.style.border = `1.5px solid ${ORANGE}`} onBlur={e => e.target.style.border = "1.5px solid #e0e0e0"} />
                </div>
              </div>
            ))}

            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: "#444", marginBottom: 6, display: "block" }}>Password</label>
              <div style={{ position: "relative" }}>
                <Lock size={18} color="#aaa" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
                <input value={password} onChange={e => setPassword(e.target.value)} type={showPw ? "text" : "password"} placeholder="Min. 8 characters" style={{ width: "100%", padding: "13px 48px 13px 42px", borderRadius: 12, border: "1.5px solid #e0e0e0", fontSize: 15, outline: "none", boxSizing: "border-box" }} onFocus={e => e.target.style.border = `1.5px solid ${ORANGE}`} onBlur={e => e.target.style.border = "1.5px solid #e0e0e0"} />
                <button onClick={() => setShowPw(!showPw)} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer" }}>
                  {showPw ? <EyeOff size={18} color="#aaa" /> : <Eye size={18} color="#aaa" />}
                </button>
              </div>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2 style={{ fontSize: 24, fontWeight: 800, color: DARK, marginBottom: 6 }}>Verify your number 📱</h2>
            <p style={{ color: "#888", fontSize: 14, marginBottom: 28 }}>We sent a 6-digit code to <strong>{phone || "080 0000 0000"}</strong></p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 28 }}>
              {otp.map((v, i) => (
                <input key={i} ref={el => otpRefs.current[i] = el} value={v} onChange={e => handleOtp(e.target.value, i)} maxLength={1} style={{ width: 48, height: 56, borderRadius: 12, border: `2px solid ${v ? ORANGE : "#e0e0e0"}`, fontSize: 24, fontWeight: 700, textAlign: "center", outline: "none", color: DARK, transition: "border 200ms" }} />
              ))}
            </div>
            <p style={{ textAlign: "center", color: "#888", fontSize: 13 }}>Didn't receive it? <span style={{ color: ORANGE, fontWeight: 600, cursor: "pointer" }}>Resend code</span></p>
          </>
        )}

        {step === 3 && (
          <>
            <div style={{ textAlign: "center", padding: "20px 0 28px" }}>
              <div style={{ width: 80, height: 80, borderRadius: 50, background: GREEN + "15", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                <CheckCircle size={40} color={GREEN} />
              </div>
              <h2 style={{ fontSize: 24, fontWeight: 800, color: DARK, marginBottom: 8 }}>You're all set! 🎉</h2>
              <p style={{ color: "#888", fontSize: 15 }}>Welcome to Fodi, {name || "friend"}! Your campus food journey starts now.</p>
            </div>
          </>
        )}

        <button onClick={handleNext} style={{ width: "100%", padding: "15px", background: loading ? "#ccc" : ORANGE, color: "#fff", border: "none", borderRadius: 100, fontSize: 16, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 8 }}>
          {loading ? "Please wait..." : step === 3 ? "Start Ordering 🚀" : "Continue"}
          {!loading && step !== 3 && <ArrowRight size={18} />}
        </button>

        {step === 1 && (
          <p style={{ textAlign: "center", marginTop: 20, fontSize: 14, color: "#888" }}>
            Already have an account?{" "}
            <span onClick={switchToSignIn} style={{ color: ORANGE, fontWeight: 700, cursor: "pointer" }}>Sign In</span>
          </p>
        )}
      </div>
    </Modal>
  );
}

function LandingPage({ onSignIn, onSignUp, onExplore }) {
  const [catActive, setCatActive] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => { setTimeout(() => setLoading(false), 800); }, []);

  return (
    <div style={{ fontFamily: "Inter, sans-serif", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
        @keyframes marquee { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes pulse-ring { 0%{transform:scale(1);opacity:1} 100%{transform:scale(1.5);opacity:0} }
        @keyframes bounce { 0%,100%{transform:scale(1)} 50%{transform:scale(1.15)} }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::selection { background: ${ORANGE}30; }
        .btn-primary:active { transform: scale(0.97); }
        .btn-secondary:hover { background: ${ORANGE}10 !important; color: ${ORANGE} !important; }
        .tab-link:hover { color: ${DARK} !important; }
      `}</style>

      {/* NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(255,255,255,0.95)", backdropFilter: "blur(12px)", borderBottom: "1px solid #f0f0f0", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <FodiLogo size={34} />
        <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
          {["Home", "Explore", "Vendors", "About"].map(l => (
            <span key={l} className="tab-link" style={{ fontSize: 14, fontWeight: 600, color: "#666", cursor: "pointer", transition: "color 200ms" }}>{l}</span>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={onSignIn} style={{ padding: "10px 22px", borderRadius: 100, border: `2px solid ${ORANGE}`, background: "transparent", color: ORANGE, fontWeight: 700, cursor: "pointer", fontSize: 14, transition: "all 200ms" }} className="btn-secondary">Sign In</button>
          <button onClick={onSignUp} className="btn-primary" style={{ padding: "10px 22px", borderRadius: 100, border: "none", background: ORANGE, color: "#fff", fontWeight: 700, cursor: "pointer", fontSize: 14, boxShadow: `0 4px 16px ${ORANGE}40`, transition: "all 200ms" }}>Get Started</button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ background: `linear-gradient(135deg, #FFF8F0 0%, #FFF3E8 60%, #FFF0F0 100%)`, minHeight: "calc(100vh - 65px)", display: "flex", alignItems: "center", padding: "60px 60px", gap: 60, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -100, right: -100, width: 400, height: 400, borderRadius: "50%", background: `${ORANGE}08` }} />
        <div style={{ position: "absolute", bottom: -80, left: -80, width: 300, height: 300, borderRadius: "50%", background: `${GREEN}08` }} />

        <div style={{ flex: 1, maxWidth: 560 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: `${ORANGE}15`, border: `1px solid ${ORANGE}30`, borderRadius: 100, padding: "6px 14px", marginBottom: 24 }}>
            <span style={{ fontSize: 16 }}>🔥</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: ORANGE }}>Nigeria's #1 Campus Food App</span>
          </div>

          <h1 style={{ fontSize: 62, fontWeight: 900, color: DARK, lineHeight: 1.1, marginBottom: 20, letterSpacing: -2 }}>
            Campus food,<br />
            <span style={{ background: `linear-gradient(135deg, ${ORANGE}, #FF9D00)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>delivered fast.</span>
          </h1>

          <p style={{ fontSize: 18, color: "#666", lineHeight: 1.7, marginBottom: 36, maxWidth: 460 }}>
            Order from your favourite mama put, snack bars, and restaurants — all on one app. Hot food, zero stress.
          </p>

          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 48 }}>
            <button onClick={onExplore} className="btn-primary" style={{ padding: "16px 32px", borderRadius: 100, background: ORANGE, color: "#fff", border: "none", fontSize: 16, fontWeight: 800, cursor: "pointer", boxShadow: `0 8px 24px ${ORANGE}40`, display: "flex", alignItems: "center", gap: 8 }}>
              Order Now <ArrowRight size={18} />
            </button>
            <button onClick={onSignUp} className="btn-secondary" style={{ padding: "16px 28px", borderRadius: 100, background: "transparent", color: DARK, border: `2px solid ${DARK}20`, fontSize: 16, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
              Become a Vendor →
            </button>
          </div>

          <div style={{ display: "flex", gap: 24 }}>
            {[{ val: "200+", label: "Vendors" }, { val: "15 min", label: "Avg delivery" }, { val: "50K+", label: "Students" }].map(s => (
              <div key={s.val}>
                <div style={{ fontSize: 22, fontWeight: 900, color: DARK }}>{s.val}</div>
                <div style={{ fontSize: 13, color: "#888" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center", position: "relative" }}>
          <div style={{ animation: "float 4s ease-in-out infinite" }}>
            <div style={{ width: 280, height: 560, background: DARK, borderRadius: 44, padding: 12, boxShadow: `0 40px 80px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.1)` }}>
              <div style={{ background: "#111", borderRadius: 36, height: "100%", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <div style={{ background: "#1a1a1a", padding: "40px 16px 16px", textAlign: "center" }}>
                  <FodiLogo size={28} />
                </div>
                <div style={{ flex: 1, background: CREAM, padding: 16, overflowY: "hidden" }}>
                  <div style={{ background: "#fff", borderRadius: 16, padding: 12, marginBottom: 10, display: "flex", gap: 10, alignItems: "center" }}>
                    <div style={{ width: 48, height: 48, borderRadius: 10, overflow: "hidden" }}>
                      <img src={vendors[0].img} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: DARK }}>Mama Titi's</div>
                      <div style={{ fontSize: 11, color: "#888" }}>Jollof Rice ₦2,200</div>
                      <StarRating rating={4.9} />
                    </div>
                  </div>
                  <div style={{ background: `linear-gradient(135deg, ${ORANGE}, #FF9D00)`, borderRadius: 14, padding: 14, marginBottom: 10, color: "#fff" }}>
                    <div style={{ fontSize: 11, opacity: 0.85, marginBottom: 4 }}>Delivering now</div>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>Your jollof rice is being<br />prepared 🍚</div>
                    <div style={{ background: "rgba(255,255,255,0.3)", borderRadius: 100, height: 6, marginTop: 10, overflow: "hidden" }}>
                      <div style={{ width: "60%", height: "100%", background: "#fff", borderRadius: 100 }} />
                    </div>
                  </div>
                  {vendors.slice(1, 3).map(v => (
                    <div key={v.id} style={{ background: "#fff", borderRadius: 14, padding: 10, marginBottom: 8, display: "flex", gap: 8, alignItems: "center" }}>
                      <img src={v.img} style={{ width: 40, height: 40, borderRadius: 8, objectFit: "cover" }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 11, fontWeight: 700, color: DARK }}>{v.name.split(" ").slice(0, 2).join(" ")}</div>
                        <div style={{ fontSize: 10, color: "#888" }}>{v.time}</div>
                      </div>
                      <StarRating rating={v.rating} />
                    </div>
                  ))}
                </div>
                <div style={{ background: "#1a1a1a", padding: "12px 16px", display: "flex", justifyContent: "space-around" }}>
                  {[Home, Compass, ShoppingCart, User].map((Icon, i) => (
                    <Icon key={i} size={20} color={i === 0 ? ORANGE : "#666"} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {[{ text: "Order confirmed! 🎉", top: "10%", right: -20, color: GREEN }, { text: "15 min away 🛵", bottom: "25%", right: -30, color: ORANGE }, { text: "4.9 ⭐ Top Rated", top: "40%", left: -30, color: "#2563EB" }].map((b, i) => (
            <div key={i} style={{ position: "absolute", ...{ top: b.top, bottom: b.bottom, right: b.right, left: b.left }, background: "#fff", borderRadius: 16, padding: "10px 16px", boxShadow: "0 8px 24px rgba(0,0,0,0.15)", fontSize: 13, fontWeight: 700, color: b.color, whiteSpace: "nowrap", animation: `float ${3 + i * 0.5}s ease-in-out infinite`, animationDelay: `${i * 0.3}s` }}>
              {b.text}
            </div>
          ))}
        </div>
      </section>

      {/* MARQUEE */}
      <div style={{ background: DARK, padding: "18px 0", overflow: "hidden" }}>
        <div style={{ display: "flex", animation: "marquee 20s linear infinite", width: "200%" }}>
          {[...vendors, ...vendors].map((v, i) => (
            <span key={i} style={{ color: "#fff", fontWeight: 700, marginRight: 60, whiteSpace: "nowrap", opacity: 0.7 }}>
              ⭐ {v.name}
            </span>
          ))}
        </div>
      </div>

      {/* STATS */}
      <div style={{ background: "#fff", padding: "40px 60px", display: "flex", justifyContent: "space-around", borderBottom: "1px solid #f0f0f0" }}>
        {[{ val: "5,000+", label: "Orders Daily", icon: "📦" }, { val: "200+", label: "Campus Vendors", icon: "🏪" }, { val: "15 min", label: "Avg Delivery", icon: "⚡" }, { val: "50,000+", label: "Happy Students", icon: "🎓" }].map(s => (
          <div key={s.val} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 32, marginBottom: 6 }}>{s.icon}</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: DARK }}>{s.val}</div>
            <div style={{ fontSize: 14, color: "#888" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* CATEGORIES */}
      <section style={{ padding: "60px 60px" }}>
        <h2 style={{ fontSize: 32, fontWeight: 800, color: DARK, marginBottom: 8 }}>What are you craving? 🤤</h2>
        <p style={{ color: "#888", marginBottom: 32 }}>Choose from our most popular food categories</p>
        <div style={{ display: "flex", gap: 12, overflowX: "auto", paddingBottom: 8 }}>
          {categories.map((c, i) => (
            <button key={i} onClick={() => setCatActive(i)} style={{ padding: "12px 24px", borderRadius: 100, border: `2px solid ${catActive === i ? ORANGE : "#e0e0e0"}`, background: catActive === i ? ORANGE : "#fff", color: catActive === i ? "#fff" : DARK, fontWeight: 700, fontSize: 15, cursor: "pointer", whiteSpace: "nowrap", transition: "all 200ms", display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 20 }}>{c.icon}</span> {c.label}
            </button>
          ))}
        </div>
      </section>

      {/* FEATURED VENDORS */}
      <section style={{ padding: "0 60px 60px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
          <div>
            <h2 style={{ fontSize: 32, fontWeight: 800, color: DARK, marginBottom: 4 }}>Top restaurants near you</h2>
            <p style={{ color: "#888" }}>UI Campus, Lagos • Open now</p>
          </div>
          <button onClick={onExplore} style={{ padding: "10px 20px", borderRadius: 100, border: `2px solid ${ORANGE}`, color: ORANGE, background: "transparent", fontWeight: 700, cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", gap: 6 }}>
            See all <ChevronRight size={16} />
          </button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20 }}>
          {loading ? [1,2,3,4].map(i => <SkeletonCard key={i} />) : vendors.map(v => (
            <VendorCard key={v.id} vendor={v} onClick={onExplore} />
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ background: CREAM, padding: "70px 60px" }}>
        <h2 style={{ fontSize: 32, fontWeight: 800, color: DARK, textAlign: "center", marginBottom: 8 }}>How Fodi works</h2>
        <p style={{ color: "#888", textAlign: "center", marginBottom: 52 }}>Three simple steps to hot food at your door</p>
        <div style={{ display: "flex", gap: 40, justifyContent: "center", flexWrap: "wrap" }}>
          {[{ icon: Search, step: "01", title: "Find your vendor", desc: "Browse 200+ campus vendors and food stores near you", color: ORANGE }, { icon: ShoppingCart, step: "02", title: "Build your order", desc: "Add meals, combos, and drinks to your cart with ease", color: GREEN }, { icon: Bike, step: "03", title: "Get it delivered", desc: "Track your order in real-time straight to your hostel", color: "#2563EB" }].map((s, i) => (
            <div key={i} style={{ textAlign: "center", maxWidth: 240, flex: 1 }}>
              <div style={{ position: "relative", display: "inline-block", marginBottom: 20 }}>
                <div style={{ width: 72, height: 72, borderRadius: 50, background: s.color + "15", border: `2px solid ${s.color}30`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <s.icon size={28} color={s.color} />
                </div>
                <div style={{ position: "absolute", top: -8, right: -12, background: s.color, color: "#fff", fontSize: 11, fontWeight: 800, width: 26, height: 26, borderRadius: 50, display: "flex", alignItems: "center", justifyContent: "center" }}>{s.step}</div>
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 800, color: DARK, marginBottom: 8 }}>{s.title}</h3>
              <p style={{ fontSize: 14, color: "#888", lineHeight: 1.6 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: "70px 60px" }}>
        <h2 style={{ fontSize: 32, fontWeight: 800, color: DARK, textAlign: "center", marginBottom: 8 }}>What students are saying</h2>
        <p style={{ color: "#888", textAlign: "center", marginBottom: 48 }}>Real reviews from real campus foodies</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
          {testimonials.map((t, i) => (
            <div key={i} style={{ background: "#fff", borderRadius: 20, padding: 28, boxShadow: "0 2px 16px rgba(0,0,0,0.06)", border: "1px solid #f0f0f0" }}>
              <div style={{ display: "flex", gap: 16, marginBottom: 16, alignItems: "center" }}>
                <div style={{ width: 48, height: 48, borderRadius: 50, background: `linear-gradient(135deg, ${ORANGE}, #FF9D00)`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 15 }}>{t.initials}</div>
                <div>
                  <div style={{ fontWeight: 700, color: DARK }}>{t.name}</div>
                  <div style={{ fontSize: 13, color: "#888" }}>{t.uni}</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 2, marginBottom: 12 }}>
                {[...Array(5)].map((_, j) => <Star key={j} size={14} fill="#FFC107" color="#FFC107" />)}
              </div>
              <p style={{ fontSize: 15, color: "#555", lineHeight: 1.6, fontStyle: "italic" }}>"{t.text}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* VENDOR CTA */}
      <section style={{ margin: "0 60px 70px", background: `linear-gradient(135deg, ${ORANGE}, #FF9D00)`, borderRadius: 32, padding: "60px 80px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <h2 style={{ fontSize: 36, fontWeight: 900, color: "#fff", marginBottom: 10 }}>Own a food business on campus?</h2>
          <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 17, marginBottom: 28 }}>Join 200+ vendors already earning on Fodi. Free setup, no hidden fees.</p>
          <button onClick={onSignUp} style={{ padding: "16px 32px", borderRadius: 100, background: "#fff", color: ORANGE, border: "none", fontWeight: 800, fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
            Start Selling Today <ArrowRight size={18} />
          </button>
        </div>
        <div style={{ fontSize: 80, opacity: 0.3 }}>🍽️</div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: DARK, color: "#fff", padding: "60px 60px 30px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 48 }}>
          <div>
            <FodiLogo size={36} />
            <p style={{ marginTop: 16, color: "#999", fontSize: 14, lineHeight: 1.7, maxWidth: 240 }}>Hot food. Fast delivery. Zero stress. Nigeria's premier campus food ordering platform.</p>
            <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
              {[Twitter, Instagram, Facebook].map((Icon, i) => (
                <div key={i} style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                  <Icon size={16} color="#ccc" />
                </div>
              ))}
            </div>
          </div>
          {[{ title: "Product", links: ["Order Food", "Track Order", "Vendors", "Deals"] }, { title: "Vendors", links: ["Join as Vendor", "Dashboard", "Analytics", "Support"] }, { title: "Company", links: ["About Us", "Careers", "Privacy Policy", "Terms"] }].map(col => (
            <div key={col.title}>
              <h4 style={{ fontWeight: 700, marginBottom: 16, fontSize: 15 }}>{col.title}</h4>
              {col.links.map(l => <div key={l} style={{ fontSize: 14, color: "#888", marginBottom: 10, cursor: "pointer" }}>{l}</div>)}
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 13, color: "#666" }}>© 2025 Fodi. All rights reserved.</span>
          <span style={{ fontSize: 13, color: "#666" }}>Made with ❤️ for Nigerian students</span>
        </div>
      </footer>
    </div>
  );
}

function AppHome({ onVendor, onCart, cartCount, onSignOut }) {
  const [activeTab, setActiveTab] = useState("home");
  const [search, setSearch] = useState("");
  const [catActive, setCatActive] = useState(null);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  const filtered = vendors.filter(v =>
    v.name.toLowerCase().includes(search.toLowerCase()) ||
    v.cat.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ fontFamily: "Inter, sans-serif", background: CREAM, minHeight: "100vh", paddingBottom: 80 }}>
      {/* TOP NAV */}
      <div style={{ background: "#fff", padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50, boxShadow: "0 1px 8px rgba(0,0,0,0.06)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer" }}>
          <MapPin size={18} color={ORANGE} />
          <div>
            <div style={{ fontSize: 11, color: "#888" }}>Delivering to</div>
            <div style={{ display: "flex", alignItems: "center", gap: 4, fontWeight: 700, fontSize: 14, color: DARK }}>
              UI Campus, Lagos <ChevronDown size={14} />
            </div>
          </div>
        </div>
        <FodiLogo size={28} />
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ position: "relative", cursor: "pointer" }}>
            <Bell size={22} color={DARK} />
            <div style={{ position: "absolute", top: -3, right: -3, width: 10, height: 10, borderRadius: 50, background: ORANGE, border: "2px solid #fff" }} />
          </div>
          <div onClick={onSignOut} style={{ width: 36, height: 36, borderRadius: 50, background: `linear-gradient(135deg, ${ORANGE}, #FF9D00)`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <span style={{ color: "#fff", fontWeight: 800, fontSize: 14 }}>TU</span>
          </div>
        </div>
      </div>

      <div style={{ padding: "20px 20px 0" }}>
        <h2 style={{ fontSize: 22, fontWeight: 800, color: DARK, marginBottom: 4 }}>{greeting}, Tunde 👋</h2>
        <p style={{ color: "#888", fontSize: 14, marginBottom: 16 }}>What would you like to eat today?</p>

        {/* SEARCH */}
        <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
          <div style={{ flex: 1, position: "relative" }}>
            <Search size={18} color="#aaa" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search food, vendors, dishes..." style={{ width: "100%", padding: "14px 16px 14px 44px", borderRadius: 16, border: "none", background: "#fff", fontSize: 15, outline: "none", boxShadow: "0 2px 10px rgba(0,0,0,0.06)", boxSizing: "border-box" }} />
          </div>
          <button style={{ width: 50, height: 50, borderRadius: 16, background: ORANGE, border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <Filter size={20} color="#fff" />
          </button>
        </div>

        {/* CATEGORIES */}
        <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 8, marginBottom: 20 }}>
          {categories.map((c, i) => (
            <button key={i} onClick={() => setCatActive(catActive === i ? null : i)} style={{ padding: "8px 16px", borderRadius: 100, border: `2px solid ${catActive === i ? ORANGE : "#e8e8e8"}`, background: catActive === i ? ORANGE : "#fff", color: catActive === i ? "#fff" : "#666", fontWeight: 600, fontSize: 13, cursor: "pointer", whiteSpace: "nowrap", transition: "all 200ms", display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 16 }}>{c.icon}</span> {c.label}
            </button>
          ))}
        </div>

        {/* ORDER BANNER */}
        <div style={{ background: `linear-gradient(135deg, ${ORANGE}, #FF9D00)`, borderRadius: 20, padding: 20, marginBottom: 28, color: "#fff" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
            <div>
              <div style={{ fontSize: 12, opacity: 0.8, marginBottom: 4 }}>Active order</div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>Your jollof rice is being prepared 🍚</div>
            </div>
            <span style={{ fontSize: 24 }}>🛵</span>
          </div>
          <div style={{ marginBottom: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              {["Confirmed", "Preparing", "Ready", "Delivered"].map((s, i) => (
                <span key={i} style={{ fontSize: 10, opacity: i < 2 ? 1 : 0.5, fontWeight: i < 2 ? 700 : 400 }}>{s}</span>
              ))}
            </div>
            <div style={{ background: "rgba(255,255,255,0.3)", borderRadius: 100, height: 6 }}>
              <div style={{ width: "45%", height: "100%", background: "#fff", borderRadius: 100, transition: "width 1s ease" }} />
            </div>
          </div>
          <button style={{ background: "rgba(255,255,255,0.25)", border: "none", color: "#fff", padding: "8px 20px", borderRadius: 100, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Track Order</button>
        </div>

        {/* TRENDING MEALS */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h3 style={{ fontWeight: 800, fontSize: 18, color: DARK }}>Trending meals today 🔥</h3>
            <span style={{ color: ORANGE, fontWeight: 600, fontSize: 13, cursor: "pointer" }}>See all</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {vendors.slice(0, 4).map(v => {
              const item = v.items[0];
              return (
                <div key={item.id} style={{ background: "#fff", borderRadius: 18, overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
                  <div style={{ height: 120, overflow: "hidden" }}>
                    <img src={item.img} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div style={{ padding: 12 }}>
                    <div style={{ fontWeight: 700, fontSize: 13, color: DARK, marginBottom: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.name}</div>
                    <div style={{ fontSize: 12, color: "#888", marginBottom: 8 }}>{v.name}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontWeight: 800, color: ORANGE, fontSize: 14 }}>₦{item.price.toLocaleString()}</span>
                      <button onClick={() => onVendor(v)} style={{ width: 28, height: 28, borderRadius: 50, background: ORANGE, border: "none", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* VENDORS */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h3 style={{ fontWeight: 800, fontSize: 18, color: DARK }}>Popular near you</h3>
            <span style={{ color: ORANGE, fontWeight: 600, fontSize: 13, cursor: "pointer" }}>See all</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {filtered.map(v => (
              <div key={v.id} onClick={() => onVendor(v)} style={{ background: "#fff", borderRadius: 18, overflow: "hidden", display: "flex", cursor: "pointer", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
                <img src={v.img} style={{ width: 100, height: 100, objectFit: "cover", flexShrink: 0 }} />
                <div style={{ padding: 14, flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, color: DARK, marginBottom: 4 }}>{v.name}</div>
                  <div style={{ fontSize: 12, color: "#888", marginBottom: 8 }}>{v.cat}</div>
                  <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <StarRating rating={v.rating} />
                    <span style={{ fontSize: 12, color: "#888", display: "flex", alignItems: "center", gap: 3 }}><Clock size={12} /> {v.time}</span>
                    {v.badge && <Badge text={v.badge} color={v.badgeColor} />}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM NAV */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#fff", borderTop: "1px solid #f0f0f0", padding: "10px 0 16px", display: "flex", justifyContent: "space-around", zIndex: 100 }}>
        {[{ icon: Home, label: "Home", id: "home" }, { icon: Compass, label: "Explore", id: "explore" }, { icon: ClipboardList, label: "Orders", id: "orders" }, { icon: Bookmark, label: "Saved", id: "saved" }, { icon: User, label: "Profile", id: "profile" }].map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, minWidth: 44, padding: "4px 8px" }}>
            <t.icon size={22} color={activeTab === t.id ? ORANGE : "#bbb"} strokeWidth={activeTab === t.id ? 2.5 : 1.5} />
            <span style={{ fontSize: 10, fontWeight: activeTab === t.id ? 700 : 400, color: activeTab === t.id ? ORANGE : "#bbb" }}>{t.label}</span>
          </button>
        ))}
      </div>

      {cartCount > 0 && (
        <div style={{ position: "fixed", bottom: 80, left: 20, right: 20, zIndex: 90 }}>
          <button onClick={onCart} style={{ width: "100%", padding: "16px", background: DARK, color: "#fff", border: "none", borderRadius: 100, fontSize: 16, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 8px 24px rgba(0,0,0,0.2)" }}>
            <span style={{ background: ORANGE, color: "#fff", width: 26, height: 26, borderRadius: 50, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800 }}>{cartCount}</span>
            <span>View Cart</span>
            <span style={{ color: ORANGE, fontWeight: 800 }}></span>
          </button>
        </div>
      )}
    </div>
  );
}

function VendorPage({ vendor, onBack, onCart, cart, setCart }) {
  const [activeTab, setActiveTab] = useState("menu");
  const [fav, setFav] = useState(false);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const getQty = (itemId) => cart.find(i => i.id === itemId)?.qty || 0;
  const addItem = (item) => {
    setCart(prev => {
      const ex = prev.find(i => i.id === item.id);
      if (ex) return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...item, qty: 1 }];
    });
  };
  const removeItem = (itemId) => {
    setCart(prev => prev.map(i => i.id === itemId ? { ...i, qty: Math.max(0, i.qty - 1) } : i).filter(i => i.qty > 0));
  };

  return (
    <div style={{ fontFamily: "Inter, sans-serif", background: "#fff", minHeight: "100vh", paddingBottom: 100 }}>
      {/* COVER */}
      <div style={{ position: "relative", height: 220 }}>
        <img src={vendor.img} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.3), transparent)" }} />
        <button onClick={onBack} style={{ position: "absolute", top: 16, left: 16, width: 40, height: 40, borderRadius: 50, background: "rgba(255,255,255,0.9)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <ChevronLeft size={22} color={DARK} />
        </button>
        <div style={{ position: "absolute", top: 16, right: 16, display: "flex", gap: 10 }}>
          <button onClick={() => setFav(!fav)} style={{ width: 40, height: 40, borderRadius: 50, background: "rgba(255,255,255,0.9)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Heart size={18} fill={fav ? "#EF4444" : "none"} color={fav ? "#EF4444" : "#666"} />
          </button>
          <button style={{ width: 40, height: 40, borderRadius: 50, background: "rgba(255,255,255,0.9)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Share2 size={18} color="#666" />
          </button>
        </div>
      </div>

      {/* VENDOR INFO */}
      <div style={{ padding: "20px 20px 0", borderBottom: "1px solid #f0f0f0", paddingBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, overflow: "hidden", border: "3px solid #fff", boxShadow: "0 4px 12px rgba(0,0,0,0.15)", marginTop: -30, flexShrink: 0 }}>
            <img src={vendor.img} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: DARK }}>{vendor.name}</h2>
            <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
              <span style={{ fontSize: 13, color: "#888" }}>{vendor.cat}</span>
              <StarRating rating={vendor.rating} />
              {vendor.badge && <Badge text={vendor.badge} color={vendor.badgeColor} />}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          {[{ icon: Clock, text: vendor.time }, { icon: MapPin, text: "200m away" }, { icon: CheckCircle, text: "Open • until 8pm", color: GREEN }].map((info, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 13, color: info.color || "#666" }}>
              <info.icon size={14} color={info.color || "#888"} /> {info.text}
            </div>
          ))}
        </div>
      </div>

      {/* TABS */}
      <div style={{ display: "flex", borderBottom: "1px solid #f0f0f0", background: "#fff", position: "sticky", top: 0, zIndex: 50 }}>
        {["menu", "reviews", "info"].map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{ flex: 1, padding: "14px", background: "none", border: "none", borderBottom: `2.5px solid ${activeTab === tab ? ORANGE : "transparent"}`, color: activeTab === tab ? ORANGE : "#888", fontWeight: 700, fontSize: 14, cursor: "pointer", textTransform: "capitalize", transition: "all 200ms" }}>
            {tab}
          </button>
        ))}
      </div>

      {/* MENU */}
      {activeTab === "menu" && (
        <div style={{ padding: "20px 20px" }}>
          <h3 style={{ fontWeight: 800, color: DARK, marginBottom: 16, fontSize: 17 }}>All Items ({vendor.items.length})</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {vendor.items.map(item => (
              <div key={item.id} style={{ display: "flex", gap: 14, background: "#fff", borderRadius: 16, padding: 14, boxShadow: "0 2px 10px rgba(0,0,0,0.06)", border: "1px solid #f5f5f5" }}>
                <img src={item.img} style={{ width: 76, height: 76, borderRadius: 12, objectFit: "cover", flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, color: DARK, marginBottom: 4 }}>{item.name}</div>
                  <div style={{ fontSize: 12, color: "#888", marginBottom: 10, lineHeight: 1.4 }}>{item.desc}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontWeight: 800, color: ORANGE, fontSize: 16 }}>₦{item.price.toLocaleString()}</span>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      {getQty(item.id) > 0 ? (
                        <div style={{ display: "flex", alignItems: "center", gap: 8, background: CREAM, borderRadius: 100, padding: "4px 12px" }}>
                          <button onClick={() => removeItem(item.id)} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center" }}><Minus size={16} color={ORANGE} /></button>
                          <span style={{ fontWeight: 800, color: DARK, minWidth: 16, textAlign: "center" }}>{getQty(item.id)}</span>
                          <button onClick={() => addItem(item)} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center" }}><Plus size={16} color={ORANGE} /></button>
                        </div>
                      ) : (
                        <button onClick={() => addItem(item)} style={{ width: 36, height: 36, borderRadius: 50, background: ORANGE, border: "none", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <Plus size={18} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "reviews" && (
        <div style={{ padding: 20 }}>
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <div style={{ fontSize: 52, fontWeight: 900, color: DARK, marginBottom: 4 }}>{vendor.rating}</div>
            <div style={{ display: "flex", gap: 4, justifyContent: "center", marginBottom: 8 }}>
              {[...Array(5)].map((_, i) => <Star key={i} size={24} fill="#FFC107" color="#FFC107" />)}
            </div>
            <div style={{ color: "#888", fontSize: 14 }}>Based on 247 reviews</div>
          </div>
          {testimonials.map((t, i) => (
            <div key={i} style={{ background: "#f9f9f9", borderRadius: 16, padding: 16, marginBottom: 12 }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 8 }}>
                <div style={{ width: 36, height: 36, borderRadius: 50, background: `linear-gradient(135deg, ${ORANGE}, #FF9D00)`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 13 }}>{t.initials}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{t.name}</div>
                  <div style={{ display: "flex", gap: 2 }}>{[...Array(5)].map((_, j) => <Star key={j} size={11} fill="#FFC107" color="#FFC107" />)}</div>
                </div>
              </div>
              <p style={{ fontSize: 14, color: "#555", lineHeight: 1.6 }}>{t.text}</p>
            </div>
          ))}
        </div>
      )}

      {activeTab === "info" && (
        <div style={{ padding: 20 }}>
          <div style={{ background: "#f9f9f9", borderRadius: 16, padding: 20 }}>
            {[{ label: "Category", val: vendor.cat }, { label: "Speciality", val: vendor.desc }, { label: "Delivery time", val: vendor.time }, { label: "Status", val: "Open until 8:00 PM" }, { label: "Location", val: "Main Campus, Block B" }].map(r => (
              <div key={r.label} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid #eee" }}>
                <span style={{ color: "#888", fontSize: 14 }}>{r.label}</span>
                <span style={{ fontWeight: 600, fontSize: 14, color: DARK, textAlign: "right", maxWidth: "60%" }}>{r.val}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CART FOOTER */}
      {cartCount > 0 && (
        <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#fff", padding: "16px 20px 28px", boxShadow: "0 -4px 20px rgba(0,0,0,0.1)" }}>
          <button onClick={onCart} style={{ width: "100%", padding: "16px", background: ORANGE, color: "#fff", border: "none", borderRadius: 100, fontSize: 16, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: `0 6px 20px ${ORANGE}40` }}>
            <span style={{ background: "rgba(255,255,255,0.25)", color: "#fff", width: 28, height: 28, borderRadius: 50, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 800 }}>{cartCount}</span>
            <span>View Cart → ₦{total.toLocaleString()}</span>
            <span style={{ opacity: 0 }}>x</span>
          </button>
        </div>
      )}
    </div>
  );
}

function CartPage({ cart, setCart, onBack, onCheckout }) {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = 300;
  const total = subtotal + delivery;
  const [method, setMethod] = useState("pickup");

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i).filter(i => i.qty > 0));
  };

  if (cart.length === 0) return (
    <div style={{ fontFamily: "Inter, sans-serif", minHeight: "100vh", background: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 40 }}>
      <div style={{ fontSize: 80, marginBottom: 20 }}>🛒</div>
      <h2 style={{ fontSize: 22, fontWeight: 800, color: DARK, marginBottom: 8 }}>Your cart is empty</h2>
      <p style={{ color: "#888", textAlign: "center", marginBottom: 24 }}>Add some delicious food to get started!</p>
      <button onClick={onBack} style={{ padding: "14px 32px", background: ORANGE, color: "#fff", border: "none", borderRadius: 100, fontWeight: 700, cursor: "pointer", fontSize: 15 }}>Browse Food</button>
    </div>
  );

  return (
    <div style={{ fontFamily: "Inter, sans-serif", background: CREAM, minHeight: "100vh" }}>
      <div style={{ background: "#fff", padding: "14px 20px", display: "flex", alignItems: "center", gap: 14, position: "sticky", top: 0, zIndex: 50, boxShadow: "0 1px 8px rgba(0,0,0,0.06)" }}>
        <button onClick={onBack} style={{ background: "#f5f5f5", border: "none", borderRadius: 50, width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <ChevronLeft size={22} />
        </button>
        <h1 style={{ fontWeight: 800, fontSize: 18, color: DARK }}>Your Cart</h1>
      </div>

      <div style={{ padding: 20 }}>
        {/* ITEMS */}
        <div style={{ background: "#fff", borderRadius: 20, padding: 16, marginBottom: 16 }}>
          <h3 style={{ fontWeight: 700, color: DARK, marginBottom: 16, fontSize: 15 }}>Order items</h3>
          {cart.map(item => (
            <div key={item.id} style={{ display: "flex", gap: 12, marginBottom: 16, paddingBottom: 16, borderBottom: "1px solid #f5f5f5" }}>
              <img src={item.img} style={{ width: 56, height: 56, borderRadius: 12, objectFit: "cover" }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: DARK, marginBottom: 6 }}>{item.name}</div>
                <div style={{ fontWeight: 800, color: ORANGE, fontSize: 15 }}>₦{(item.price * item.qty).toLocaleString()}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <button onClick={() => updateQty(item.id, -1)} style={{ width: 28, height: 28, borderRadius: 50, background: "#f5f5f5", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {item.qty === 1 ? <Trash2 size={14} color="#EF4444" /> : <Minus size={14} color={DARK} />}
                </button>
                <span style={{ fontWeight: 800, minWidth: 16, textAlign: "center" }}>{item.qty}</span>
                <button onClick={() => updateQty(item.id, 1)} style={{ width: 28, height: 28, borderRadius: 50, background: ORANGE, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Plus size={14} color="#fff" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* DELIVERY */}
        <div style={{ background: "#fff", borderRadius: 20, padding: 16, marginBottom: 16 }}>
          <h3 style={{ fontWeight: 700, color: DARK, marginBottom: 14, fontSize: 15 }}>Delivery method</h3>
          <div style={{ display: "flex", gap: 10 }}>
            {[{ id: "pickup", label: "Pickup", icon: Store }, { id: "delivery", label: "Delivery", icon: Bike }].map(opt => (
              <button key={opt.id} onClick={() => setMethod(opt.id)} style={{ flex: 1, padding: "12px", borderRadius: 14, border: `2px solid ${method === opt.id ? ORANGE : "#e0e0e0"}`, background: method === opt.id ? ORANGE + "10" : "#fff", color: method === opt.id ? ORANGE : "#666", fontWeight: 700, cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                <opt.icon size={16} /> {opt.label}
              </button>
            ))}
          </div>
          {method === "delivery" && (
            <input placeholder="Enter delivery address / hostel block" style={{ width: "100%", marginTop: 12, padding: "12px 16px", borderRadius: 12, border: "1.5px solid #e0e0e0", fontSize: 14, outline: "none", boxSizing: "border-box" }} onFocus={e => e.target.style.border = `1.5px solid ${ORANGE}`} onBlur={e => e.target.style.border = "1.5px solid #e0e0e0"} />
          )}
        </div>

        {/* SUMMARY */}
        <div style={{ background: "#fff", borderRadius: 20, padding: 20, marginBottom: 20 }}>
          <h3 style={{ fontWeight: 700, color: DARK, marginBottom: 14, fontSize: 15 }}>Order summary</h3>
          {[{ label: "Subtotal", val: subtotal }, { label: `Delivery fee ${method === "pickup" ? "(free)" : ""}`, val: method === "pickup" ? 0 : delivery }].map(r => (
            <div key={r.label} style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <span style={{ color: "#666", fontSize: 14 }}>{r.label}</span>
              <span style={{ fontWeight: 600, color: r.val === 0 ? GREEN : DARK }}>{r.val === 0 ? "FREE" : `₦${r.val.toLocaleString()}`}</span>
            </div>
          ))}
          <div style={{ borderTop: "1px solid #f0f0f0", paddingTop: 12, display: "flex", justifyContent: "space-between", marginTop: 8 }}>
            <span style={{ fontWeight: 800, fontSize: 16, color: DARK }}>Total</span>
            <span style={{ fontWeight: 900, fontSize: 20, color: ORANGE }}>₦{(subtotal + (method === "delivery" ? delivery : 0)).toLocaleString()}</span>
          </div>
        </div>

        {/* PAYMENT */}
        <div style={{ background: "#fff", borderRadius: 20, padding: 16, marginBottom: 20 }}>
          <h3 style={{ fontWeight: 700, color: DARK, marginBottom: 14, fontSize: 15 }}>Payment method</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[{ id: "pickup", label: "Pay on Pickup", icon: "💵" }, { id: "transfer", label: "Bank Transfer", icon: "🏦" }, { id: "card", label: "Debit Card", icon: "💳" }].map(p => (
              <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", borderRadius: 14, border: "1.5px solid #e0e0e0", cursor: "pointer", background: "#fafafa" }}>
                <span style={{ fontSize: 20 }}>{p.icon}</span>
                <span style={{ fontWeight: 600, fontSize: 14, color: DARK, flex: 1 }}>{p.label}</span>
                <div style={{ width: 20, height: 20, borderRadius: 50, border: `2px solid ${ORANGE}`, background: p.id === "transfer" ? ORANGE : "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {p.id === "transfer" && <div style={{ width: 8, height: 8, borderRadius: 50, background: "#fff" }} />}
                </div>
              </div>
            ))}
          </div>
        </div>

        <button onClick={onCheckout} style={{ width: "100%", padding: "18px", background: ORANGE, color: "#fff", border: "none", borderRadius: 100, fontSize: 17, fontWeight: 800, cursor: "pointer", boxShadow: `0 8px 24px ${ORANGE}40`, marginBottom: 16 }}>
          Place Order 🚀
        </button>

        <div style={{ display: "flex", justifyContent: "center", gap: 20 }}>
          {[{ icon: Shield, text: "Secure checkout" }, { icon: Bike, text: "Real-time tracking" }, { icon: CheckCircle, text: "100% satisfaction" }].map(b => (
            <div key={b.text} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: "#888" }}>
              <b.icon size={13} color={GREEN} /> {b.text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ConfirmPage({ onContinue }) {
  return (
    <div style={{ fontFamily: "Inter, sans-serif", minHeight: "100vh", background: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 40, textAlign: "center" }}>
      <style>{`@keyframes checkPop { 0%{transform:scale(0);opacity:0} 60%{transform:scale(1.2)} 100%{transform:scale(1);opacity:1} } @keyframes ringPulse { 0%{transform:scale(1);opacity:0.6} 100%{transform:scale(1.8);opacity:0} }`}</style>
      <div style={{ position: "relative", marginBottom: 32 }}>
        <div style={{ position: "absolute", inset: "-20px", borderRadius: "50%", border: `3px solid ${GREEN}`, animation: "ringPulse 2s infinite" }} />
        <div style={{ width: 100, height: 100, borderRadius: "50%", background: `${GREEN}15`, display: "flex", alignItems: "center", justifyContent: "center", animation: "checkPop 0.5s ease-out" }}>
          <CheckCircle size={50} color={GREEN} />
        </div>
      </div>
      <h1 style={{ fontSize: 30, fontWeight: 900, color: DARK, marginBottom: 8 }}>Order Placed! 🎉</h1>
      <p style={{ color: "#888", fontSize: 16, marginBottom: 8, lineHeight: 1.6 }}>Your order is confirmed and the vendor is being notified.</p>
      <div style={{ background: CREAM, borderRadius: 16, padding: "14px 24px", marginBottom: 8 }}>
        <div style={{ fontSize: 13, color: "#888", marginBottom: 4 }}>Order ID</div>
        <div style={{ fontWeight: 800, fontSize: 18, color: DARK }}>#FDI-{Math.floor(Math.random() * 90000 + 10000)}</div>
      </div>
      <div style={{ background: ORANGE + "15", borderRadius: 16, padding: "14px 32px", marginBottom: 36 }}>
        <div style={{ fontSize: 13, color: "#888", marginBottom: 2 }}>Estimated delivery</div>
        <div style={{ fontWeight: 800, fontSize: 22, color: ORANGE }}>15–25 minutes</div>
      </div>
      <button style={{ width: "100%", maxWidth: 320, padding: "16px", background: ORANGE, color: "#fff", border: "none", borderRadius: 100, fontSize: 16, fontWeight: 700, cursor: "pointer", marginBottom: 14 }}>
        Track My Order 📍
      </button>
      <button onClick={onContinue} style={{ background: "none", border: `2px solid #e0e0e0`, color: DARK, padding: "14px 32px", borderRadius: 100, fontSize: 15, fontWeight: 600, cursor: "pointer", maxWidth: 320, width: "100%" }}>
        Continue Shopping
      </button>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("landing");
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [cart, setCart] = useState([]);
  const [showSignIn, setShowSignIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: Inter, sans-serif; }
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes marquee { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        @keyframes checkPop { 0%{transform:scale(0);opacity:0} 60%{transform:scale(1.2)} 100%{transform:scale(1);opacity:1} }
        @keyframes ringPulse { 0%{transform:scale(1);opacity:0.6} 100%{transform:scale(1.8);opacity:0} }
        button { font-family: Inter, sans-serif; }
        input { font-family: Inter, sans-serif; }
      `}</style>

      {page === "landing" && (
        <LandingPage
          onSignIn={() => setShowSignIn(true)}
          onSignUp={() => setShowSignUp(true)}
          onExplore={() => { if (!isLoggedIn) { setShowSignIn(true); } else { setPage("home"); } }}
        />
      )}
      {page === "home" && (
        <AppHome
          onVendor={(v) => { setSelectedVendor(v); setPage("vendor"); }}
          onCart={() => setPage("cart")}
          cartCount={cartCount}
          onSignOut={() => { setIsLoggedIn(false); setPage("landing"); }}
        />
      )}
      {page === "vendor" && selectedVendor && (
        <VendorPage
          vendor={selectedVendor}
          onBack={() => setPage("home")}
          onCart={() => setPage("cart")}
          cart={cart}
          setCart={setCart}
        />
      )}
      {page === "cart" && (
        <CartPage
          cart={cart}
          setCart={setCart}
          onBack={() => setPage(selectedVendor ? "vendor" : "home")}
          onCheckout={() => setPage("confirm")}
        />
      )}
      {page === "confirm" && (
        <ConfirmPage onContinue={() => { setCart([]); setPage("home"); }} />
      )}

      <SignInModal
        open={showSignIn}
        onClose={() => setShowSignIn(false)}
        onSignIn={() => { setShowSignIn(false); setIsLoggedIn(true); setPage("home"); }}
        switchToSignUp={() => { setShowSignIn(false); setShowSignUp(true); }}
      />
      <SignUpModal
        open={showSignUp}
        onClose={() => setShowSignUp(false)}
        onSignUp={() => { setShowSignUp(false); setIsLoggedIn(true); setPage("home"); }}
        switchToSignIn={() => { setShowSignUp(false); setShowSignIn(true); }}
      />
    </>
  );
}
