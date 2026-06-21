import React, { useState } from "react";

// ─────────────────────────────────────────────
// Shared portal header (used by legal/contact/about)
// ─────────────────────────────────────────────
function PortalHeader({ setAppView }) {
  return (
    <header className="public-nav">
      <div className="public-nav-container">
        <div className="public-logo" onClick={() => setAppView("landing")} style={{ cursor: "pointer" }}>
          <div className="public-logo-mark">CIQ</div>
          <div className="public-logo-text">
            <span className="public-logo-name">CompatIQ</span>
            <span className="public-logo-sub">Enterprise Compatibility Intelligence</span>
          </div>
        </div>
        <button className="pub-btn pub-btn-secondary" onClick={() => setAppView("landing")}>
          ← Back to Home
        </button>
      </div>
    </header>
  );
}

// ─────────────────────────────────────────────
// Shared portal footer
// ─────────────────────────────────────────────
function PortalFooter({ setAppView }) {
  return (
    <footer className="pub-footer-mini">
      <div className="pub-footer-mini-inner">
        <p>© 2026 CompatIQ. Enterprise compatibility intelligence for safer infrastructure upgrades.</p>
        <div className="pub-footer-mini-links">
          <span onClick={() => setAppView("terms")}>Terms</span>
          <span onClick={() => setAppView("privacy")}>Privacy</span>
          <span onClick={() => setAppView("contact")}>Contact</span>
          <span onClick={() => setAppView("about")}>About</span>
        </div>
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────────
// 1. PUBLIC LANDING PAGE
// ─────────────────────────────────────────────
export function PublicLandingPage({ setAppView }) {
  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="public-site">

      {/* ── NAVBAR ── */}
      <header className="public-nav sticky-nav">
        <div className="public-nav-container">
          <div className="public-logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ cursor: "pointer" }}>
            <div className="public-logo-mark">CIQ</div>
            <div className="public-logo-text">
              <span className="public-logo-name">CompatIQ</span>
              <span className="public-logo-sub">Enterprise Compatibility Intelligence</span>
            </div>
          </div>

          <nav className="public-nav-links">
            <span onClick={() => scrollToId("purpose")}>Purpose</span>
            <span onClick={() => scrollToId("how-it-works")}>How It Works</span>
            <span onClick={() => scrollToId("proof")}>Proof</span>
            <span onClick={() => scrollToId("contact-section")}>Contact</span>
          </nav>

          <div className="public-nav-actions">
            <button className="pub-btn pub-btn-ghost" onClick={() => setAppView("login")} id="nav-login-btn">
              Login
            </button>
            <button className="pub-btn pub-btn-secondary" onClick={() => setAppView("signup")} id="nav-signup-btn">
              Sign Up
            </button>
            <button className="pub-btn pub-btn-primary" onClick={() => setAppView("dashboard")} id="nav-demo-btn">
              Launch Demo
            </button>
          </div>
        </div>
      </header>

      {/* ── HERO SECTION ── */}
      <section className="pub-hero">
        <div className="pub-hero-glow-1"></div>
        <div className="pub-hero-glow-2"></div>
        <div className="pub-hero-grid">

          {/* Left: Content */}
          <div className="pub-hero-content">
            <span className="pub-badge">Next-Gen Upgrade Readiness</span>
            <h1 className="pub-hero-title">
              CompatIQ turns compatibility documents into upgrade-ready intelligence.
            </h1>
            <p className="pub-hero-subtitle">
              Upload vendor release notes, support matrices, and compatibility guides. CompatIQ extracts rules, checks enterprise inventory, explains violations, and helps teams decide which devices are safe, risky, blocked, or unknown before upgrades.
            </p>

            <div className="pub-hero-actions">
              <button className="pub-btn pub-btn-primary pub-btn-lg" onClick={() => setAppView("dashboard")} id="hero-launch-demo">
                Launch Demo
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginLeft: 8, verticalAlign: "middle" }}>
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
              <button className="pub-btn pub-btn-secondary pub-btn-lg" onClick={() => setAppView("login")} id="hero-login-btn">
                Login
              </button>
              <button className="pub-btn pub-btn-ghost pub-btn-lg" onClick={() => setAppView("signup")} id="hero-signup-btn">
                Sign Up
              </button>
            </div>

            <p className="pub-trust-line">
              Document-to-rule extraction · Evidence-backed compliance · Assistant-driven remediation
            </p>
          </div>

          {/* Right: Dashboard Preview Card */}
          <div className="pub-hero-preview-wrapper">
            <div className="pub-dashboard-preview">
              <div className="preview-header">
                <span className="preview-dot red"></span>
                <span className="preview-dot yellow"></span>
                <span className="preview-dot green"></span>
                <span className="preview-title">CompatIQ Pipeline Telemetry</span>
              </div>
              <div className="preview-body">
                <div className="preview-item">
                  <div className="preview-item-left">
                    <span className="preview-icon">📄</span>
                    <div>
                      <strong>Document Uploaded</strong>
                      <span>vSphere_8.0_Release_Notes.pdf</span>
                    </div>
                  </div>
                  <span className="preview-badge success">Parsed</span>
                </div>
                <div className="preview-item">
                  <div className="preview-item-left">
                    <span className="preview-icon">⚙️</span>
                    <div>
                      <strong>Rules Extracted</strong>
                      <span>42 active rule candidates found</span>
                    </div>
                  </div>
                  <span className="preview-badge success">Traceable</span>
                </div>
                <div className="preview-item">
                  <div className="preview-item-left">
                    <span className="preview-icon">🖥️</span>
                    <div>
                      <strong>Inventory Checked</strong>
                      <span>5 enterprise host profiles sync'd</span>
                    </div>
                  </div>
                  <span className="preview-badge info">Active</span>
                </div>
                <div className="preview-item">
                  <div className="preview-item-left">
                    <span className="preview-icon">⚠️</span>
                    <div>
                      <strong>Violations Explained</strong>
                      <span>2 critical gaps isolated</span>
                    </div>
                  </div>
                  <span className="preview-badge danger">2 Blocked</span>
                </div>
                <div className="preview-item">
                  <div className="preview-item-left">
                    <span className="preview-icon">💬</span>
                    <div>
                      <strong>Assistant Remediation</strong>
                      <span>Chat engine grounded on rules & logs</span>
                    </div>
                  </div>
                  <span className="preview-badge warning">Ready</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: PROBLEM / PURPOSE ── */}
      <section className="pub-section pub-section-light" id="purpose">
        <div className="pub-section-container">
          <div className="pub-section-header">
            <span className="pub-eyebrow">The Challenge</span>
            <h2 className="pub-section-title">
              Enterprise upgrades fail when compatibility knowledge stays trapped inside documents.
            </h2>
          </div>
          <div className="pub-problem-grid">
            {[
              { num: "01", title: "Trapped Vendor Notes", text: "Vendor release notes are long, complex, and hard to compare manually, leading to missed dependencies." },
              { num: "02", title: "Scattered Rule Formats", text: "Compatibility rules are scattered across PDFs, TXT files, CSV matrices, and tables, causing information silos." },
              { num: "03", title: "Blind Upgrade Risks", text: "Infrastructure teams need to know upgrade risks before touching production devices, but lack predictive views." },
              { num: "04", title: "Audit Gaps", text: "Manual checking is slow, error-prone, and difficult to audit, putting system compliance at risk." },
              { num: "05", title: "Incomplete Profiles", text: "Missing BIOS, firmware, OS, HBA, CPU, or operational readiness data blocks upgrade pipelines silently." },
            ].map(({ num, title, text }) => (
              <div className="pub-problem-card" key={num}>
                <span className="pub-problem-num">{num}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4: SOLUTION / VALUE PROPOSITION ── */}
      <section className="pub-section pub-section-white">
        <div className="pub-section-container">
          <div className="pub-section-header">
            <span className="pub-eyebrow">The Solution</span>
            <h2 className="pub-section-title">CompatIQ converts documents into explainable compliance decisions.</h2>
            <p className="pub-section-desc">
              CompatIQ helps enterprises move from static vendor documents to machine-readable rules, inventory evaluation, source-backed evidence, and AI-assisted remediation.
            </p>
          </div>
          <div className="pub-card-grid">
            {[
              { icon: "⚡", title: "Document-to-Rule Extraction", text: "Converts release notes and compatibility matrices into normalized rule candidates using AI chunking." },
              { icon: "🔍", title: "Evidence-Backed Review", text: "Every rule links back to source document text, page, table, or evidence snippet for absolute traceability." },
              { icon: "🖥️", title: "Device Compliance Analysis", text: "Approved rules are evaluated against real inventory data to classify upgrade readiness with clear outcomes." },
              { icon: "💬", title: "Assistant-Based Remediation", text: "Teams can ask why a device failed and get dynamic remediation guidance grounded on vendor documentation." },
            ].map(({ icon, title, text }) => (
              <div className="pub-card" key={title}>
                <div className="pub-card-icon">{icon}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 5: HOW IT WORKS ── */}
      <section className="pub-section pub-section-light" id="how-it-works">
        <div className="pub-section-container">
          <div className="pub-section-header">
            <span className="pub-eyebrow">Methodology</span>
            <h2 className="pub-section-title">How CompatIQ works</h2>
          </div>
          <div className="pub-steps-grid">
            {[
              { n: 1, title: "Upload Documents", text: "Upload vendor release notes, compatibility guides, TXT files, PDFs, and CSV matrices." },
              { n: 2, title: "Extract Rules", text: "AI extracts rule candidates with confidence scores and source evidence metadata." },
              { n: 3, title: "Review and Approve", text: "Human reviewers approve, reject, or edit extracted rules inside the review workspace." },
              { n: 4, title: "Check Inventory", text: "CompatIQ compares approved rules against enterprise device inventory configurations." },
              { n: 5, title: "Explain Outcomes", text: "Devices are marked safe, risky, blocked, or unknown with source-backed explanations." },
              { n: 6, title: "Ask Assistant", text: "Users ask for evidence, root cause, and remediation steps through the AI assistant." },
            ].map(({ n, title, text }) => (
              <div className="pub-step-card" key={n}>
                <div className="pub-step-num">{n}</div>
                <div className="pub-step-body">
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 6: FEATURES ── */}
      <section className="pub-section pub-section-white" id="features">
        <div className="pub-section-container">
          <div className="pub-section-header">
            <span className="pub-eyebrow">Enterprise Capabilities</span>
            <h2 className="pub-section-title">Built for document-centered compliance intelligence</h2>
          </div>
          <div className="pub-card-grid pub-card-grid-3">
            {[
              { title: "Document Intelligence Workspace", text: "Centralized ingestion view for all compatibility vendor PDFs, TXTs, and CSVs with real-time status trackers." },
              { title: "Page and Chunk Evidence", text: "Locates rule details exactly on pages to eliminate AI hallucinations and speed audits." },
              { title: "Rule Candidate Review", text: "Intermediate queue mapping AI confidence scores, triggers, and targets prior to catalog approval." },
              { title: "Approved Rules Repository", text: "A machine-readable knowledge base of active compliance rules running checks against device specs." },
              { title: "Enterprise Inventory Connection", text: "PostgreSQL connector syncs BIOS, OS, firmware, operational state, and readiness details." },
              { title: "Compliance Scan", text: "Matches host details against approved rules in seconds to classify upgrade safety profiles." },
              { title: "Root Cause Analysis", text: "Unfolds compound failures and graphs rule violation chains with links to vendor source texts." },
              { title: "Evidence-Aware Assistant", text: "Local Gemma 2 LLM answering natural queries with grounding context from documents and scan results." },
              { title: "Audit Log and Traceability", text: "Chronological system activity trail recording pipeline events, user decisions, scans, and system status." },
            ].map(({ title, text }) => (
              <div className="pub-card" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 7: PROOF ── */}
      <section className="pub-section pub-section-light" id="proof">
        <div className="pub-section-container">
          <div className="pub-section-header">
            <span className="pub-eyebrow">Credibility</span>
            <h2 className="pub-section-title">Designed for a realistic enterprise upgrade workflow</h2>
          </div>
          <div className="pub-proof-grid">
            <div className="pub-proof-card">
              <h3>Demo Stats Overview</h3>
              <div className="pub-proof-stats">
                {[
                  { val: "5", label: "Demo Device Outcomes" },
                  { val: "40+", label: "Extracted Rule Candidates" },
                  { val: "PDF, TXT, CSV", label: "Vendor Specifications Support" },
                  { val: "Granular", label: "BIOS, OS, CPU, HBA, Firmware & State checks" },
                ].map(({ val, label }) => (
                  <div className="pub-proof-stat" key={label}>
                    <strong>{val}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="pub-proof-card">
              <h3>Grounded Traceability</h3>
              <ul className="pub-proof-list">
                <li>Every rule candidate preserves document name, page reference, and exact text chunks.</li>
                <li>Comprehensive log system tracks scan runs, approval stamps, and sync status for auditing.</li>
                <li>Zero-guess compliance classification separates clean states from partial telemetry.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 8: DEMO SCENARIOS ── */}
      <section className="pub-section pub-section-white">
        <div className="pub-section-container">
          <div className="pub-section-header">
            <span className="pub-eyebrow">Device Gaps</span>
            <h2 className="pub-section-title">Demo-ready compatibility outcomes</h2>
            <p className="pub-section-desc">
              CompatIQ is demonstrated using realistic enterprise devices that represent the most important compliance outcomes.
            </p>
          </div>
          <div className="pub-scenario-grid">
            {[
              { status: "safe",      label: "Safe",      title: "Fully Compliant",         text: "Device satisfies all approved compatibility rules and is ready for update." },
              { status: "blocked",   label: "Blocked",   title: "Critical BIOS Violation",  text: "BIOS version is below the vendor-supported minimum version required for OS upgrade." },
              { status: "risk",      label: "Risk",      title: "Compound Rule Violation",  text: "Server fails only when OS, HBA, CPU, and BIOS conditions are checked together." },
              { status: "readiness", label: "Readiness", title: "Readiness Failure",        text: "Device is compatible but blocked by operation issues like pending reboot or low disk space." },
              { status: "unknown",   label: "Unknown",   title: "Missing Data",             text: "Inventory telemetry is incomplete, so CompatIQ marks the result unknown instead of guessing." },
            ].map(({ status, label, title, text }) => (
              <div className={`pub-scenario-card pub-scenario-${status}`} key={status}>
                <span className={`pub-scenario-badge ${status}`}>{label}</span>
                <h4>{title}</h4>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 9: CTA ── */}
      <section className="pub-cta-section">
        <div className="pub-cta-inner">
          <h2>Know upgrade risk before production changes.</h2>
          <p>Start from a vendor document, approve extracted rules, scan inventory, and explain every risky or blocked device with evidence.</p>
          <div className="pub-cta-buttons">
            <button className="pub-btn pub-btn-primary pub-btn-lg" onClick={() => setAppView("dashboard")} id="cta-launch-demo">
              Launch Demo Workspace
            </button>
            <button className="pub-btn pub-btn-secondary pub-btn-lg" onClick={() => setAppView("login")} id="cta-login-btn">
              Login
            </button>
            <button className="pub-btn pub-btn-ghost pub-btn-lg" onClick={() => setAppView("signup")} id="cta-signup-btn">
              Sign Up
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="pub-footer" id="contact-section">
        <div className="pub-footer-container">
          <div className="pub-footer-cols">
            <div className="pub-footer-brand">
              <div className="public-logo" style={{ marginBottom: 14 }}>
                <div className="public-logo-mark">CIQ</div>
                <span className="public-logo-name" style={{ color: "#f8fafc" }}>CompatIQ</span>
              </div>
              <p>Enterprise Compatibility Intelligence for safer infrastructure upgrades.</p>
            </div>

            <div className="pub-footer-col">
              <h4>Product</h4>
              <span onClick={() => scrollToId("purpose")}>Purpose</span>
              <span onClick={() => scrollToId("how-it-works")}>How it Works</span>
              <span onClick={() => scrollToId("features")}>Features</span>
              <span onClick={() => setAppView("dashboard")}>Launch Demo</span>
            </div>

            <div className="pub-footer-col">
              <h4>Company</h4>
              <span onClick={() => setAppView("about")}>About</span>
              <span onClick={() => setAppView("contact")}>Contact Us</span>
            </div>

            <div className="pub-footer-col">
              <h4>Legal</h4>
              <span onClick={() => setAppView("terms")}>Terms and Conditions</span>
              <span onClick={() => setAppView("privacy")}>Privacy Policy</span>
            </div>
          </div>

          <div className="pub-footer-bottom">
            <p>© 2026 CompatIQ. Enterprise compatibility intelligence for safer infrastructure upgrades.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ─────────────────────────────────────────────
// 2. LOGIN PAGE
// ─────────────────────────────────────────────
export function LoginPage({ setAppView }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }
    setAppView("dashboard");
  };

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ animation: "publicFadeUp 0.42s ease both" }}>
        {/* Logo */}
        <div className="auth-logo" onClick={() => setAppView("landing")} style={{ cursor: "pointer" }}>
          <div className="public-logo-mark">CIQ</div>
          <span className="public-logo-name" style={{ color: "#0f172a" }}>CompatIQ</span>
        </div>

        <h2 className="auth-title">Welcome back to CompatIQ</h2>
        <p className="auth-subtitle">Login to continue to your compatibility intelligence workspace.</p>

        {error && <div className="auth-error-alert">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-field">
            <label htmlFor="login-email">Email Address</label>
            <input
              type="email"
              id="login-email"
              className="auth-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
            />
          </div>

          <div className="auth-field">
            <div className="auth-field-row">
              <label htmlFor="login-password">Password</label>
              <span className="auth-link-sm" onClick={() => setAppView("forgot-password")}>
                Forgot password?
              </span>
            </div>
            <input
              type="password"
              id="login-password"
              className="auth-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <button type="submit" className="pub-btn pub-btn-primary auth-btn" id="login-submit-btn">
            Login
          </button>
          <button type="button" className="pub-btn pub-btn-secondary auth-btn" onClick={() => setAppView("dashboard")} id="login-demo-btn">
            Continue Demo
          </button>
        </form>

        <div className="auth-link-row">
          <span className="auth-link-text">New to CompatIQ?</span>
          <span className="auth-link" onClick={() => setAppView("signup")}>Sign Up</span>
        </div>

        <span className="auth-back-link" onClick={() => setAppView("landing")}>
          ← Back to landing
        </span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 3. SIGN UP PAGE
// ─────────────────────────────────────────────
export function SignUpPage({ setAppView }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !password || !confirm) {
      setError("Please fill in all fields.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    setAppView("dashboard");
  };

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ animation: "publicFadeUp 0.42s ease both" }}>
        {/* Logo */}
        <div className="auth-logo" onClick={() => setAppView("landing")} style={{ cursor: "pointer" }}>
          <div className="public-logo-mark">CIQ</div>
          <span className="public-logo-name" style={{ color: "#0f172a" }}>CompatIQ</span>
        </div>

        <h2 className="auth-title">Create your CompatIQ account</h2>
        <p className="auth-subtitle">Start building a document-centered compatibility intelligence workspace.</p>

        {error && <div className="auth-error-alert">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-field">
            <label htmlFor="signup-name">Full Name</label>
            <input
              type="text"
              id="signup-name"
              className="auth-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Smith"
            />
          </div>

          <div className="auth-field">
            <label htmlFor="signup-email">Work Email</label>
            <input
              type="email"
              id="signup-email"
              className="auth-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
            />
          </div>

          <div className="auth-field">
            <label htmlFor="signup-password">Password</label>
            <input
              type="password"
              id="signup-password"
              className="auth-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a strong password"
            />
          </div>

          <div className="auth-field">
            <label htmlFor="signup-confirm">Confirm Password</label>
            <input
              type="password"
              id="signup-confirm"
              className="auth-input"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Re-enter your password"
            />
          </div>

          <button type="submit" className="pub-btn pub-btn-primary auth-btn" id="signup-submit-btn">
            Create Account
          </button>
          <button type="button" className="pub-btn pub-btn-secondary auth-btn" onClick={() => setAppView("dashboard")} id="signup-demo-btn">
            Continue Demo
          </button>
        </form>

        <div className="auth-link-row">
          <span className="auth-link-text">Already have an account?</span>
          <span className="auth-link" onClick={() => setAppView("login")}>Login</span>
        </div>

        <span className="auth-back-link" onClick={() => setAppView("landing")}>
          ← Back to landing
        </span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 4. FORGOT PASSWORD PAGE
// ─────────────────────────────────────────────
export function ForgotPasswordPage({ setAppView }) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSent(true);
  };

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ animation: "publicFadeUp 0.42s ease both" }}>
        <div className="auth-logo" onClick={() => setAppView("landing")} style={{ cursor: "pointer" }}>
          <div className="public-logo-mark">CIQ</div>
          <span className="public-logo-name" style={{ color: "#0f172a" }}>CompatIQ</span>
        </div>

        <h2 className="auth-title">Reset your password</h2>
        <p className="auth-subtitle">Enter your email and we'll send reset instructions if the account exists.</p>

        {sent ? (
          <div className="auth-success-alert">
            <p>If this email exists, reset instructions have been sent.</p>
            <button className="pub-btn pub-btn-primary auth-btn" onClick={() => setAppView("login")} style={{ marginTop: 16 }}>
              Back to Login
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-field">
              <label htmlFor="reset-email">Email Address</label>
              <input
                type="email"
                id="reset-email"
                className="auth-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                required
              />
            </div>
            <button type="submit" className="pub-btn pub-btn-primary auth-btn" id="reset-submit-btn">
              Send Reset Link
            </button>
            <button type="button" className="pub-btn pub-btn-secondary auth-btn" onClick={() => setAppView("login")} id="reset-back-login">
              Back to Login
            </button>
          </form>
        )}

        <span className="auth-back-link" onClick={() => setAppView("landing")}>
          ← Back to Landing
        </span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 5. TERMS & PRIVACY (LEGAL) PAGES
// ─────────────────────────────────────────────
export function LegalPage({ type, setAppView }) {
  const isTerms = type === "terms";
  return (
    <div className="legal-page-layout">
      <PortalHeader setAppView={setAppView} />
      <main className="legal-main">
        <div className="legal-card">
          {isTerms ? (
            <>
              <h2>Terms and Conditions</h2>
              <p className="legal-updated">Last Updated: June 21, 2026</p>
              <h3>1. Platform Use</h3>
              <p>CompatIQ provides AI-assisted compatibility checks and compliance analysis. By launching the demo or sign-in portals, you agree that your actions inside the platform are for demo and evaluation purposes only.</p>
              <h3>2. Demo Limitations</h3>
              <p>The CompatIQ platform is structured as a high-fidelity enterprise demonstration. Features like AI parsing, SQL database connectivity, scan classifications, and assistant chats are designed for sandbox validation and are not intended to represent absolute production guarantees without user validation.</p>
              <h3>3. No Production Guarantee</h3>
              <p>No upgrade decisions should be performed in production systems solely based on CompatIQ recommendations without manual review by qualified infrastructure engineers.</p>
              <h3>4. User Responsibility</h3>
              <p>You agree not to upload files containing toxic code, production secrets, proprietary keys, or unsecured personal records. Any uploaded document is processed locally by the LLM system in the current sandbox setup.</p>
              <h3>5. Contact</h3>
              <p>For questions regarding platform terms, contact us through our portal form.</p>
            </>
          ) : (
            <>
              <h2>Privacy Policy</h2>
              <p className="legal-updated">Last Updated: June 21, 2026</p>
              <h3>1. Uploaded Documents</h3>
              <p>CompatIQ processes compatibility documents (PDF specifications, CSV matrices, and release TXT files). These files are stored within local sandbox directories and analyzed by artificial intelligence to extract rule candidates.</p>
              <h3>2. Demo Environment Notice</h3>
              <p>This deployment represents a sandbox demonstration system. No document chunks or database structures are sold, leased, or distributed to third-party advertising networks. Everything is restricted to the current application scope.</p>
              <h3>3. No Sale of User Data</h3>
              <p>CompatIQ does not sell or distribute user configurations, host hostnames, violation descriptions, or login credential simulations to external entities.</p>
              <h3>4. Data Subject Inquiries</h3>
              <p>If you wish to purge all uploaded telemetry, database connection strings, and rule databases, you can do so by wiping local storage or resetting sandbox state.</p>
            </>
          )}
        </div>
      </main>
      <PortalFooter setAppView={setAppView} />
    </div>
  );
}

// ─────────────────────────────────────────────
// 6. CONTACT PAGE
// ─────────────────────────────────────────────
export function ContactPage({ setAppView }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="legal-page-layout">
      <PortalHeader setAppView={setAppView} />
      <main className="legal-main">
        <div className="legal-card" style={{ maxWidth: 600, margin: "0 auto" }}>
          <h2>Contact Us</h2>
          <p className="legal-subtitle">Have questions about CompatIQ? Reach out to us.</p>

          {submitted ? (
            <div className="auth-success-alert">
              <strong>Thank you for contacting us!</strong>
              <p>Your message has been sent. We will get back to you shortly.</p>
              <button className="pub-btn pub-btn-primary auth-btn" onClick={() => setAppView("landing")} style={{ marginTop: 16 }}>
                Back to Home
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="auth-field">
                <label htmlFor="contact-name">Full Name</label>
                <input type="text" id="contact-name" className="auth-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Name" required />
              </div>
              <div className="auth-field">
                <label htmlFor="contact-email">Email Address</label>
                <input type="email" id="contact-email" className="auth-input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" required />
              </div>
              <div className="auth-field">
                <label htmlFor="contact-msg">Message</label>
                <textarea
                  id="contact-msg"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us how we can help..."
                  rows="5"
                  className="auth-input"
                  style={{ resize: "vertical", height: "auto" }}
                  required
                />
              </div>
              <button type="submit" className="pub-btn pub-btn-primary auth-btn">Submit Message</button>
            </form>
          )}
        </div>
      </main>
      <PortalFooter setAppView={setAppView} />
    </div>
  );
}

// ─────────────────────────────────────────────
// 7. ABOUT PAGE
// ─────────────────────────────────────────────
export function AboutPage({ setAppView }) {
  return (
    <div className="legal-page-layout">
      <PortalHeader setAppView={setAppView} />
      <main className="legal-main">
        <div className="legal-card">
          <h2>About CompatIQ</h2>
          <p className="legal-subtitle">Translating complex documentation into precise compatibility checks.</p>
          <p>CompatIQ is an AI-powered compatibility and configuration compliance engine that converts vendor documents (PDF guides, release text files, CSV tables) into structured compliance rules, checks enterprise inventory database sources, explains violations, and supports remediation planning through an evidence-grounded AI assistant.</p>
          <h3>Why CompatIQ?</h3>
          <p>Enterprise infrastructure upgrades often run into unseen gaps: a host BIOS version that falls below a vendor requirements threshold, BIOS settings that conflict with newer kernels, or compound limitations where a CPU and HBA card configuration works fine under vSphere 7 but fails under vSphere 8.</p>
          <p>Historically, finding these problems required senior architects spending weeks reviewing thousand-page PDFs. CompatIQ automates this entire lifecycle, maintaining complete traceability so that every scan outcome points to the exact chunk of text in the original manual that triggered the rule.</p>
          <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button className="pub-btn pub-btn-primary" onClick={() => setAppView("dashboard")}>Launch Workspace Demo</button>
            <button className="pub-btn pub-btn-secondary" onClick={() => setAppView("landing")}>Back to Home</button>
          </div>
        </div>
      </main>
      <PortalFooter setAppView={setAppView} />
    </div>
  );
}
