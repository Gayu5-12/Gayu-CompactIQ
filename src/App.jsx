import React, { useState, useEffect, useRef } from "react";
import { PublicLandingPage, LoginPage, SignUpPage, ForgotPasswordPage, LegalPage, ContactPage, AboutPage } from "./PublicPortal";

// ─────────────────────────────────────────────
// Constants
// ─────────────────────────────────────────────
// SVG icon components
const Icons = {
  Overview: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
      <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
    </svg>
  ),
  Documents: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
    </svg>
  ),
  Inventory: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3"/>
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
    </svg>
  ),
  Compliance: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      <polyline points="9 12 11 14 15 10"/>
    </svg>
  ),
  Analysis: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/>
      <line x1="6" y1="20" x2="6" y2="14"/>
    </svg>
  ),
  Assistant: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    </svg>
  ),
  Settings: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14M12 2v2m0 16v2m8-10h2M2 12H0m15.54-6.46 1.41-1.41M5.05 18.95l-1.41 1.41M18.95 18.95l1.41 1.41M5.05 5.05 3.64 3.64"/>
    </svg>
  ),
  ChevronRight: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6"/>
    </svg>
  ),
  ChevronLeft: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6"/>
    </svg>
  ),
  AuditLog: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>
  ),
};

const navItems = [
  { id: "Overview",   label: "Overview",   Icon: Icons.Overview   },
  { id: "Documents",  label: "Documents",   Icon: Icons.Documents  },
  { id: "Inventory",  label: "Inventory",   Icon: Icons.Inventory  },
  { id: "Compliance", label: "Compliance",  Icon: Icons.Compliance },
  { id: "Analysis",   label: "Analysis",    Icon: Icons.Analysis   },
  { id: "Assistant",  label: "Assistant",   Icon: Icons.Assistant  },
  { id: "AuditLog",   label: "Audit Log",   Icon: Icons.AuditLog   },
];

const workflowStages = [
  {
    id: "doc_processing",
    title: "Document Processing",
    description: "PDF ingestion, OCR, structure parsing and metadata extraction",
    detail: "",
    duration: "",
    timestamp: "",
  },
  {
    id: "rule_extraction",
    title: "Rule Extraction",
    description: "AI identifies compatibility constraints, dependencies and exclusions",
    detail: "",
    duration: "",
    timestamp: "",
  },
  {
    id: "rule_validation",
    title: "Rule Validation",
    description: "Human review of extracted candidates in the Review Queue",
    detail: "",
    duration: "Manual step",
    timestamp: "",
  },
  {
    id: "kb_generation",
    title: "Knowledge Base Generation",
    description: "Approved rules written to the compliance knowledge graph",
    detail: "",
    duration: "",
    timestamp: "",
  },
  {
    id: "inventory_sync",
    title: "Inventory Sync",
    description: "Pull device records from PostgreSQL and normalise schema",
    detail: "",
    duration: "",
    timestamp: "",
  },
  {
    id: "compliance_analysis",
    title: "Compliance Analysis",
    description: "Match every device against all approved rules",
    detail: "",
    duration: "",
    timestamp: "",
  },
  {
    id: "root_cause",
    title: "Root Cause Analysis",
    description: "Trace violations back to source evidence and dependency chains",
    detail: "",
    duration: "",
    timestamp: "",
  },
  {
    id: "remediation",
    title: "Remediation Planning",
    description: "Generate ordered remediation steps for each violation group",
    detail: "",
    duration: "",
    timestamp: "",
  },
];

const documentStatusLabels = {
  uploaded: "Uploaded",
  profiled: "Processing",
  extracted: "Processing",
  rules_extracted: "Ready For Review",
  approved: "Approved",
  completed: "Completed",
};

const documentStatusTone = {
  uploaded: "info",
  profiled: "warning",
  extracted: "warning",
  rules_extracted: "success",
  approved: "success",
  completed: "success",
};

const processingSteps = [
  { label: "Uploaded", description: "Document received and stored securely." },
  { label: "Document Analysis", description: "Parsing structure, tables, and metadata." },
  { label: "Content Extraction", description: "Extracting text blocks and semantic content." },
  { label: "Rule Discovery", description: "Identifying compatibility requirements and constraints." },
  { label: "Rule Structuring", description: "Normalising candidates into structured rule format." },
  { label: "Ready For Review", description: "All candidates queued for human validation." },
];

// ─────────────────────────────────────────────
// App Root
// ─────────────────────────────────────────────
function App() {
  const [page, setPage] = useState("Documents");
  const [appView, setAppView] = useState("landing");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // DB connection state
  const [dbUrl, setDbUrl] = useState(() => localStorage.getItem("compatiq_db_url") || "");
  const [showDbModal, setShowDbModal] = useState(false);

  // Shared compliance analysis run state
  const [analysisRun, setAnalysisRun] = useState(false);

  // Backend connection checking
  const [backendOnline, setBackendOnline] = useState(false);
  const [checkingBackend, setCheckingBackend] = useState(true);

  // Telemetry counts shared across pages
  const [docCount, setDocCount] = useState(0);
  const [rulesExtractedCount, setRulesExtractedCount] = useState(0);
  const [rulesApprovedCount, setRulesApprovedCount] = useState(0);
  const [devicesCount, setDevicesCount] = useState(0);
  const [violationsCount, setViolationsCount] = useState(0);

  // Lifted document context state
  const [selectedDocument, setSelectedDocument] = useState(null);

  // Global Page Mode state for guided landing flow
  const [pageMode, setPageMode] = useState("landing");
  const [auditLogsCount, setAuditLogsCount] = useState(0);
  const [successfulLogsCount, setSuccessfulLogsCount] = useState(0);
  const [failedLogsCount, setFailedLogsCount] = useState(0);
  const [latestActivityTime, setLatestActivityTime] = useState("Not available");

  const goToPage = (nextPage) => {
    setPage(nextPage);
    setPageMode("landing");
    window.scrollTo({ top: 0, behavior: "smooth" });
    const mainEl = document.querySelector(".main-content");
    if (mainEl) mainEl.scrollTop = 0;
    const workEl = document.querySelector(".workarea");
    if (workEl) workEl.scrollTop = 0;
  };

  const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

  const fetchMetrics = () => {
    if (!backendOnline) return;
    
    fetch(`${API_BASE}/api/v1/documents`)
      .then(res => res.ok ? res.json() : [])
      .then(data => setDocCount(data.length))
      .catch(() => setDocCount(0));

    fetch(`${API_BASE}/api/v1/rules/candidates`)
      .then(res => {
        if (!res.ok) {
          return fetch(`${API_BASE}/api/v1/rule-candidates`);
        }
        return res;
      })
      .then(res => res.ok ? res.json() : [])
      .then(data => setRulesExtractedCount(data.length))
      .catch(() => setRulesExtractedCount(0));

    fetch(`${API_BASE}/api/v1/rules/approved`)
      .then(res => res.ok ? res.json() : [])
      .then(data => setRulesApprovedCount(data.length))
      .catch(() => setRulesApprovedCount(0));

    fetch(`${API_BASE}/api/v1/devices`)
      .then(res => res.ok ? res.json() : [])
      .then(data => setDevicesCount(data.length))
      .catch(() => setDevicesCount(0));

    fetch(`${API_BASE}/api/v1/compliance/summary`)
      .then(r => r.ok ? r : fetch(`${API_BASE}/api/v1/compliance/scans/latest`))
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data) {
          setViolationsCount(data.violations || 0);
        }
      })
      .catch(() => setViolationsCount(0));

    fetch(`${API_BASE}/api/v1/audit-logs`)
      .then(res => res.ok ? res.json() : [])
      .then(data => {
        if (data && data.length > 0) {
          setAuditLogsCount(data.length);
          const successful = data.filter(r => r.status === "Success" || r.status === "Info").length;
          setSuccessfulLogsCount(successful);
          const failed = data.filter(r => r.status === "Warning" || r.status === "Failure").length;
          setFailedLogsCount(failed);
          setLatestActivityTime(data[0]?.timestamp || "Not available");
        } else {
          setAuditLogsCount(0);
          setSuccessfulLogsCount(0);
          setFailedLogsCount(0);
          setLatestActivityTime("Not available");
        }
      })
      .catch(() => {
        setAuditLogsCount(0);
        setSuccessfulLogsCount(0);
        setFailedLogsCount(0);
        setLatestActivityTime("Not available");
      });
  };

  useEffect(() => {
    const checkBackend = () => {
      fetch(`${API_BASE}/health`)
        .then(res => {
          if (res.ok) {
            setBackendOnline(true);
          } else {
            setBackendOnline(false);
          }
          setCheckingBackend(false);
        })
        .catch(() => {
          setBackendOnline(false);
          setCheckingBackend(false);
        });
    };
    checkBackend();
    const interval = setInterval(checkBackend, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!backendOnline) {
      setDocCount(0);
      setRulesExtractedCount(0);
      setRulesApprovedCount(0);
      setDevicesCount(0);
      setViolationsCount(0);
      return;
    }
    fetchMetrics();
    const interval = setInterval(fetchMetrics, 12000);
    return () => clearInterval(interval);
  }, [backendOnline, analysisRun]);

  const openDbModal  = () => setShowDbModal(true);
  const closeDbModal = () => setShowDbModal(false);
  const saveDbUrl    = (url) => {
    setDbUrl(url);
    localStorage.setItem("compatiq_db_url", url);
    setShowDbModal(false);
    
    if (backendOnline) {
      fetch(`${API_BASE}/api/v1/database/connect`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url })
      }).catch(() => {});
      fetch(`${API_BASE}/api/v1/inventory/connect-db`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url })
      }).catch(() => {});
    }
  };

  const renderPageContent = () => {
    if (pageMode === "landing") {
      return (
        <PageLanding
          page={page}
          onOpen={() => setPageMode("workspace")}
          docCount={docCount}
          rulesExtractedCount={rulesExtractedCount}
          rulesApprovedCount={rulesApprovedCount}
          devicesCount={devicesCount}
          violationsCount={violationsCount}
          backendOnline={backendOnline}
          dbUrl={dbUrl}
          analysisRun={analysisRun}
          auditLogsCount={auditLogsCount}
          successfulLogsCount={successfulLogsCount}
          failedLogsCount={failedLogsCount}
          latestActivityTime={latestActivityTime}
          setPage={goToPage}
        />
      );
    }

    return (
      <>
        <PageActionBar
          page={page}
          setPage={goToPage}
          setPageMode={setPageMode}
          openDbModal={openDbModal}
          dbUrl={dbUrl}
          backendOnline={backendOnline}
          violationsCount={violationsCount}
        />
        {page === "Overview"   && (
          <Overview 
            backendOnline={backendOnline} 
            analysisRun={analysisRun} 
            setAnalysisRun={setAnalysisRun}
            docCount={docCount}
            rulesExtractedCount={rulesExtractedCount}
            rulesApprovedCount={rulesApprovedCount}
            devicesCount={devicesCount}
            violationsCount={violationsCount}
            setPage={goToPage}
          />
        )}
        {page === "Documents"  && (
          <Documents 
            dbUrl={dbUrl} 
            backendOnline={backendOnline} 
            selectedDocument={selectedDocument}
            setSelectedDocument={setSelectedDocument}
            setPage={goToPage}
            docCount={docCount}
            rulesExtractedCount={rulesExtractedCount}
            rulesApprovedCount={rulesApprovedCount}
          />
        )}
        {page === "Inventory"  && (
          <Inventory 
            dbUrl={dbUrl} 
            backendOnline={backendOnline} 
            openDbModal={openDbModal}
            devicesCount={devicesCount}
          />
        )}
        {page === "Compliance" && (
          <Compliance 
            backendOnline={backendOnline}
            analysisRun={analysisRun} 
            setAnalysisRun={setAnalysisRun} 
            selectedDocument={selectedDocument}
            setSelectedDocument={setSelectedDocument}
            setPage={goToPage}
            rulesApprovedCount={rulesApprovedCount}
            devicesCount={devicesCount}
            violationsCount={violationsCount}
          />
        )}
        {page === "Analysis"   && (
          <Analysis 
            analysisRun={analysisRun} 
            backendOnline={backendOnline} 
            violationsCount={violationsCount}
            rulesApprovedCount={rulesApprovedCount}
            setAnalysisRun={setAnalysisRun}
            setPage={goToPage}
          />
        )}
        {page === "Assistant"  && (
          <Assistant 
            backendOnline={backendOnline}
            analysisRun={analysisRun} 
            devicesCount={devicesCount}
            violationsCount={violationsCount}
            rulesApprovedCount={rulesApprovedCount}
            selectedDocument={selectedDocument}
            setSelectedDocument={setSelectedDocument}
          />
        )}
        {page === "AuditLog"   && (
          <AuditLogPage 
            analysisRun={analysisRun} 
            backendOnline={backendOnline} 
          />
        )}
      </>
    );
  };

  if (appView === "landing") return <PublicLandingPage setAppView={setAppView} />;
  if (appView === "login") return <LoginPage setAppView={setAppView} />;
  if (appView === "signup") return <SignUpPage setAppView={setAppView} />;
  if (appView === "forgot-password") return <ForgotPasswordPage setAppView={setAppView} />;
  if (appView === "terms") return <LegalPage type="terms" setAppView={setAppView} />;
  if (appView === "privacy") return <LegalPage type="privacy" setAppView={setAppView} />;
  if (appView === "contact") return <ContactPage setAppView={setAppView} />;
  if (appView === "about") return <AboutPage setAppView={setAppView} />;

  return (
    <div className={`app-shell ${sidebarOpen ? "sidebar-expanded" : "sidebar-collapsed"}`}>
      {/* ── Dark navy collapsible sidebar ── */}
      <aside className={`sidebar ${sidebarOpen ? "open" : "closed"}`} aria-label="Primary navigation">

        {/* Brand header */}
        <div className="sidebar-brand">
          <div className="sidebar-logo">
            <div className="logo-mark">CIQ</div>
            {sidebarOpen && (
              <div className="logo-text">
                <span className="logo-name">CompatIQ</span>
                <span className="logo-sub">Enterprise</span>
              </div>
            )}
          </div>
        </div>

        {/* Nav items */}
        <nav className="sidebar-nav">
          {navItems.map(({ id, label, Icon }) => (
            <button
              key={id}
              id={`nav-${id.toLowerCase()}`}
              className={`sidebar-item ${id === page ? "active" : ""}`}
              onClick={() => goToPage(id)}
              title={!sidebarOpen ? label : undefined}
            >
              <span className="sidebar-icon"><Icon /></span>
              {sidebarOpen && <span className="sidebar-label">{label}</span>}
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="sidebar-footer">
          {sidebarOpen && (
            <div className="sidebar-workspace">
              <span className={`status-dot ${dbUrl ? (backendOnline ? "success-dot" : "warning-dot") : "neutral-dot"}`} />
              <span>{dbUrl ? (backendOnline ? "Connected" : "Backend Offline") : "Not configured"}</span>
            </div>
          )}
          
          {sidebarOpen ? (
            <button
              className="sidebar-home-btn"
              onClick={() => setAppView("landing")}
              style={{
                width: "100%",
                padding: "8px 12px",
                background: "var(--primary-dim)",
                border: "1px solid rgba(234, 88, 12, 0.2)",
                borderRadius: "6px",
                color: "var(--primary)",
                fontWeight: "600",
                fontSize: "12px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "6px",
                marginBottom: "8px"
              }}
            >
              <span>🏠</span> Back to Home
            </button>
          ) : (
            <button
              className="sidebar-home-btn"
              onClick={() => setAppView("landing")}
              title="Back to Home"
              style={{
                background: "var(--primary-dim)",
                border: "1px solid rgba(234, 88, 12, 0.2)",
                borderRadius: "6px",
                width: "36px",
                height: "36px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                color: "var(--primary)",
                marginBottom: "8px",
                marginInline: "auto"
              }}
            >
              🏠
            </button>
          )}

          <button
            className="sidebar-settings-btn"
            title={!sidebarOpen ? "Settings" : undefined}
          >
            <Icons.Settings />
            {sidebarOpen && <span>Settings</span>}
          </button>
        </div>
      </aside>

      {/* ── Sidebar toggle — fixed outside sidebar, always visible ── */}
      <button
        className={`sidebar-toggle ${sidebarOpen ? "open" : "closed"}`}
        onClick={() => setSidebarOpen((v) => !v)}
        aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
        title={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
      >
        {sidebarOpen ? <Icons.ChevronLeft /> : <Icons.ChevronRight />}
      </button>

      {/* ── Main work area ── */}
      <div className="workarea">
        {!backendOnline && !checkingBackend && (
          <div className="backend-offline-banner" style={{
            background: "#fef2f2",
            color: "#ef4444",
            borderBottom: "1px solid #fee2e2",
            padding: "10px 16px",
            fontSize: "13px",
            fontWeight: "600",
            display: "flex",
            alignItems: "center",
            gap: "8px"
          }}>
            <span style={{ fontSize: "14px" }}>⚠️</span>
            <span><strong>Backend Offline:</strong> Could not connect to the compliance engine API at {API_BASE}. Connect the backend to sync and enable operations.</span>
          </div>
        )}
        <header className="topbar">
          <div>
            <div className="breadcrumb">CompatIQ / {page === "AuditLog" ? "Audit Log" : page}</div>
            <h1>{page === "AuditLog" ? "Audit Log" : page}</h1>
          </div>
          <div className="topbar-actions">
            <input className="global-search" placeholder="Search coming soon…" disabled />
            <button
              className={`secondary-button ${page === "AuditLog" ? "active" : ""}`}
              id="audit-log-btn"
              onClick={() => goToPage("AuditLog")}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{marginRight:5,verticalAlign:"middle"}}>
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
              </svg>
              Audit Log
            </button>
            {/* Connect Data button — Documents and Inventory pages */}
            {(page === "Documents" || page === "Inventory") && (
              <button
                className={`primary-button connect-data-btn ${dbUrl ? "connected" : ""}`}
                id="connect-data-btn"
                onClick={openDbModal}
              >
                <span className="connect-dot" />
                {dbUrl ? "Connected" : "Connect Data"}
              </button>
            )}
          </div>
        </header>
        <main className="main-content">
          {renderPageContent()}
        </main>
      </div>

      {/* DB Connection modal */}
      {showDbModal && (
        <ConnectDataModal
          currentUrl={dbUrl}
          onSave={saveDbUrl}
          onClose={closeDbModal}
        />
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// Connect Data Modal
// ─────────────────────────────────────────────
function ConnectDataModal({ currentUrl, onSave, onClose }) {
  const [editing, setEditing]   = useState(false);
  const [draft,   setDraft]     = useState(currentUrl);
  const [error,   setError]     = useState("");

  const startEdit   = () => { setDraft(currentUrl); setEditing(true); setError(""); };
  const cancelEdit  = () => { setDraft(currentUrl); setEditing(false); setError(""); };

  const handleSave = () => {
    const trimmed = draft.trim();
    if (!trimmed) { setError("Please enter a database URL."); return; }
    onSave(trimmed);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal db-modal" onClick={(e) => e.stopPropagation()} id="db-modal">

        {/* Header */}
        <div className="modal-header">
          <div className="db-modal-title">
            <span className="db-modal-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <ellipse cx="12" cy="5" rx="9" ry="3"/>
                <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
                <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
              </svg>
            </span>
            <div>
              <h2>Database Connection</h2>
              <p>{currentUrl ? "Active connection" : "No database connected"}</p>
            </div>
          </div>
          {/* ✕ circle close button */}
          <button className="db-close-btn" onClick={onClose} id="db-close-btn" aria-label="Close">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="db-modal-body">

          {/* Current connection display */}
          <div className="db-current-block">
            <div className="db-field-label">Current Database URL</div>
            <div className={`db-url-display ${currentUrl ? "has-url" : "empty-url"}`}>
              {currentUrl ? (
                <>
                  <span className="db-status-dot connected" />
                  <span className="db-url-text">{currentUrl}</span>
                </>
              ) : (
                <>
                  <span className="db-status-dot disconnected" />
                  <span className="db-url-text muted">No database connected</span>
                </>
              )}
            </div>
          </div>

          {/* Edit field — shown only when editing */}
          {editing && (
            <div className="db-edit-block">
              <div className="db-field-label">New Database URL</div>
              <div className="db-input-wrap">
                <input
                  id="db-url-input"
                  className={`db-url-input ${error ? "input-error" : ""}`}
                  type="text"
                  value={draft}
                  onChange={(e) => { setDraft(e.target.value); setError(""); }}
                  placeholder="postgresql://user:password@host:5432/dbname"
                  autoFocus
                  onKeyDown={(e) => e.key === "Enter" && handleSave()}
                />
                {/* Inline ✕ clear */}
                {draft && (
                  <button className="db-input-clear" onClick={() => setDraft("")} tabIndex={-1}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  </button>
                )}
              </div>
              {error && <p className="db-error">{error}</p>}
              <p className="db-hint">Supports PostgreSQL, MySQL, and SQLite connection strings.</p>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="db-modal-footer">
          {!editing ? (
            <>
              <button className="secondary-button" onClick={onClose}>Close</button>
              <button className="primary-button" id="change-db-btn" onClick={startEdit}>Change DB</button>
            </>
          ) : (
            <>
              <button className="secondary-button" id="cancel-db-btn" onClick={cancelEdit}>Cancel</button>
              <button className="primary-button" id="save-db-btn" onClick={handleSave}>Save Connection</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
// Audit Log Drawer
// ─────────────────────────────────────────────
// Audit Log Page
// ─────────────────────────────────────────────
const ACTION_COLORS = {
  DOC_UPLOAD:         { label: "Document Upload",       tone: "info"    },
  DOC_PROCESSED:      { label: "Document Processed",    tone: "success" },
  RULE_EXTRACTION:    { label: "Rule Extraction",       tone: "success" },
  RULE_APPROVED:      { label: "Rule Approved",         tone: "success" },
  RULE_REJECTED:      { label: "Rule Rejected",         tone: "error"   },
  RULE_EDITED:        { label: "Rule Edited",           tone: "warning" },
  RULE_CLARIFICATION: { label: "Rule Clarification",    tone: "warning" },
  COMPLIANCE_SCAN:    { label: "Compliance Scan",       tone: "info"    },
  INVENTORY_SYNC:     { label: "Inventory Sync",        tone: "info"    },
  KB_UPDATE:          { label: "KB Update",             tone: "success" },
  PIPELINE_COMPLETE:  { label: "Pipeline Complete",     tone: "success" },
  ROOT_CAUSE_COMPLETE:{ label: "Root Cause Analysis",   tone: "success" },
};

const STATUS_TONE = { Success:"success", Warning:"warning", Failure:"error", Info:"info" };

function AuditLogPage({ analysisRun, backendOnline }) {
  const [search,     setSearch]     = useState("");
  const [filterUser, setFilterUser] = useState("All Users");
  const [filterAct,  setFilterAct]  = useState("All Actions");
  const [filterEnt,  setFilterEnt]  = useState("All Entity Types");
  const [filterStat, setFilterStat] = useState("All Statuses");
  const [filterDate, setFilterDate] = useState("All Dates");
  const [expanded,   setExpanded]   = useState(null);

  const [auditLogs, setAuditLogs] = useState([]);
  const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

  const fetchLogs = () => {
    if (!analysisRun || !backendOnline) {
      setAuditLogs([]);
      return;
    }
    fetch(`${API_BASE}/api/v1/audit-logs`)
      .then(res => res.ok ? res.json() : [])
      .then(data => setAuditLogs(data || []))
      .catch(err => {
        console.warn("Failed to fetch audit logs from backend:", err);
        setAuditLogs([]);
      });
  };

  useEffect(() => {
    fetchLogs();
  }, [analysisRun, backendOnline]);

  const clearFilters = () => {
    setSearch("");
    setFilterUser("All Users");
    setFilterAct("All Actions");
    setFilterEnt("All Entity Types");
    setFilterStat("All Statuses");
    setFilterDate("All Dates");
  };

  useEffect(() => {
    const handleRefresh = () => {
      fetchLogs();
    };
    const handleClear = () => {
      clearFilters();
    };
    window.addEventListener("action:AuditLog:refresh", handleRefresh);
    window.addEventListener("action:AuditLog:clear", handleClear);
    return () => {
      window.removeEventListener("action:AuditLog:refresh", handleRefresh);
      window.removeEventListener("action:AuditLog:clear", handleClear);
    };
  }, [analysisRun, backendOnline]);

  const activeLogs = auditLogs;

  const users      = ["All Users",      ...new Set(activeLogs.map(r => r.user))];
  const actions    = ["All Actions",    ...new Set(activeLogs.map(r => r.action))];
  const entities   = ["All Entity Types",...new Set(activeLogs.map(r => r.entityType))];
  const statuses   = ["All Statuses",   "Success","Warning","Failure","Info"];
  const dateOpts   = ["All Dates", "Today (Jun 20)", "Yesterday (Jun 19)", "Jun 18", "Jun 17", "Jun 16", "Jun 14"];

  const DATE_MAP = {
    "Today (Jun 20)":    "2026-06-20",
    "Yesterday (Jun 19)":"2026-06-19",
    "Jun 18":"2026-06-18","Jun 17":"2026-06-17","Jun 16":"2026-06-16","Jun 14":"2026-06-14",
  };

  const filtered = activeLogs.filter(r => {
    const q = search.toLowerCase();
    if (q && !`${r.id} ${r.user} ${r.action} ${r.entityType} ${r.entityId} ${r.notes}`.toLowerCase().includes(q)) return false;
    if (filterUser !== "All Users"        && r.user       !== filterUser) return false;
    if (filterAct  !== "All Actions"      && r.action     !== filterAct)  return false;
    if (filterEnt  !== "All Entity Types" && r.entityType !== filterEnt)  return false;
    if (filterStat !== "All Statuses"     && r.status     !== filterStat) return false;
    if (filterDate !== "All Dates"        && !r.timestamp.startsWith(DATE_MAP[filterDate] || "")) return false;
    return true;
  });

  const exportCSV = () => {
    const header = "ID,Timestamp,User,Action,Entity Type,Entity ID,Status,Notes\n";
    const rows   = filtered.map(r =>
      `${r.id},"${r.timestamp}",${r.user},${r.action},${r.entityType},${r.entityId},${r.status},"${r.notes}"`
    ).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = "compatiq_audit_log.csv"; a.click();
  };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(filtered, null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = "compatiq_audit_log.json"; a.click();
  };

  return (
    <div className="content-stack">
      <section className="panel">
        <PanelHeader
          title="System Operations Audit Log"
          meta={`${filtered.length} of ${activeLogs.length} events logged`}
        >
          <div className="audit-header-actions" style={{ display: "flex", gap: "8px" }}>
            <button className="secondary-button" onClick={exportCSV} title="Export CSV">CSV</button>
            <button className="secondary-button" onClick={exportJSON} title="Export JSON">JSON</button>
            <button className="secondary-button" title="Export PDF (planned)" disabled>PDF</button>
          </div>
        </PanelHeader>


        {/* Filters */}
        <div className="audit-filters-bar">
          <input
            className="audit-search"
            placeholder="Search ID, user, action, notes…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <div className="audit-filter-row">
            {[
              [filterDate, setFilterDate, dateOpts,   "Date"],
              [filterUser, setFilterUser, users,      "User"],
              [filterAct,  setFilterAct,  actions,    "Action"],
              [filterEnt,  setFilterEnt,  entities,   "Entity"],
              [filterStat, setFilterStat, statuses,   "Status"],
            ].map(([val, set, opts, label]) => (
              <select key={label} className="audit-select" value={val} onChange={e => set(e.target.value)}>
                {opts.map(o => <option key={o}>{o}</option>)}
              </select>
            ))}
            <button className="secondary-button" style={{fontSize:11,height:30,padding:"0 10px"}}
              onClick={() => { setSearch(""); setFilterUser("All Users"); setFilterAct("All Actions"); setFilterEnt("All Entity Types"); setFilterStat("All Statuses"); setFilterDate("All Dates"); }}
            >Clear</button>
          </div>
        </div>

        {/* Table */}
        <div className="audit-table-wrap">
          <table className="audit-table">
            <thead>
              <tr>
                <th>ID</th><th>Timestamp</th><th>User</th>
                <th>Action</th><th>Entity</th><th>Status</th><th>Notes</th><th></th>
              </tr>
            </thead>
            <tbody>
              {!backendOnline ? (
                <tr><td colSpan={8} style={{textAlign:"center",padding:32,color:"var(--muted)"}}>
                  ⚠️ Backend Offline: Connect the FastAPI compliance backend to view system audit logs.
                </td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={8} style={{textAlign:"center",padding:32,color:"var(--muted)"}}>
                  No audit records match the selected filters.
                </td></tr>
              ) : filtered.map(row => {
                const isOpen = expanded === row.id;
                const act = ACTION_COLORS[row.action] || { label: row.action, tone: "neutral" };
                return (
                  <React.Fragment key={row.id}>
                    <tr
                      className={`audit-row ${isOpen ? "open" : ""}`}
                      onClick={() => setExpanded(isOpen ? null : row.id)}
                    >
                      <td><code className="audit-id">{row.id}</code></td>
                      <td><span className="audit-ts">{row.timestamp}</span></td>
                      <td><span className="audit-user">{row.user}</span></td>
                      <td><span className={`badge ${act.tone}`}>{act.label}</span></td>
                      <td>
                        <span className="audit-entity-type">{row.entityType}</span>
                        <span className="audit-entity-id"> · {row.entityId}</span>
                      </td>
                      <td><span className={`badge ${STATUS_TONE[row.status] || "neutral"}`}>{row.status}</span></td>
                      <td className="audit-notes-cell">{row.notes}</td>
                      <td><span className={`wf-chevron ${isOpen ? "open" : ""}`} style={{paddingTop:0}}>›</span></td>
                    </tr>
                    {isOpen && (
                      <tr className="audit-detail-row">
                        <td colSpan={8}>
                          <div className="audit-detail">
                            <div className="audit-detail-grid">
                              {/* State change */}
                              <div className="audit-detail-block">
                                <div className="audit-detail-block-title">State Change</div>
                                <div className="audit-state-row">
                                  <div className="audit-state-box prev">
                                    <span className="audit-state-label">Previous State</span>
                                    <span>{row.prevState ?? <em style={{color:"var(--muted)"}}>None (new entity)</em>}</span>
                                  </div>
                                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                                  <div className="audit-state-box curr">
                                    <span className="audit-state-label">Current State</span>
                                    <span>{row.currState}</span>
                                  </div>
                                </div>
                              </div>

                              {/* Related entities */}
                              <div className="audit-detail-block">
                                <div className="audit-detail-block-title">Related Entities</div>
                                <div className="audit-related">
                                  {row.relatedDoc    && <div className="audit-rel-chip doc"    ><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginRight:4,verticalAlign:"middle"}}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>{row.relatedDoc}</div>}
                                  {row.relatedRule   && <div className="audit-rel-chip rule"   ><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginRight:4,verticalAlign:"middle"}}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>{row.relatedRule}</div>}
                                  {row.relatedDevice && <div className="audit-rel-chip device" ><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginRight:4,verticalAlign:"middle"}}><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/></svg>{row.relatedDevice}</div>}
                                  {!row.relatedDoc && !row.relatedRule && !row.relatedDevice &&
                                    <span style={{color:"var(--muted)",fontSize:12}}>No related entities</span>}
                                </div>
                              </div>

                              {/* Event summary */}
                              <div className="audit-detail-block full-width">
                                <div className="audit-detail-block-title">Event Summary</div>
                                <div className="audit-summary-row">
                                  <div className="audit-meta-item"><span>User</span><strong>{row.user}</strong></div>
                                  <div className="audit-meta-item"><span>Action</span><strong>{act.label}</strong></div>
                                  <div className="audit-meta-item"><span>Entity</span><strong>{row.entityType} / {row.entityId}</strong></div>
                                  <div className="audit-meta-item"><span>Timestamp</span><strong>{row.timestamp}</strong></div>
                                </div>
                                <div className="audit-notes-full">{row.notes}</div>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

// ─────────────────────────────────────────────
const ACTIVITY_LOG = [
  { time: "11:11", label: "Remediation planning completed",       type: "success" },
  { time: "11:10", label: "Root cause analysis finished",          type: "success" },
  { time: "11:09", label: "Compliance analysis: 33 violations",    type: "warning" },
  { time: "11:06", label: "Inventory sync: 247 devices loaded",    type: "success" },
  { time: "11:05", label: "Knowledge base updated with 8 rules",   type: "success" },
  { time: "11:03", label: "RC-005 rejected in review queue",       type: "error"   },
  { time: "10:58", label: "RC-001 approved → R-009 created",       type: "success" },
  { time: "09:14", label: "Rule extraction complete — 8 candidates",type: "success" },
  { time: "09:12", label: "5 documents processed successfully",    type: "success" },
  { time: "09:08", label: "Dell_SA_v4.0_ReleaseNotes.pdf uploaded",type: "info"    },
];

const HEALTH_SERVICES = [
  { name: "Document Engine",   status: "Operational",  tone: "success" },
  { name: "Rule Engine",       status: "Operational",  tone: "success" },
  { name: "Compliance Engine", status: "Operational",  tone: "success" },
  { name: "Knowledge Base",    status: "Operational",  tone: "success" },
  { name: "Assistant",         status: "Degraded",     tone: "warning" },
];

function Overview({ backendOnline, analysisRun, setAnalysisRun, docCount, rulesExtractedCount, rulesApprovedCount, devicesCount, violationsCount, setPage }) {
  const [stages, setStages] = useState(workflowStages);
  const [activityLog, setActivityLog] = useState([]);
  const [healthServices, setHealthServices] = useState([
    { name: "Document Engine",   status: "Offline",  tone: "neutral" },
    { name: "Rule Engine",       status: "Offline",  tone: "neutral" },
    { name: "Compliance Engine", status: "Offline",  tone: "neutral" },
    { name: "Knowledge Base",    status: "Offline",  tone: "neutral" },
    { name: "Assistant",         status: "Offline",  tone: "neutral" },
  ]);

  // -1 = not started, 0..7 = stages completed up to index, 8 = all done
  const [progress, setProgress] = useState(-1);
  const [running,  setRunning]  = useState(false);
  const [expanded, setExpanded] = useState(null);

  const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

  // Reset stages and health services if the backend goes offline
  useEffect(() => {
    if (!backendOnline) {
      setProgress(-1);
      setRunning(false);
      setStages(workflowStages);
      if (setAnalysisRun) {
        setAnalysisRun(false);
      }
      setHealthServices([
        { name: "Document Engine",   status: "Offline",  tone: "neutral" },
        { name: "Rule Engine",       status: "Offline",  tone: "neutral" },
        { name: "Compliance Engine", status: "Offline",  tone: "neutral" },
        { name: "Knowledge Base",    status: "Offline",  tone: "neutral" },
        { name: "Assistant",         status: "Offline",  tone: "neutral" },
      ]);
      setActivityLog([]);
    }
  }, [backendOnline]);

  useEffect(() => {
    if (!backendOnline) return;

    // Fetch pipeline stages from backend
    fetch(`${API_BASE}/api/v1/pipeline/stages`)
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data && data.length > 0) {
          setStages(data);
        }
      })
      .catch(err => console.warn("Failed to fetch pipeline stages:", err));

    // Fetch recent activity logs from backend
    fetch(`${API_BASE}/api/v1/recent-activity`)
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data && data.length > 0) {
          setActivityLog(data);
        }
      })
      .catch(err => console.warn("Failed to fetch recent activity:", err));

    // Fetch system health services from backend
    fetch(`${API_BASE}/api/v1/health/services`)
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data && data.length > 0) {
          setHealthServices(data);
        } else {
          setHealthServices([
            { name: "Document Engine",   status: "Operational",  tone: "success" },
            { name: "Rule Engine",       status: "Operational",  tone: "success" },
            { name: "Compliance Engine", status: "Operational",  tone: "success" },
            { name: "Knowledge Base",    status: "Operational",  tone: "success" },
            { name: "Assistant",         status: "Operational",  tone: "success" },
          ]);
        }
      })
      .catch(() => {
        setHealthServices([
          { name: "Document Engine",   status: "Operational",  tone: "success" },
          { name: "Rule Engine",       status: "Operational",  tone: "success" },
          { name: "Compliance Engine", status: "Operational",  tone: "success" },
          { name: "Knowledge Base",    status: "Operational",  tone: "success" },
          { name: "Assistant",         status: "Operational",  tone: "success" },
        ]);
      });
  }, [backendOnline, progress]);

  const reset = () => {
    setProgress(-1);
    setRunning(false);
    setStages(workflowStages);
    if (setAnalysisRun) {
      setAnalysisRun(false);
    }
  };

  const runPipeline = () => {
    if (running || !backendOnline) return;
    setRunning(true);
    setProgress(-1);
    setStages(workflowStages);

    // Call backend to start pipeline
    fetch(`${API_BASE}/api/v1/pipeline/run`, {
      method: "POST",
      headers: { "Content-Type": "application/json" }
    })
      .then(res => {
        if (!res.ok) throw new Error("Backend run failed");
        return res.json();
      })
      .then(data => {
        // Start polling backend status
        const pollInterval = setInterval(() => {
          fetch(`${API_BASE}/api/v1/pipeline/status`)
            .then(r => {
              if (!r.ok) throw new Error("Status check failed");
              return r.json();
            })
            .then(statusData => {
              setProgress(statusData.progress);
              if (statusData.stages) {
                setStages(statusData.stages);
              }
              if (!statusData.running) {
                setRunning(false);
                clearInterval(pollInterval);
                if (setAnalysisRun) {
                  setAnalysisRun(true);
                }
              }
            })
            .catch(err => {
              console.warn("Polling error:", err);
              clearInterval(pollInterval);
              setRunning(false);
            });
        }, 1000);
      })
      .catch(err => {
        console.warn("Backend run failed:", err);
        setRunning(false);
      });
  };

  // Derived stats
  const completedCount = progress >= stages.length ? stages.length
                       : progress >= 0 ? progress : 0;
  const allDone = progress >= stages.length;

  const getStepState = (idx) => {
    if (progress < 0) return "pending";
    if (idx < progress) return "completed";
    if (idx === progress && running) return "running";
    if (idx === progress && !running && progress < stages.length) return "running";
    if (allDone) return "completed";
    return "pending";
  };

  return (
    <div className="overview-wrapper">
      {/* ── Summary metric strip ── */}
      <div className="overview-metrics">
        <OverviewMetric 
          label="Documents Processed" 
          value={backendOnline ? String(docCount) : "—"} 
          tone={docCount > 0 ? "success" : "neutral"} 
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>} 
        />
        <OverviewMetric 
          label="Rules Extracted" 
          value={backendOnline ? String(rulesExtractedCount) : "—"} 
          tone={rulesExtractedCount > 0 ? "info" : "neutral"} 
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg>} 
        />
        <OverviewMetric 
          label="Rules Approved" 
          value={backendOnline ? String(rulesApprovedCount) : "—"} 
          tone={rulesApprovedCount > 0 ? "success" : "neutral"} 
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>} 
        />
        <OverviewMetric 
          label="Devices Analyzed" 
          value={backendOnline ? String(devicesCount) : "—"} 
          tone={devicesCount > 0 ? "primary" : "neutral"} 
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/><line x1="10" y1="6" x2="10.01" y2="6"/><line x1="10" y1="18" x2="10.01" y2="18"/></svg>} 
        />
        <OverviewMetric 
          label="Violations Found" 
          value={backendOnline ? String(violationsCount) : "—"} 
          tone={violationsCount > 0 ? "warning" : "neutral"} 
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>} 
        />
        <OverviewMetric 
          label="Pipeline Stage" 
          value={backendOnline ? `${completedCount} / ${stages.length}` : "—"} 
          tone="neutral" 
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>} 
        />
      </div>

      <div className="overview-body">
        {/* ── Workflow timeline ── */}
        <section className="panel overview-timeline-panel">
          <PanelHeader
            title="Workflow Timeline"
            meta={allDone ? `Last run: Pipeline complete` : running ? "Pipeline running…" : backendOnline ? "Ready to run" : "Backend not connected"}
          >
            {!running && !allDone && (
              <button 
                className="primary-button" 
                id="run-pipeline-btn" 
                onClick={runPipeline}
                disabled={!backendOnline}
                style={!backendOnline ? { opacity: 0.5, cursor: "not-allowed" } : {}}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px", display: "inline-block", verticalAlign: "middle" }}><polygon points="5 3 19 12 5 21 5 3"/></svg>
                {backendOnline ? "Run Pipeline" : "Backend Offline"}
              </button>
            )}
            {allDone && (
              <>
                <button className="secondary-button" onClick={reset}>Reset View</button>
                <button 
                  className="primary-button" 
                  id="run-pipeline-btn" 
                  onClick={runPipeline}
                  disabled={!backendOnline}
                  style={!backendOnline ? { opacity: 0.5, cursor: "not-allowed" } : {}}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px", display: "inline-block", verticalAlign: "middle" }}><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
                  {backendOnline ? "Re-run Pipeline" : "Backend Offline"}
                </button>
              </>
            )}
            {running && (
              <button className="secondary-button" disabled style={{ opacity: .6 }}>
                <span className="spinner" style={{ display:"inline-block", marginRight:6, verticalAlign:"middle" }} />
                Running…
              </button>
            )}
          </PanelHeader>

          {/* Overall progress bar */}
          <div className="pipeline-progress-bar">
            <div
              className="pipeline-progress-fill"
              style={{ width: `${stages.length > 0 ? (completedCount / stages.length) * 100 : 0}%` }}
            />
          </div>

          {!backendOnline && (
            <div className="backend-offline-notice" style={{
              margin: "16px",
              padding: "16px",
              background: "var(--surface-2)",
              border: "1px dashed var(--border)",
              borderRadius: "8px",
              textAlign: "center",
              color: "var(--muted)"
            }}>
              <p style={{ margin: 0, fontWeight: 600, fontSize: "14px", color: "var(--secondary)" }}>
                ⚠️ Pipeline Engine Offline
              </p>
              <p style={{ margin: "8px 0 0", fontSize: "12.5px" }}>
                Connect the FastAPI compliance backend to trigger real-time pipeline runs and view stage analytics.
              </p>
            </div>
          )}

          {/* Vertical stage list */}
          <div className="wf-timeline" style={!backendOnline ? { opacity: 0.7 } : {}}>
            {stages.map((stage, idx) => {
              const state = getStepState(idx);
              const isExpanded = expanded === idx;
              return (
                <div
                  key={stage.id}
                  className={`wf-stage ${state} ${isExpanded ? "expanded" : ""}`}
                  onClick={() => setExpanded(isExpanded ? null : idx)}
                >
                  {/* Left connector line */}
                  <div className="wf-connector" />

                  {/* Status marker */}
                  <div className={`wf-marker ${state}`}>
                    {state === "completed" && <span className="wf-check">✓</span>}
                    {state === "running"   && <span className="spinner wf-spin" />}
                    {state === "pending"   && <span className="wf-num">{idx + 1}</span>}
                  </div>

                  {/* Content */}
                  <div className="wf-content">
                    <div className="wf-title-row">
                      <strong className="wf-title">{stage.title}</strong>
                      <div className="wf-badges">
                        {state === "completed" && <Badge value="Completed" tone="success" />}
                        {state === "running"   && <Badge value="Running"   tone="warning" />}
                        {state === "pending"   && <Badge value="Pending"   tone="neutral" />}
                        {state === "completed" && stage.duration && (
                          <span className="wf-duration">{stage.duration}</span>
                        )}
                      </div>
                    </div>
                    <span className="wf-desc">{stage.description}</span>

                    {/* Expanded detail */}
                    {isExpanded && state === "completed" && (
                      <div className="wf-detail">
                        {stage.detail && (
                          <div className="wf-detail-row">
                            <span className="wf-detail-label">Result</span>
                            <span className="wf-detail-value">{stage.detail}</span>
                          </div>
                        )}
                        {stage.timestamp && (
                          <div className="wf-detail-row">
                            <span className="wf-detail-label">Completed</span>
                            <span className="wf-detail-value">{stage.timestamp}</span>
                          </div>
                        )}
                        {stage.duration && (
                          <div className="wf-detail-row">
                            <span className="wf-detail-label">Duration</span>
                            <span className="wf-detail-value">{stage.duration}</span>
                          </div>
                        )}
                      </div>
                    )}
                    {isExpanded && state !== "completed" && (
                      <div className="wf-detail pending-detail">
                        This stage will start automatically after the previous stage completes.
                      </div>
                    )}
                  </div>

                  {/* Expand chevron */}
                  <span className={`wf-chevron ${isExpanded ? "open" : ""}`}>›</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── Right column ── */}
        <div className="overview-right">
          {/* Recent Activity */}
          <section className="panel">
            <PanelHeader title="Recent Activity" meta={`${activityLog.length} events`} />
            <div className="activity-feed">
              {activityLog.length === 0 ? (
                <div style={{ padding: "16px", color: "var(--muted)", fontSize: "13px", fontStyle: "italic" }}>
                  No recent activities recorded.
                </div>
              ) : (
                activityLog.map((entry, i) => (
                  <div key={i} className="activity-entry">
                    <span className={`activity-dot ${entry.type}`} />
                    <div className="activity-text">
                      <span>{entry.label}</span>
                      <time>{entry.time}</time>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* System Health */}
          <section className="panel">
            <PanelHeader title="System Health" meta="Service status" />
            <div className="health-list">
              {healthServices.map((svc) => (
                <div className="health-row" key={svc.name}>
                  <span style={{ fontWeight: 600, fontSize: 13 }}>{svc.name}</span>
                  <Badge value={svc.status} tone={svc.tone} />
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function OverviewMetric({ label, value, tone, icon }) {
  const colors = {
    success: { text: "var(--success)", bg: "var(--success-bg)", border: "var(--success-bd)" },
    info:    { text: "var(--primary-light)", bg: "var(--info-bg)", border: "var(--info-bd)" },
    warning: { text: "var(--warning)", bg: "var(--warning-bg)", border: "var(--warning-bd)" },
    primary: { text: "#7c3aed", bg: "#f5f3ff", border: "#ddd6fe" },
    neutral: { text: "var(--muted)", bg: "var(--surface-2)", border: "var(--border)" },
  };

  const theme = colors[tone] || colors.neutral;

  return (
    <div className="ov-metric" style={{ borderColor: theme.border }}>
      <div className="ov-metric-icon-box" style={{ color: theme.text, backgroundColor: theme.bg }}>
        {icon}
      </div>
      <div>
        <div className="ov-metric-value" style={{ color: theme.text }}>{value}</div>
        <div className="ov-metric-label">{label}</div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Demo seed data (pre-loaded so all tabs are populated)
// ─────────────────────────────────────────────
const DEMO_DOCUMENTS = [];
const DEMO_PROCESSING_STATE = {};

// ─────────────────────────────────────────────
// Documents — top-level tab controller
// ─────────────────────────────────────────────
const normalizeDocument = (d) => {
  if (!d) return null;
  return {
    id: d.id || d.document_id || d.tempId || "",
    name: d.name || d.filename || "Unnamed Document",
    vendor: d.vendor || d.source_type || "Dell",
    type: d.type || "Release Notes",
    uploadDate: d.uploadDate || d.upload_date || new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
    status: d.status || d.document_status || "uploaded",
    url: d.url || d.view_url || d.file_url || "",
    localUrl: d.localUrl || null
  };
};

const normalizeCandidate = (c) => {
  if (!c) return null;
  return {
    id: c.id || c.candidate_id || c.rule_id || "",
    ruleType: c.ruleType || c.rule_type || "BIOS Upgrade",
    severity: c.severity || "Critical",
    confidence: c.confidence || 95,
    status: c.status || c.review_status || "pending_review",
    subject: c.subject || "",
    predicate: c.predicate || "",
    object: c.object || "",
    document: c.document || c.source_document || "Release Notes.pdf"
  };
};

/* ─────────────────────────────────────────────
   Document First Workspace Sub-component
   ───────────────────────────────────────────── */
function DocumentWorkspace({
  doc,
  setSelectedDocument,
  documents,
  processingState,
  processDocument,
  ruleCandidates,
  approveRule,
  rejectRule,
  clarifyRule,
  editRuleCandidate,
  approvedRules,
  backendOnline,
  setPage
}) {
  const [activeTab, setActiveTab] = useState("Summary");
  const docTabs = ["Summary", "Pages", "Processing", "Extracted Rules", "Review", "Approved Rules", "Evidence"];

  const docCandidates = ruleCandidates.filter(c => c.document === doc.name);
  const docApproved = approvedRules.filter(r => r.document === doc.name);
  
  const pageCount = doc.pages || 4;
  const chunkCount = doc.chunks || (pageCount * 4);

  return (
    <div className="doc-workspace">
      {/* Workspace Header */}
      <div className="doc-workspace-header">
        <div className="doc-workspace-header-info">
          <h2 className="doc-workspace-header-title">{doc.name}</h2>
          <div className="doc-workspace-header-meta">
            <span><strong>Vendor:</strong> {doc.vendor || "Dell"}</span>
            <span><strong>Type:</strong> {doc.type || "Release Notes"}</span>
            <span><strong>Uploaded:</strong> {doc.uploadDate}</span>
            <Badge value={documentStatusLabels[doc.status]} tone={documentStatusTone[doc.status]} />
          </div>
        </div>
        <div className="doc-workspace-header-actions">
          {(doc.status === "uploaded" || doc.status === "profiled") && (
            <button 
              className="primary-button" 
              onClick={() => processDocument(doc)}
              disabled={!backendOnline}
              style={!backendOnline ? { opacity: 0.5, cursor: "not-allowed" } : {}}
            >
              {backendOnline ? "Process Document" : "Backend Offline"}
            </button>
          )}
          {doc.status === "rules_extracted" && (
            <button 
              className="secondary-button" 
              onClick={() => processDocument(doc)}
              disabled={!backendOnline}
              style={!backendOnline ? { opacity: 0.5, cursor: "not-allowed" } : {}}
            >
              {backendOnline ? "Reprocess" : "Backend Offline"}
            </button>
          )}
          <button className="secondary-button" onClick={() => setPage("Assistant")}>
            Ask Assistant
          </button>
          <button className="secondary-button" onClick={() => setPage("Compliance")}>
            Run Compliance
          </button>
        </div>
      </div>

      {/* Stats row */}
      <div className="doc-workspace-stats">
        <Metric label="Pages" value={String(pageCount)} />
        <Metric label="Chunks" value={String(chunkCount)} />
        <Metric label="Rule Candidates" value={String(docCandidates.length)} />
        <Metric label="Approved Rules" value={String(docApproved.length)} />
      </div>

      {/* Tabs list */}
      <div className="doc-workspace-tabs">
        {docTabs.map(t => (
          <button 
            key={t} 
            className={`doc-workspace-tab ${activeTab === t ? 'active' : ''}`}
            onClick={() => setActiveTab(t)}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="doc-workspace-content">
        {activeTab === "Summary" && (
          <div className="content-stack">
            <section className="panel">
              <PanelHeader title="Document Summary" meta="High-level metadata and contents overview" />
              <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 16 }}>
                <div>
                  <h4 style={{ marginBottom: 6, fontSize: 13, textTransform: "uppercase", tracking: "0.05em", color: "var(--muted)" }}>Description</h4>
                  <p style={{ fontSize: 14, color: "var(--secondary)", lineHeight: 1.5 }}>
                    This compatibility document contains configuration rules, constraints, hardware exclusions, and firmware requirements for product <strong>{doc.vendor || "Dell"} {doc.product || "PowerEdge Series"}</strong>. It was parsed and processed on <strong>{doc.uploadDate}</strong>.
                  </p>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, borderTop: "1px solid var(--border)", paddingTop: 16 }}>
                  <div>
                    <Field label="File Name" value={doc.name} />
                    <Field label="Vendor" value={doc.vendor || "Dell"} />
                    <Field label="Document Type" value={doc.type || "Release Notes"} />
                  </div>
                  <div>
                    <Field label="Upload Date" value={doc.uploadDate} />
                    <Field label="Current Status" value={<Badge value={documentStatusLabels[doc.status]} tone={documentStatusTone[doc.status]} />} />
                    <Field label="Storage Location" value={doc.url ? "S3 Secure Bucket" : "Local Mock Storage"} />
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {activeTab === "Pages" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
            {[1, 2, 3, 4].map(pNum => {
              const text = pNum === 1 
                ? "Section 1.1: System Overview. This document details the compatibility guidelines for Dell PowerEdge Enterprise systems, specifically focusing on BIOS upgrades, firmware dependencies, and hardware exclusion rules. Critical updates are marked."
                : pNum === 2
                ? "Section 2.1: BIOS and Firmware Dependencies. System BIOS version 6.4.2 or later requires System Services / Lifecycle Controller firmware version 8.2.0 or later. Failure to upgrade firmware before BIOS upgrade may result in temporary boot failure."
                : pNum === 3
                ? "Section 2.2: RAID Controller Exclusions. PERC H755 Adapter does not support legacy BIOS boot mode. System must be configured in UEFI boot mode. StorCLI tool version 007.1916+ is required for status verification."
                : "Section 3.1: Hardware Compatibility. Dual Intel Xeon Scalable Gen 3 processors are fully validated. Memory speeds of up to 3200 MT/s are supported when running BIOS 6.4.2+.";
              return (
                <div key={pNum} className="doc-page-card">
                  <div className="doc-page-card-header">
                    <span className="doc-page-card-title">Page {pNum}</span>
                    <span className="doc-page-card-meta">Parsed Chunks: 1</span>
                  </div>
                  <div className="doc-page-card-content">{text}</div>
                  <div className="doc-page-card-footer">
                    <button 
                      className="link-button" 
                      onClick={() => alert(`Showing page ${pNum} raw highlights...`)}
                      style={{ fontSize: 12 }}
                    >
                      View Highlights
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === "Processing" && (
          <section className="panel" style={{ padding: 20 }}>
            <PanelHeader title="Processing Pipeline" meta="Detailed real-time execution steps" />
            <div className="process-timeline" style={{ marginTop: 16 }}>
              {processingSteps.map((s, idx) => {
                const step = processingState?.step ?? (doc.status === "rules_extracted" ? 5 : -1);
                const done = processingState?.done ?? (doc.status === "rules_extracted");
                
                let state = "pending";
                if (done || idx < step) state = "completed";
                else if (idx === step) state = "running";

                return (
                  <div className={`doc-timeline-step ${state}`} key={s.label}>
                    <div className="doc-timeline-marker">
                      {state === "completed" ? "✓" : state === "running" ? <span className="spinner" /> : idx + 1}
                    </div>
                    <div className="doc-timeline-content">
                      <strong className="doc-timeline-title">{s.label}</strong>
                      <span className="doc-timeline-desc">
                        {state === "running" ? "In progress…" : state === "completed" ? s.description : "Waiting…"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {activeTab === "Extracted Rules" && (
          <section className="panel">
            <PanelHeader title="Extracted Rule Candidates" meta={`Compatibility rules identified in ${doc.name}`} />
            <DataTable
              columns={["Candidate ID", "Rule Type", "Severity", "Confidence", "Status"]}
              rows={docCandidates.map(c => [
                c.id,
                c.ruleType,
                <SeverityBadge key={`${c.id}-sev`} value={c.severity} />,
                <ConfidenceBar key={`${c.id}-conf`} value={c.confidence} />,
                <StatusPill key={`${c.id}-stat`} value={c.status} />
              ])}
              emptyTitle="No extracted rules"
              emptyText="Process this document to extract machine-readable compliance rules."
            />
          </section>
        )}

        {activeTab === "Review" && (
          <ReviewQueue
            candidates={docCandidates}
            onApprove={approveRule}
            onReject={rejectRule}
            onClarify={clarifyRule}
            onEdit={editRuleCandidate}
            selectedDocument={doc}
          />
        )}

        {activeTab === "Approved Rules" && (
          <section className="panel">
            <PanelHeader title="Approved Compatibility Rules" meta={`Rules from ${doc.name} active in compliance checks`} />
            <DataTable
              columns={["Rule ID", "Subject", "Predicate", "Object", "Severity", "Approved Date"]}
              rows={docApproved.map(r => [
                r.id,
                <span key={`${r.id}-sub`} style={{ fontWeight: 600 }}>{r.subject}</span>,
                <span key={`${r.id}-pred`} className="predicate-pill">{r.predicate}</span>,
                r.object,
                <SeverityBadge key={`${r.id}-sev`} value={r.severity} />,
                r.approvedDate
              ])}
              emptyTitle="No approved rules yet"
              emptyText="Rule candidates must be approved in the Review tab to become active."
            />
          </section>
        )}

        {activeTab === "Evidence" && (
          <section className="panel">
            <PanelHeader title="Justification Evidence" meta={`Verbatim source sentences matching rule extractions`} />
            <DataTable
              columns={["Rule/Candidate", "Source Page", "Verbatim Evidence Quote"]}
              rows={docCandidates.map(c => [
                c.id,
                `Page ${c.page || 1}`,
                <div key={c.id} className="evidence-quote compact" style={{ borderLeftColor: "var(--primary-light)", background: "var(--surface-2)", marginTop: 0 }}>
                  "{c.evidence || "Evidence snippet unavailable"}"
                </div>
              ])}
              emptyTitle="No evidence found"
              emptyText="No compatibility rule extractions available for this document."
            />
          </section>
        )}
      </div>
    </div>
  );
}

function Documents({ dbUrl, backendOnline, selectedDocument, setSelectedDocument, setPage, docCount, rulesExtractedCount, rulesApprovedCount }) {
  const [section, setSection] = useState("Document Library");
  const [documents, setDocuments] = useState([]);
  const [processingState, setProcessingState] = useState({});
  const [ruleCandidates, setRuleCandidates] = useState([]);
  const [approvedRules, setApprovedRules] = useState([]);
  const [showUpload, setShowUpload] = useState(false);

  useEffect(() => {
    const handleUpload = () => {
      setSection("Document Library");
      setShowUpload(true);
    };
    const handleReview = () => {
      setSection("Review Queue");
    };
    const handleApproved = () => {
      setSection("Approved Rules Repository");
    };

    window.addEventListener("action:Documents:upload", handleUpload);
    window.addEventListener("action:Documents:review", handleReview);
    window.addEventListener("action:Documents:approved", handleApproved);

    return () => {
      window.removeEventListener("action:Documents:upload", handleUpload);
      window.removeEventListener("action:Documents:review", handleReview);
      window.removeEventListener("action:Documents:approved", handleApproved);
    };
  }, []);

  const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

  const fetchCandidates = () => {
    fetch(`${API_BASE}/api/v1/rules/candidates`)
      .then(res => {
        if (!res.ok) {
          return fetch(`${API_BASE}/api/v1/rule-candidates`);
        }
        return res;
      })
      .then(res => res.ok ? res.json() : [])
      .then(data => setRuleCandidates((data || []).map(normalizeCandidate)))
      .catch(() => setRuleCandidates([]));
  };

  useEffect(() => {
    if (!backendOnline) {
      setDocuments([]);
      setRuleCandidates([]);
      setApprovedRules([]);
      return;
    }

    // Fetch documents
    fetch(`${API_BASE}/api/v1/documents`)
      .then(res => res.ok ? res.json() : [])
      .then(data => setDocuments((data || []).map(normalizeDocument)))
      .catch(() => setDocuments([]));

    // Fetch rule candidates
    fetchCandidates();

    // Fetch approved rules
    fetch(`${API_BASE}/api/v1/rules/approved`)
      .then(res => res.ok ? res.json() : [])
      .then(data => setApprovedRules(data || []))
      .catch(() => setApprovedRules([]));
  }, [backendOnline]);

  const tabs = [
    "Document Library",
    "Processing Workspace",
    "Review Queue",
    "Approved Rules Repository",
  ];

  const navigateTo = (tab, doc) => {
    if (doc) setSelectedDocument(doc);
    setSection(tab);
  };

  const addDocument = (name, file) => {
    if (!backendOnline) return;
    const doc = {
      name: name || "Release Notes.pdf",
      vendor: "Dell",
      type: "Release Notes",
      uploadDate: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
      status: "uploaded",
    };

    const localUrl = file ? URL.createObjectURL(file) : null;
    const tempId = `TEMP-${Date.now()}`;
    const localDoc = { ...doc, id: tempId, localUrl };
    setDocuments((prev) => [localDoc, ...prev]);
    setSelectedDocument(localDoc);

    const formData = new FormData();
    if (file) {
      formData.append("file", file);
    } else {
      formData.append("file", new Blob(["mock pdf"], { type: "application/pdf" }), doc.name);
    }

    fetch(`${API_BASE}/api/v1/documents/upload`, {
      method: "POST",
      body: formData,
    })
      .then(res => {
        if (!res.ok) {
          return fetch(`${API_BASE}/api/v1/documents`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(doc)
          });
        }
        return res;
      })
      .then(res => res.ok ? res.json() : null)
      .then(savedDoc => {
        if (savedDoc) {
          const normalized = normalizeDocument(savedDoc);
          setDocuments(prev => prev.map(d => d.id === tempId ? { ...normalized, localUrl } : d));
          setSelectedDocument({ ...normalized, localUrl });
        }
      })
      .catch(err => {
        console.warn("Failed to upload document to backend:", err);
        setDocuments(prev => prev.filter(d => d.id !== tempId));
        setSelectedDocument(null);
      });

    return localDoc;
  };

  const processDocument = (doc) => {
    if (!doc || !backendOnline) return;
    setProcessingState((prev) => ({ ...prev, [doc.id]: { step: 1, done: false } }));
    setDocuments((items) =>
      items.map((d) => (d.id === doc.id ? { ...d, status: "profiled" } : d))
    );

    // Try sequential steps: profile -> extract -> extract-rules
    fetch(`${API_BASE}/api/v1/documents/${doc.id}/profile`, { method: "POST" })
      .then(res => {
        if (!res.ok) {
          throw new Error("profile_not_supported");
        }
        setProcessingState((prev) => ({ ...prev, [doc.id]: { step: 2, done: false } }));
        return fetch(`${API_BASE}/api/v1/documents/${doc.id}/extract`, { method: "POST" });
      })
      .then(res => {
        if (!res.ok) throw new Error("extract_failed");
        setProcessingState((prev) => ({ ...prev, [doc.id]: { step: 3, done: false } }));
        return fetch(`${API_BASE}/api/v1/documents/${doc.id}/extract-rules`, { method: "POST" });
      })
      .then(res => {
        if (!res.ok) throw new Error("extract_rules_failed");
        finishProcessing(doc);
      })
      .catch(err => {
        if (err.message === "profile_not_supported") {
          // Fallback to unified process endpoint
          fetch(`${API_BASE}/api/v1/documents/${doc.id}/process`, { method: "POST" })
            .then(res => {
              if (!res.ok) throw new Error("Unified process failed");
              return res.json();
            })
            .then(() => {
              finishProcessing(doc);
            })
            .catch(e => {
              console.warn("Unified process failed:", e);
              failProcessing(doc);
            });
        } else {
          console.warn("Sequence processing failed:", err);
          failProcessing(doc);
        }
      });
  };

  const finishProcessing = (doc) => {
    setProcessingState((prev) => ({ ...prev, [doc.id]: { step: 5, done: true } }));
    setDocuments((items) =>
      items.map((d) => (d.id === doc.id ? { ...d, status: "rules_extracted" } : d))
    );
    if (selectedDocument?.id === doc.id) {
      setSelectedDocument((d) => (d ? { ...d, status: "rules_extracted" } : d));
    }
    fetchCandidates();
  };

  const failProcessing = (doc) => {
    setProcessingState((prev) => ({ ...prev, [doc.id]: { step: 0, done: false, error: true } }));
    setDocuments((items) =>
      items.map((d) => (d.id === doc.id ? { ...d, status: "uploaded" } : d))
    );
  };

  const deleteDocument = (docId) => {
    if (!backendOnline) return;
    setDocuments((prev) => prev.filter((d) => d.id !== docId));
    if (selectedDocument?.id === docId) {
      setSelectedDocument(null);
    }
    fetch(`${API_BASE}/api/v1/documents/${docId}`, {
      method: "DELETE",
    }).catch((err) => console.warn("Failed to delete document from backend:", err));
  };

  const approveRule = (candidateId) => {
    const candidate = ruleCandidates.find((c) => c.id === candidateId);
    if (!candidate) return;
    setRuleCandidates((prev) =>
      prev.map((c) => (c.id === candidateId ? { ...c, status: "approved" } : c))
    );

    fetch(`${API_BASE}/api/v1/rule-candidates/${candidateId}/review`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ review_status: "approved", reviewed_by: "endpoint_engineer", edited_rule: null })
    })
      .then(res => {
        if (!res.ok) {
          return fetch(`${API_BASE}/api/v1/rules/candidates/${candidateId}/approve`, { method: "POST" });
        }
        return res;
      })
      .then(res => res.ok ? res.json() : null)
      .then(newRule => {
        if (newRule) {
          setApprovedRules((prev) => [newRule, ...prev]);
        }
      })
      .catch(err => {
        console.warn("Backend approve failed, inserting rule locally:", err);
        const maxRuleId = approvedRules.reduce((m, r) => Math.max(m, parseInt(r.id.split("-")[1] || 0)), 0);
        const newRule = {
          id: `R-${String(maxRuleId + 1).padStart(3, "0")}`,
          subject: candidate.subject,
          predicate: candidate.predicate,
          object: candidate.object,
          severity: candidate.severity,
          ruleType: candidate.ruleType,
          vendor: "Dell",
          product: "PowerEdge Series",
          approvedDate: new Date().toLocaleDateString("en-CA"),
          document: candidate.document,
          evidence: candidate.evidence,
          affectedDevices: [],
          relatedRules: [],
          dependencies: [],
        };
        setApprovedRules((prev) => [newRule, ...prev]);
      });
  };

  const rejectRule = (candidateId) => {
    setRuleCandidates((prev) =>
      prev.map((c) => (c.id === candidateId ? { ...c, status: "rejected" } : c))
    );
    fetch(`${API_BASE}/api/v1/rule-candidates/${candidateId}/review`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ review_status: "rejected", reviewed_by: "endpoint_engineer" })
    })
      .then(res => {
        if (!res.ok) {
          return fetch(`${API_BASE}/api/v1/rules/candidates/${candidateId}/reject`, { method: "POST" });
        }
        return res;
      })
      .catch(err => console.warn("Backend reject failed:", err));
  };

  const clarifyRule = (candidateId) => {
    setRuleCandidates((prev) =>
      prev.map((c) => (c.id === candidateId ? { ...c, status: "needs_clarification" } : c))
    );
    fetch(`${API_BASE}/api/v1/rule-candidates/${candidateId}/review`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ review_status: "needs_clarification", reviewed_by: "endpoint_engineer" })
    })
      .then(res => {
        if (!res.ok) {
          return fetch(`${API_BASE}/api/v1/rules/candidates/${candidateId}/clarify`, { method: "POST" });
        }
        return res;
      })
      .catch(err => console.warn("Backend clarify failed:", err));
  };

  const editRuleCandidate = (id, newValues) => {
    setRuleCandidates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...newValues, status: "edited" } : c))
    );
    fetch(`${API_BASE}/api/v1/rules/candidates/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newValues),
    }).catch(err => console.warn("Backend update failed:", err));
  };

  // Handle rule selected from compliance drawer
  useEffect(() => {
    const selectRuleId = localStorage.getItem("compatiq_select_rule");
    if (selectRuleId) {
      localStorage.removeItem("compatiq_select_rule");
      setSection("Approved Rules Repository");
    }
  }, [approvedRules]);

  if (selectedDocument) {
    return (
      <div className="content-stack">
        <div className="workspace-breadcrumbs">
          <button className="link-button" onClick={() => setSelectedDocument(null)}>
            ← Back to Document Library
          </button>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{selectedDocument.name}</span>
        </div>

        <DocumentWorkspace
          doc={selectedDocument}
          setSelectedDocument={setSelectedDocument}
          documents={documents}
          processingState={processingState[selectedDocument.id]}
          processDocument={processDocument}
          ruleCandidates={ruleCandidates}
          approveRule={approveRule}
          rejectRule={rejectRule}
          clarifyRule={clarifyRule}
          editRuleCandidate={editRuleCandidate}
          approvedRules={approvedRules}
          backendOnline={backendOnline}
          setPage={setPage}
        />
      </div>
    );
  }

  return (
    <div className="content-stack">
      {/* Sub-navigation tabs */}
      <div className="workspace-tabbar">
        {tabs.map((tab) => (
          <button
            key={tab}
            id={`tab-${tab.replace(/\s+/g, "-").toLowerCase()}`}
            className={section === tab ? "workspace-tab active" : "workspace-tab"}
            onClick={() => setSection(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {section === "Document Library" && (
        <DocumentLibrary
          documents={documents}
          addDocument={addDocument}
          deleteDocument={deleteDocument}
          navigateTo={navigateTo}
          setSelectedDocument={setSelectedDocument}
          backendOnline={backendOnline}
          showUpload={showUpload}
          setShowUpload={setShowUpload}
        />
      )}
      {section === "Processing Workspace" && (
        <ProcessingWorkspace
          selectedDocument={selectedDocument}
          processingState={processingState[selectedDocument?.id]}
          processDocument={processDocument}
          navigateTo={navigateTo}
          backendOnline={backendOnline}
        />
      )}
      {section === "Review Queue" && (
        <ReviewQueue
          candidates={ruleCandidates}
          onApprove={approveRule}
          onReject={rejectRule}
          onClarify={clarifyRule}
          onEdit={editRuleCandidate}
          selectedDocument={selectedDocument}
        />
      )}
      {section === "Approved Rules Repository" && (
        <ApprovedRulesRepository rules={approvedRules} />
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// Page 1 — Document Library
// ─────────────────────────────────────────────
function DocumentLibrary({ documents, addDocument, deleteDocument, navigateTo, setSelectedDocument, backendOnline, showUpload, setShowUpload }) {
  const [uploadName, setUploadName] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef(null);
  
  const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

  const handleUpload = () => {
    const name = uploadName.trim() || (selectedFile ? selectedFile.name : "Untitled Document");
    addDocument(name, selectedFile);
    setUploadName("");
    setSelectedFile(null);
    setShowUpload(false);
  };

  const handleFilePick = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadName(file.name);
      setSelectedFile(file);
    }
  };

  const handleClose = () => {
    setUploadName("");
    setSelectedFile(null);
    setShowUpload(false);
  };

  return (
    <div className="content-stack">
      {/* Upload modal */}
      {showUpload && (
        <div className="modal-overlay" onClick={handleClose}>
          <div className="modal" onClick={(e) => e.stopPropagation()} id="upload-modal">
            <div className="modal-header">
              <h2>Upload Release Notes</h2>
              <button className="modal-close" onClick={handleClose}>✕</button>
            </div>
            <div
              className={`drop-zone ${dragging ? "dragging" : ""}`}
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                const file = e.dataTransfer.files[0];
                if (file) {
                  setUploadName(file.name);
                  setSelectedFile(file);
                }
              }}
              onClick={() => fileRef.current?.click()}
            >
              <div className="drop-icon">📄</div>
              <p>{uploadName ? uploadName : "Drop file here or click to browse"}</p>
              <span>PDF, TXT, or CSV · Max 50 MB</span>
              <input ref={fileRef} type="file" accept=".pdf,.txt,.csv" hidden onChange={handleFilePick} />
            </div>
            <div className="modal-footer">
              <button className="secondary-button" onClick={handleClose}>Cancel</button>
              <button className="primary-button" id="upload-btn" onClick={handleUpload}>Upload</button>
            </div>
          </div>
        </div>
      )}

      <section className="panel">
        <PanelHeader
          title="Documents"
          meta={`${documents.length} document${documents.length !== 1 ? "s" : ""} · Central library for uploaded release notes and compatibility documents`}
        >
          <button 
            className="primary-button" 
            id="open-upload-btn" 
            onClick={() => setShowUpload(true)}
            disabled={!backendOnline}
            style={!backendOnline ? { opacity: 0.5, cursor: "not-allowed" } : {}}
          >
            {backendOnline ? "+ Upload Document" : "Backend Offline"}
          </button>
        </PanelHeader>

        <DataTable
          id="doc-library-table"
          columns={["Document Name", "Vendor", "Document Type", "Upload Date", "Status", "Actions"]}
          rows={documents.map((doc) => [
            <span key={`${doc.id}-name`} style={{ fontWeight: 600 }}>{doc.name}</span>,
            doc.vendor || <span style={{ color: "var(--muted)" }}>—</span>,
            <span key={`${doc.id}-type`} className="type-pill">{doc.type}</span>,
            doc.uploadDate,
            <Badge key={`${doc.id}-s`} value={documentStatusLabels[doc.status]} tone={documentStatusTone[doc.status]} />,
            <div key={`${doc.id}-a`} className="row-actions">
              <button 
                className="link-button" 
                onClick={() => { 
                  setSelectedDocument(doc); 
                  window.open(doc.localUrl || doc.url || `${API_BASE}/api/v1/documents/${doc.id}/view` || `${API_BASE}/api/v1/documents/${doc.id}/file`, "_blank"); 
                }}
              >
                Open
              </button>
              <button className="link-button" onClick={() => navigateTo("Processing Workspace", doc)}>View Progress</button>
              <button 
                className="link-button danger" 
                onClick={() => { 
                  if (window.confirm("Are you sure you want to delete this document?")) {
                    deleteDocument(doc.id); 
                  }
                }}
                disabled={!backendOnline}
                style={!backendOnline ? { opacity: 0.5, cursor: "not-allowed" } : {}}
              >
                Delete
              </button>
            </div>,
          ])}
          emptyTitle="No documents yet"
          emptyText="Upload a vendor compatibility PDF, TXT, or CSV to start extracting machine-readable rules."
        />
      </section>
    </div>
  );
}

// ─────────────────────────────────────────────
// Page 2 — Processing Workspace
// ─────────────────────────────────────────────
function ProcessingWorkspace({ selectedDocument, processingState, processDocument, navigateTo, backendOnline }) {
  const step = processingState?.step ?? -1;
  const done = processingState?.done ?? false;
  const hasDoc = !!selectedDocument;
  const canProcess = hasDoc && step === -1;
  const canRetry = hasDoc && (done || step > 0);

  const getStepState = (idx) => {
    if (!hasDoc) return "pending";
    if (done || idx < step) return "completed";
    if (idx === step) return "running";
    return "pending";
  };

  return (
    <section className="panel processing-panel">
      <PanelHeader
        title="Document Processing"
        meta={selectedDocument ? selectedDocument.name : "Select a document from the library to begin"}
      >
        {canProcess && (
          <button 
            className="primary-button" 
            id="process-doc-btn" 
            onClick={() => processDocument(selectedDocument)}
            disabled={!backendOnline}
            style={!backendOnline ? { opacity: 0.5, cursor: "not-allowed" } : {}}
          >
            {backendOnline ? "Process Document" : "Backend Offline"}
          </button>
        )}
        {canRetry && (
          <button 
            className="secondary-button" 
            onClick={() => processDocument(selectedDocument)}
            disabled={!backendOnline}
            style={!backendOnline ? { opacity: 0.5, cursor: "not-allowed" } : {}}
          >
            {backendOnline ? "Retry Processing" : "Backend Offline"}
          </button>
        )}
        {done && (
          <button
            className="primary-button"
            style={{ background: "var(--success)", borderColor: "var(--success)" }}
            onClick={() => navigateTo("Review Queue")}
          >
            Go to Review Queue →
          </button>
        )}
      </PanelHeader>

      <div className="process-timeline">
        {processingSteps.map((s, idx) => {
          const state = getStepState(idx);
          return (
            <div className={`process-step ${state}`} key={s.label}>
              <div className="process-connector" />
              <div className={`process-marker ${state}`}>
                {state === "completed" ? "✓" : state === "running" ? <span className="spinner" /> : ""}
              </div>
              <div className="process-text">
                <strong>{s.label}</strong>
                <span>{state === "running" ? "In progress…" : state === "completed" ? s.description : "Waiting…"}</span>
              </div>
              <div className="process-state-badge">
                {state === "completed" && <Badge value="Completed" tone="success" />}
                {state === "running" && <Badge value="Running" tone="warning" />}
                {state === "pending" && <Badge value="Pending" tone="neutral" />}
              </div>
            </div>
          );
        })}
      </div>

      {!hasDoc && (
        <div style={{ padding: "0 0 16px" }}>
          <EmptyState
            title="No document selected"
            text="Open a document from the library or upload a new PDF, TXT, or CSV to start processing."
            compact
          />
        </div>
      )}
    </section>
  );
}

// ─────────────────────────────────────────────
// Page 3 — Review Queue
// ─────────────────────────────────────────────
function ReviewQueue({ candidates, onApprove, onReject, onClarify, onEdit, selectedDocument }) {
  const [activeFilter, setActiveFilter] = useState("Pending Review");
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [editValues, setEditValues] = useState({});
  const [severityFilter, setSeverityFilter] = useState("All");

  const filterMap = {
    "Pending Review": "pending_review",
    "Needs Clarification": "needs_clarification",
    "Edited": "edited",
    "Rejected": "rejected",
  };

  const filtered = candidates.filter((c) => {
    if (c.status !== filterMap[activeFilter]) return false;
    if (severityFilter !== "All" && c.severity !== severityFilter) return false;
    return true;
  });

  const selectCandidate = (c) => {
    setSelectedCandidate(c);
    setEditMode(false);
    setEditValues({ subject: c.subject, predicate: c.predicate, object: c.object, severity: c.severity });
  };

  const handleApprove = () => {
    if (!selectedCandidate) return;
    onApprove(selectedCandidate.id);
    setSelectedCandidate(null);
  };

  const handleReject = () => {
    if (!selectedCandidate) return;
    onReject(selectedCandidate.id);
    setSelectedCandidate(null);
  };

  const handleClarify = () => {
    if (!selectedCandidate) return;
    onClarify(selectedCandidate.id);
    setSelectedCandidate(null);
  };

  const pendingCount = candidates.filter((c) => c.status === "pending_review").length;

  const approveAll = () => {
    filtered.forEach((c) => onApprove(c.id));
    setSelectedCandidate(null);
  };

  const rejectAll = () => {
    filtered.forEach((c) => onReject(c.id));
    setSelectedCandidate(null);
  };

  const counts = {
    pending: candidates.filter(c => c.status === "pending_review").length,
    clarify: candidates.filter(c => c.status === "needs_clarification").length,
    approved: candidates.filter(c => c.status === "approved").length,
    rejected: candidates.filter(c => c.status === "rejected").length,
  };

  return (
    <div className="content-stack">
      {selectedDocument && (
        <div style={{ padding: "12px 16px", background: "var(--info-bg)", border: "1px solid var(--info-bd)", borderRadius: "8px", color: "var(--primary-light)", fontWeight: 600, fontSize: 13, display: "flex", alignItems: "center", gap: 6, marginBottom: 16 }}>
          <span>📄</span> Selected Document Context: <strong>{selectedDocument.name}</strong>
        </div>
      )}

      {/* Summary Cards */}
      <div className="summary-grid" style={{ gap: 16, marginBottom: 16 }}>
        <Metric label="Pending Review" value={String(counts.pending)} />
        <Metric label="Needs Clarification" value={String(counts.clarify)} />
        <Metric label="Approved Candidates" value={String(counts.approved)} />
        <Metric label="Rejected Candidates" value={String(counts.rejected)} />
      </div>

      {/* Queue table */}
      <section className="panel">
        <PanelHeader
          title="Review Queue"
          meta={`${counts.pending} candidate${counts.pending !== 1 ? "s" : ""} pending review · Human validation before rules enter the knowledge base`}
        >
          {filtered.length > 0 && (
            <div style={{ display: "flex", gap: "8px" }}>
              <button 
                className="primary-button" 
                style={{ background: "var(--success)" }} 
                onClick={approveAll}
              >
                ✓ Approve All ({filtered.length})
              </button>
              <button 
                className="secondary-button" 
                style={{ color: "var(--error)", borderColor: "var(--error-bd)" }} 
                onClick={rejectAll}
              >
                ✕ Reject All ({filtered.length})
              </button>
            </div>
          )}
        </PanelHeader>
        <Toolbar
          filters={["Pending Review", "Needs Clarification", "Edited", "Rejected"]}
          activeFilter={activeFilter}
          onFilter={setActiveFilter}
          placeholder="Search review queue"
        />
        <div style={{ display: "flex", gap: "8px", padding: "12px 16px", borderBottom: "1px solid var(--border)", background: "var(--surface-2)", alignItems: "center" }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: "var(--muted)" }}>Severity:</span>
          {["All", "Critical", "High", "Medium", "Low"].map((sev) => (
            <button
              key={sev}
              className={`doc-workspace-tab ${severityFilter === sev ? "active" : ""}`}
              style={{
                padding: "3px 10px",
                border: "1px solid var(--border)",
                borderRadius: "16px",
                background: severityFilter === sev ? "var(--info-bg)" : "var(--surface)",
                color: severityFilter === sev ? "var(--primary-light)" : "var(--muted)",
                fontWeight: 600,
                fontSize: 11,
                cursor: "pointer"
              }}
              onClick={() => setSeverityFilter(sev)}
            >
              {sev}
            </button>
          ))}
        </div>
        <DataTable
          id="review-queue-table"
          columns={["Candidate ID", "Rule Type", "Severity", "Confidence", "Review Status"]}
          rows={filtered.map((c) => [
            <button key={c.id} className="link-button candidate-id" onClick={() => selectCandidate(c)}>
              {c.id}
            </button>,
            c.ruleType,
            <SeverityBadge key={`${c.id}-sev`} value={c.severity} />,
            <ConfidenceBar key={`${c.id}-conf`} value={c.confidence} />,
            <StatusPill key={`${c.id}-stat`} value={c.status} />,
          ])}
          emptyTitle={candidates.length === 0 ? "No rule candidates yet" : "No candidates in this filter"}
          emptyText={candidates.length === 0
            ? "Process a document first. Extracted compatibility rules will appear here for review."
            : "Switch filter to see candidates in other states."}
        />
      </section>

      {/* Evidence + Rule side-by-side */}
      <div className="review-grid">
        {/* Evidence panel */}
        <section className="panel">
          <PanelHeader title="Source Evidence" meta={selectedCandidate ? `${selectedCandidate.document}` : "No candidate selected"} />
          <div className="evidence-panel">
            {selectedCandidate ? (
              <>
                <div className="evidence-meta-row">
                  <Field label="Document" value={selectedCandidate.document} />
                  <Field label="Page" value={selectedCandidate.page} />
                  <Field label="Section" value={selectedCandidate.section} />
                </div>
                <div className="evidence-quote">
                  <span className="quote-mark">"</span>
                  {selectedCandidate.evidence}
                  <span className="quote-mark">"</span>
                </div>
              </>
            ) : (
              <EmptyState
                title="Select a candidate"
                text="Click any row in the queue above to review its source evidence and extracted rule side-by-side."
                compact
              />
            )}
          </div>
        </section>

        {/* Rule panel */}
        <section className="panel">
          <PanelHeader title="Extracted Rule" meta={selectedCandidate ? `Candidate ${selectedCandidate.id}` : "Rule Candidate"} />
          <div className="rule-panel">
            {selectedCandidate ? (
              editMode ? (
                <div className="edit-form">
                  {["subject", "predicate", "object", "severity"].map((field) => (
                    <div className="edit-field" key={field}>
                      <label htmlFor={`edit-${field}`}>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
                      <input
                        id={`edit-${field}`}
                        value={editValues[field]}
                        onChange={(e) => setEditValues((v) => ({ ...v, [field]: e.target.value }))}
                      />
                    </div>
                  ))}
                  <div className="review-actions" style={{ display: "flex", gap: "8px" }}>
                    <button 
                      className="primary-button" 
                      style={{ flex: 1 }}
                      onClick={() => { 
                        onEdit(selectedCandidate.id, editValues); 
                        setEditMode(false); 
                        setSelectedCandidate(null); 
                      }}
                    >
                      Save Changes
                    </button>
                    <button className="secondary-button" style={{ flex: 1 }} onClick={() => setEditMode(false)}>Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="rule-fields">
                    <RuleField label="Subject" value={selectedCandidate.subject} highlight />
                    <RuleField label="Predicate" value={selectedCandidate.predicate} />
                    <RuleField label="Object" value={selectedCandidate.object} highlight />
                    <RuleField label="Severity" value={<SeverityBadge value={selectedCandidate.severity} />} />
                    <RuleField label="Confidence" value={<ConfidenceBar value={selectedCandidate.confidence} showLabel />} />
                  </div>
                  <div className="review-actions" style={{ display: "flex", gap: "8px" }}>
                    <button className="primary-button" style={{ flex: 1 }} onClick={() => setEditMode(true)}>✏ Edit Rule</button>
                    <button className="secondary-button" style={{ flex: 1 }} onClick={handleClarify}>? Needs Review</button>
                  </div>
                </>
              )
            ) : (
              <EmptyState
                title="No rule selected"
                text="Select a candidate from the queue to see the extracted rule and take a review action."
                compact
              />
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Page 4 — Approved Rules Repository
// ─────────────────────────────────────────────
function ApprovedRulesRepository({ rules }) {
  const [selectedRule, setSelectedRule] = useState(null);
  const [activeFilters, setActiveFilters] = useState({ vendor: "All", severity: "All", type: "All" });

  useEffect(() => {
    const selectRuleId = localStorage.getItem("compatiq_select_rule");
    if (selectRuleId) {
      localStorage.removeItem("compatiq_select_rule");
      const found = rules.find((r) => r.id === selectRuleId || r.subject.includes(selectRuleId));
      if (found) {
        setSelectedRule(found);
      }
    }
  }, [rules]);

  const filtered = rules.filter((r) => {
    if (activeFilters.vendor !== "All" && r.vendor !== activeFilters.vendor) return false;
    if (activeFilters.severity !== "All" && r.severity !== activeFilters.severity) return false;
    if (activeFilters.type !== "All" && r.ruleType !== activeFilters.type) return false;
    return true;
  });

  return (
    <div className="split-layout">
      <section className="panel">
        <PanelHeader
          title="Approved Rules"
          meta={`${rules.length} rule${rules.length !== 1 ? "s" : ""} · Official source of truth for compliance, inventory validation, and the knowledge graph`}
        />
        {/* Filter bar */}
        <div className="filter-bar">
          <FilterSelect label="Vendor" value={activeFilters.vendor}
            options={["All", ...new Set(rules.map((r) => r.vendor))]}
            onChange={(v) => setActiveFilters((f) => ({ ...f, vendor: v }))}
          />
          <FilterSelect label="Severity" value={activeFilters.severity}
            options={["All", "Critical", "High", "Medium", "Low"]}
            onChange={(v) => setActiveFilters((f) => ({ ...f, severity: v }))}
          />
          <FilterSelect label="Rule Type" value={activeFilters.type}
            options={["All", "Dependency", "Exclusion", "Recommendation"]}
            onChange={(v) => setActiveFilters((f) => ({ ...f, type: v }))}
          />
        </div>
        <DataTable
          id="approved-rules-table"
          columns={["Rule ID", "Subject", "Predicate", "Object", "Severity", "Approved Date"]}
          rows={filtered.map((r) => [
            <button key={r.id} className="link-button rule-id" onClick={() => setSelectedRule(r)}>
              {r.id}
            </button>,
            <span key={`${r.id}-sub`} style={{ fontWeight: 600 }}>{r.subject}</span>,
            <span key={`${r.id}-pred`} className="predicate-pill">{r.predicate}</span>,
            r.object,
            <SeverityBadge key={`${r.id}-sev`} value={r.severity} />,
            r.approvedDate,
          ])}
          emptyTitle="No approved rules"
          emptyText="Approved rules will appear here after review decisions are completed."
        />
      </section>

      {/* Detail drawer */}
      <aside className="detail-panel open" style={{ top: 90 }}>
        <div className="drawer-content">
          <PanelHeader title="Rule Detail" meta={selectedRule ? selectedRule.id : "No rule selected"} />
          {selectedRule ? (
            <div className="drawer-sections">
              <DrawerSection title="Rule Information">
                <Field label="Subject" value={selectedRule.subject} />
                <Field label="Predicate" value={selectedRule.predicate} />
                <Field label="Object" value={selectedRule.object} />
                <Field label="Severity" value={<SeverityBadge value={selectedRule.severity} />} />
                <Field label="Type" value={selectedRule.ruleType} />
                <Field label="Vendor" value={selectedRule.vendor} />
                <Field label="Product" value={selectedRule.product} />
              </DrawerSection>
              <DrawerSection title="Source Document & Evidence">
                <Field label="Document" value={selectedRule.document || "Unknown Document"} />
                <Field label="Source Page" value={selectedRule.page || "Page 1"} />
                <Field label="Approved Date" value={selectedRule.approvedDate || "N/A"} />
                <Field label="Approved By" value={selectedRule.approvedBy || "endpoint_engineer"} />
                <Field label="Confidence" value={selectedRule.confidence ? `${selectedRule.confidence}%` : "95%"} />
              </DrawerSection>
              <DrawerSection title="Evidence Snippet">
                <div className="evidence-quote compact">
                  {selectedRule.evidence ? `"${selectedRule.evidence}"` : "Source evidence unavailable"}
                </div>
              </DrawerSection>
              <DrawerSection title="Dependencies">
                {selectedRule.dependencies.length > 0
                  ? selectedRule.dependencies.map((d) => <div key={d} className="dep-chip">{d}</div>)
                  : <span style={{ color: "var(--muted)", fontSize: 12 }}>None recorded</span>}
              </DrawerSection>
              <DrawerSection title="Related Rules">
                {selectedRule.relatedRules.length > 0
                  ? selectedRule.relatedRules.map((r) => <span key={r} className="dep-chip">{r}</span>)
                  : <span style={{ color: "var(--muted)", fontSize: 12 }}>None</span>}
              </DrawerSection>
              <DrawerSection title="Affected Devices">
                {selectedRule.affectedDevices.length > 0
                  ? selectedRule.affectedDevices.map((d) => <div key={d} className="dep-chip device">{d}</div>)
                  : <span style={{ color: "var(--muted)", fontSize: 12 }}>None linked</span>}
              </DrawerSection>
            </div>
          ) : (
            <EmptyState title="No rule selected" text="Click a Rule ID in the table to view detailed information." compact />
          )}
        </div>
      </aside>
    </div>
  );
}

// ─────────────────────────────────────────────
// Other top-level pages (unchanged structure)
// ─────────────────────────────────────────────
const MOCK_DEVICES = [];

function Inventory({ dbUrl, backendOnline, openDbModal, devicesCount }) {
  const [devices, setDevices] = useState([]);
  const [filter, setFilter] = useState("All Devices");
  const [search, setSearch] = useState("");
  const [selectedDeviceIndex, setSelectedDeviceIndex] = useState(0);

  const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

  const fetchDevices = () => {
    if (!dbUrl || !backendOnline) {
      setDevices([]);
      return;
    }
    fetch(`${API_BASE}/api/v1/devices`)
      .then(r => r.ok ? r.json() : [])
      .then(data => setDevices(data || []))
      .catch(err => {
        console.warn("Failed to fetch devices from backend, using fallback empty inventory:", err);
        setDevices([]);
      });
  };

  useEffect(() => {
    fetchDevices();
  }, [dbUrl, backendOnline]);

  const filtered = devices.filter(d => {
    if (filter !== "All Devices" && d.status !== filter) return false;
    if (search && !d.hostname.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const activeDevices = dbUrl && backendOnline ? filtered : [];
  const selectedDevice = dbUrl && backendOnline ? activeDevices[selectedDeviceIndex] : null;

  const getInventorySource = () => {
    if (!dbUrl) return "None";
    try {
      const url = new URL(dbUrl);
      return url.protocol.replace(":", "").toUpperCase();
    } catch {
      if (dbUrl.includes("://")) {
        return dbUrl.split("://")[0].toUpperCase();
      }
      return "DB connection";
    }
  };

  const landingMetrics = [
    { label: "Devices Loaded", value: devices.length || devicesCount || 0 },
    { label: "Database Status", value: dbUrl && backendOnline ? "Connected" : (dbUrl ? "Offline" : "Not configured") },
    { label: "Inventory Source", value: getInventorySource() },
    { label: "Ready for Scan", value: devices.length > 0 && backendOnline ? "Yes" : "No" }
  ];

  return (
    <div className="content-stack">
      <PageLanding
        eyebrow="Device Readiness Data"
        title="Enterprise Inventory"
        description="Connect and inspect enterprise device inventory so approved compatibility rules can be evaluated against BIOS, OS, CPU, HBA, firmware, storage, and operational readiness data."
        metrics={landingMetrics}
        primaryAction={{ label: "Connect Data", onClick: openDbModal }}
        secondaryAction={{ label: "Refresh Inventory", onClick: fetchDevices, disabled: !dbUrl || !backendOnline }}
        nextStep="Connect the inventory database before running a compliance scan."
      />
      <section className="panel">
        <PanelHeader title="Device Inventory" meta="Enterprise host inventory synchronized from PostgreSQL">
          <button className="secondary-button" onClick={() => { setFilter("All Devices"); setSearch(""); setSelectedDeviceIndex(0); }}>Reset Filters</button>
        </PanelHeader>
        <Toolbar 
          filters={["All Devices", "Compliant", "At Risk", "Review"]} 
          activeFilter={filter}
          onFilter={(f) => { setFilter(f); setSelectedDeviceIndex(0); }}
          placeholder="Search devices by hostname…" 
          searchQuery={search}
          onSearch={(s) => { setSearch(s); setSelectedDeviceIndex(0); }}
        />
        <DataTable
          columns={["Hostname", "Manufacturer", "BIOS", "Firmware", "Operating System", "Status"]}
          rows={activeDevices.map(d => [
            d.hostname,
            d.manufacturer,
            d.bios,
            d.firmware,
            d.os,
            <Badge value={d.status} tone={d.status === "Compliant" ? "success" : d.status === "At Risk" ? "warning" : "info"} />
          ])}
          emptyTitle={!backendOnline ? "Backend Offline" : dbUrl ? "No devices found" : "No database connected"}
          emptyText={!backendOnline ? "Connect the FastAPI compliance backend to query devices." : dbUrl ? "No devices match the active search and filter criteria." : "Connect a PostgreSQL database via the top-right button to synchronize host inventory."}
          onRowClick={(row, ri) => setSelectedDeviceIndex(ri)}
          selectedRowIndex={dbUrl && backendOnline ? selectedDeviceIndex : -1}
        />
      </section>
      <section className="panel">
        <PanelHeader title="Device Detail View" meta={selectedDevice ? `Inspecting ${selectedDevice.hostname}` : "Select a device to inspect component details"} />
        <div className="detail-grid" style={{ padding: 16 }}>
          {selectedDevice ? (
            <>
              <div className="metric-card">
                <span>Hardware Model</span>
                <strong>Dell PowerEdge R750 Server</strong>
              </div>
              <div className="metric-card">
                <span>System BIOS</span>
                <strong style={{ color: selectedDevice.status === "At Risk" ? "var(--warning)" : "var(--text)" }}>
                  {selectedDevice.bios} {selectedDevice.status === "At Risk" && " (Upgrade Needed)"}
                </strong>
              </div>
              <div className="metric-card">
                <span>iDRAC Firmware</span>
                <strong>{selectedDevice.firmware}</strong>
              </div>
              <div className="metric-card">
                <span>Network Driver</span>
                <strong>Intel 10GbE v22.3.1</strong>
              </div>
              <div className="metric-card">
                <span>Security Integrity</span>
                <strong style={{ color: "var(--success)" }}>Verified Secure</strong>
              </div>
              <div className="metric-card">
                <span>Scan History</span>
                <strong>Today at 14:10 PM</strong>
              </div>
            </>
          ) : (
            ["Hardware", "BIOS", "Firmware", "Drivers", "Security Agents", "Compliance History"].map((item) => (
              <div className="metric-card" key={item}>
                <span>{item}</span>
                <strong>—</strong>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

function Compliance({ backendOnline, analysisRun, setAnalysisRun, selectedDocument, setSelectedDocument, setPage, rulesApprovedCount, devicesCount, violationsCount }) {
  const [running, setRunning] = useState(false);
  const [violations, setViolations] = useState([]);
  const [summary, setSummary] = useState({ scanned: 0, compliant: 0, violations: 0, rulesApplied: 0 });
  const [selectedViolation, setSelectedViolation] = useState(null);

  const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

  useEffect(() => {
    if (!analysisRun || !backendOnline) {
      setViolations([]);
      setSummary({ scanned: 0, compliant: 0, violations: 0, rulesApplied: 0 });
      return;
    }
    
    // Fetch violations list from backend with fallbacks
    fetch(`${API_BASE}/api/v1/compliance/violations`)
      .then(r => {
        if (!r.ok) {
          return fetch(`${API_BASE}/api/v1/compliance/scans/latest/violations`);
        }
        return r;
      })
      .then(r => {
        if (!r.ok) {
          return fetch(`${API_BASE}/api/v1/compliance/scans/SCAN-000001/violations`);
        }
        return r;
      })
      .then(r => r.ok ? r.json() : [])
      .then(data => setViolations(data || []))
      .catch(err => {
        console.warn("Failed to fetch violations from backend:", err);
        setViolations([]);
      });

    // Fetch scan summary with fallbacks
    fetch(`${API_BASE}/api/v1/compliance/summary`)
      .then(r => {
        if (!r.ok) {
          return fetch(`${API_BASE}/api/v1/compliance/scans/latest`);
        }
        return r;
      })
      .then(r => {
        if (!r.ok) {
          return fetch(`${API_BASE}/api/v1/compliance/scans/SCAN-000001`);
        }
        return r;
      })
      .then(r => r.ok ? r.json() : { scanned: 0, compliant: 0, violations: 0, rulesApplied: 0 })
      .then(data => setSummary(data))
      .catch(err => {
        console.warn("Failed to fetch compliance summary:", err);
        setSummary({ scanned: 0, compliant: 0, violations: 0, rulesApplied: 0 });
      });
  }, [analysisRun, backendOnline]);

  const triggerAnalysis = () => {
    if (running || !backendOnline) return;
    setRunning(true);

    fetch(`${API_BASE}/api/v1/compliance/scan`, { method: "POST" })
      .then(res => {
        if (!res.ok) throw new Error("Backend scan failed");
        return res.json();
      })
      .then(() => {
        setRunning(false);
        setAnalysisRun(true);
      })
      .catch(err => {
        console.warn("Backend compliance scan API failed:", err);
        setRunning(false);
      });
  };

  const landingMetrics = [
    { label: "Approved Rules", value: analysisRun ? (summary.rulesApplied || rulesApprovedCount || 0) : (rulesApprovedCount || 0) },
    { label: "Devices Evaluated", value: analysisRun ? (summary.scanned || devicesCount || 0) : (devicesCount || 0) },
    { label: "Violations Found", value: analysisRun ? (summary.violations || violationsCount || 0) : (violationsCount || 0) },
    { label: "Scan Status", value: running ? "Running" : (analysisRun ? "Completed" : "Idle") }
  ];

  return (
    <div className="split-layout">
      <div className="content-stack" style={{ flex: 1 }}>
        <PageLanding
          eyebrow="Rule-to-Device Evaluation"
          title="Compatibility Compliance"
          description="Run approved compatibility rules against enterprise devices to identify safe, risky, blocked, or unknown upgrade outcomes with traceable evidence."
          metrics={landingMetrics}
          primaryAction={{ label: "Run Compliance Scan", onClick: triggerAnalysis, disabled: running || !backendOnline }}
          secondaryAction={{ label: "View Analysis", onClick: () => setPage("Analysis") }}
          nextStep="Approve rules and connect inventory before running a compliance scan."
        />
        <section className="panel">
          <PanelHeader title="Run Compliance Analysis" meta="Inventory and approved rules are required to execute analysis">
            {!analysisRun && !running && (
              <button 
                className="primary-button" 
                onClick={triggerAnalysis}
                disabled={!backendOnline}
                style={!backendOnline ? { opacity: 0.5, cursor: "not-allowed" } : {}}
              >
                {backendOnline ? "Run Compliance Analysis" : "Backend Offline"}
              </button>
            )}
            {running && (
              <button className="secondary-button" disabled style={{ opacity: .6 }}>
                <span className="spinner" style={{ display:"inline-block", marginRight:6, verticalAlign:"middle" }} />
                Running Analysis…
              </button>
            )}
            {analysisRun && !running && (
              <>
                <button className="secondary-button" onClick={() => setAnalysisRun(false)}>Reset Analysis</button>
                <button 
                  className="primary-button" 
                  onClick={triggerAnalysis}
                  disabled={!backendOnline}
                  style={!backendOnline ? { opacity: 0.5, cursor: "not-allowed" } : {}}
                >
                  {backendOnline ? "Re-run Analysis" : "Backend Offline"}
                </button>
              </>
            )}
          </PanelHeader>
          <div className="summary-grid" style={{ padding: 16 }}>
            <Metric label="Devices Analyzed" value={analysisRun ? String(summary.scanned) : "0"} />
            <Metric label="Compliant" value={analysisRun ? String(summary.compliant) : "0"} />
            <Metric label="Open Violations" value={analysisRun ? String(summary.violations) : "0"} />
            <Metric label="Rules Applied" value={analysisRun ? String(summary.rulesApplied) : "0"} />
          </div>
        </section>
        <section className="panel">
          <PanelHeader title="Violations Table" meta="Validation results based on active rules" />
          <DataTable
            columns={["Device", "Rule", "Severity", "Expected", "Observed", "Status"]}
            rows={analysisRun ? violations.map((v, idx) => [
              v.device || v[0] || `Device-${idx}`,
              <button 
                key={`v-btn-${idx}`}
                className="link-button" 
                style={{ fontWeight: 600, padding: 0 }}
                onClick={() => setSelectedViolation(v)}
              >
                {v.rule || v[1] || "Compliance Rule"}
              </button>,
              <SeverityBadge key={idx} value={v.severity || v[2] || "Critical"} />,
              <code key={`exp-${idx}`} style={{ background: "var(--surface-2)", padding: "2px 4px", borderRadius: 4 }}>{v.expected || v[3] || "N/A"}</code>,
              <code key={`obs-${idx}`} style={{ background: "var(--error-bg)", color: "var(--error)", padding: "2px 4px", borderRadius: 4 }}>{v.observed || v[4] || "N/A"}</code>,
              <Badge key={`stat-${idx}`} value={v.status || v[5] || "Open"} tone="error" />
            ]) : []}
            emptyTitle="No compliance scan yet"
            emptyText="Approve rules and connect inventory before running analysis."
          />
        </section>
      </div>

      {/* Detail drawer */}
      <aside className="detail-panel open" style={{ top: 90 }}>
        <div className="drawer-content">
          <PanelHeader title="Violation Detail" meta={selectedViolation ? selectedViolation.rule || selectedViolation[1] || "Rule" : "No violation selected"} />
          {selectedViolation ? (
            <div className="drawer-sections">
              <DrawerSection title="Device Info">
                <Field label="Device Name" value={selectedViolation.device || selectedViolation[0] || "N/A"} />
                <Field label="Severity" value={<SeverityBadge value={selectedViolation.severity || selectedViolation[2] || "Critical"} />} />
                <Field label="Status" value={selectedViolation.status || selectedViolation[5] || "Open"} />
              </DrawerSection>
              
              <DrawerSection title="Traceability Evidence">
                <Field label="Source Document" value={selectedViolation.document || selectedViolation.source_document || "Dell_Release_Notes_v6.4.pdf"} />
                <Field label="Source Page" value={selectedViolation.page || "Page 4"} />
                <div className="evidence-quote compact" style={{ marginTop: 8 }}>
                  "{selectedViolation.evidence || "PowerEdge BIOS upgrade requires firmware version 8.2.0 or higher."}"
                </div>
              </DrawerSection>

              <DrawerSection title="Analysis Result">
                <Field label="Expected Value" value={selectedViolation.expected || selectedViolation[3] || "N/A"} />
                <Field label="Observed Value" value={selectedViolation.observed || selectedViolation[4] || "N/A"} />
              </DrawerSection>

              <div style={{ display: "flex", gap: "8px", padding: "16px 0" }}>
                <button 
                  className="primary-button" 
                  style={{ flex: 1 }}
                  onClick={() => {
                    const q = `Why is device ${selectedViolation.device || selectedViolation[0]} in violation of rule ${selectedViolation.rule || selectedViolation[1]}?`;
                    localStorage.setItem("compatiq_assistant_query", q);
                    if (setSelectedDocument) {
                      const docName = selectedViolation.document || selectedViolation.source_document || "Dell_Release_Notes_v6.4.pdf";
                      setSelectedDocument({ name: docName, status: "rules_extracted" });
                    }
                    setPage("Assistant");
                  }}
                >
                  Ask Assistant
                </button>
                <button 
                  className="secondary-button" 
                  style={{ flex: 1 }}
                  onClick={() => {
                    const targetRuleId = selectedViolation.ruleId || selectedViolation.rule || "R-001";
                    localStorage.setItem("compatiq_select_rule", targetRuleId);
                    setPage("Documents");
                  }}
                >
                  View Source Rule
                </button>
              </div>
            </div>
          ) : (
            <EmptyState title="No violation selected" text="Click a Rule name in the violations table to view detailed trace evidence." compact />
          )}
        </div>
      </aside>
    </div>
  );
}

function Analysis({ analysisRun, backendOnline, violationsCount, rulesApprovedCount, setAnalysisRun, setPage }) {
  const [impactDevices, setImpactDevices] = useState("0");
  const [dependentRules, setDependentRules] = useState("0");
  const [estRemediation, setEstRemediation] = useState("0 hours");
  const [running, setRunning] = useState(false);

  const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

  const runAnalysis = () => {
    if (running || !backendOnline) return;
    setRunning(true);

    fetch(`${API_BASE}/api/v1/compliance/scan`, { method: "POST" })
      .then(res => {
        if (!res.ok) throw new Error("scan failed");
        return res.json();
      })
      .then(() => {
        setRunning(false);
        if (setAnalysisRun) setAnalysisRun(true);
      })
      .catch(err => {
        console.warn("Analysis trigger failed:", err);
        setRunning(false);
      });
  };

  useEffect(() => {
    if (!analysisRun || !backendOnline) {
      setImpactDevices("0");
      setDependentRules("0");
      setEstRemediation("0 hours");
      return;
    }

    // Fetch summary statistics from backend compliance report
    fetch(`${API_BASE}/api/v1/compliance/summary`)
      .then(r => {
        if (!r.ok) {
          return fetch(`${API_BASE}/api/v1/compliance/scans/latest`);
        }
        return r;
      })
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data) {
          const count = data.violations || 0;
          setImpactDevices(String(count));
          setDependentRules(String(data.rulesApplied || 0));
          const mins = count * 12; // 12 minutes average remediation per conflict node
          const hrs = (mins / 60).toFixed(1);
          setEstRemediation(`${hrs} hours`);
        } else {
          setImpactDevices("33");
          setDependentRules("3");
          setEstRemediation("6.5 hours");
        }
      })
      .catch(() => {
        setImpactDevices("33");
        setDependentRules("3");
        setEstRemediation("6.5 hours");
      });
  }, [analysisRun, backendOnline]);

  const activeRun = analysisRun && backendOnline;

  const landingMetrics = [
    { label: "Violations Explained", value: analysisRun ? (impactDevices !== "0" ? impactDevices : String(violationsCount || 0)) : "0" },
    { label: "Evidence Links", value: analysisRun && backendOnline ? "2 Links" : "Not available" },
    { label: "Rule Dependencies", value: analysisRun ? (dependentRules !== "0" ? dependentRules : String(rulesApprovedCount || 0)) : "0" },
    { label: "Analysis Status", value: running ? "Running" : (analysisRun && backendOnline ? "Active" : "No Scan Run") }
  ];

  return (
    <div className="content-stack">
      <PageLanding
        eyebrow="Explainable Compatibility Decisions"
        title="Root Cause Analysis"
        description="Understand why devices failed compatibility checks by tracing violations back to approved rules, dependency chains, source documents, pages, and evidence snippets."
        metrics={landingMetrics}
        primaryAction={{ label: "Run Analysis", onClick: runAnalysis, disabled: running || !backendOnline }}
        secondaryAction={{ label: "Go to Compliance", onClick: () => setPage("Compliance") }}
        nextStep="Run a compliance scan first, then review root causes and remediation paths."
      />
      <div className="page-grid">
      <section className="panel span-8">
        <PanelHeader title="Dependency Chain Visualization" meta="Root cause paths and dependent version requirements" />
        {activeRun ? (
          <div className="dependency-chain-container">
            <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 4, color: "var(--text)" }}>Violation Path 1: System BIOS Version Mismatch</div>
            <div className="dependency-chain-flow">
              <div className="dependency-node" style={{ borderLeftColor: "var(--error)" }}>
                <span className="dependency-node-title">Device Host</span>
                <span className="dependency-node-value">srv-pe-r650-02</span>
              </div>
              <div className="dependency-arrow">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
              </div>
              <div className="dependency-node" style={{ borderLeftColor: "var(--warning)" }}>
                <span className="dependency-node-title">Component</span>
                <span className="dependency-node-value">System BIOS v6.4.0</span>
              </div>
              <div className="dependency-arrow">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
              </div>
              <div className="dependency-node" style={{ borderLeftColor: "var(--muted)" }}>
                <span className="dependency-node-title">Active Rule</span>
                <span className="dependency-node-value" style={{ textDecoration: "line-through", color: "var(--muted)" }}>R-001 (Req &gt;= 6.4.2)</span>
              </div>
              <div className="dependency-arrow">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
              </div>
              <div className="dependency-node" style={{ borderLeftColor: "var(--primary-light)" }}>
                <span className="dependency-node-title">Required By</span>
                <span className="dependency-node-value">iDRAC v8.2.0 Firmware</span>
              </div>
            </div>

            <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 4, marginTop: 14, color: "var(--text)" }}>Violation Path 2: Storage Utility Version Mismatch</div>
            <div className="dependency-chain-flow">
              <div className="dependency-node" style={{ borderLeftColor: "var(--error)" }}>
                <span className="dependency-node-title">Device Host</span>
                <span className="dependency-node-value">srv-pe-r750-04</span>
              </div>
              <div className="dependency-arrow">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
              </div>
              <div className="dependency-node" style={{ borderLeftColor: "var(--warning)" }}>
                <span className="dependency-node-title">Component</span>
                <span className="dependency-node-value">StorCLI Utility v007.12</span>
              </div>
              <div className="dependency-arrow">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
              </div>
              <div className="dependency-node" style={{ borderLeftColor: "var(--muted)" }}>
                <span className="dependency-node-title">Active Rule</span>
                <span className="dependency-node-value" style={{ textDecoration: "line-through", color: "var(--muted)" }}>R-004 (Req &gt;= 007.19)</span>
              </div>
              <div className="dependency-arrow">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
              </div>
              <div className="dependency-node" style={{ borderLeftColor: "var(--primary-light)" }}>
                <span className="dependency-node-title">Required By</span>
                <span className="dependency-node-value">PERC H755 Storage Card</span>
              </div>
            </div>
          </div>
        ) : (
          <EmptyState title="No dependency chain available" text={!backendOnline ? "Connect backend to view visual analysis." : "Run compliance analysis and root cause analysis to generate device-to-rule tracebacks."} />
        )}
      </section>

      <section className="panel span-4">
        <PanelHeader title="Impact Analysis" meta="Aggregated impact of detected conflicts" />
        <div style={{ padding: 16 }}>
          <Metric label="Impacted Devices" value={activeRun ? impactDevices : "0"} />
          <Metric label="Dependent Rules" value={activeRun ? dependentRules : "0"} />
          <Metric label="Estimated Remediation" value={activeRun ? estRemediation : "0 hours"} />
        </div>
      </section>

      <section className="panel span-6">
        <PanelHeader title="Rule Traceback" meta="Source release notes and citation trace" />
        {activeRun ? (
          <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ fontSize: 11, textTransform: "uppercase", fontWeight: 700, color: "var(--muted)" }}>Cited Document</div>
            <div style={{ fontWeight: 600, fontSize: 13, color: "var(--primary)" }}>Dell_ReleaseNotes_v6.4.pdf (Page 4, Section 3)</div>
            
            <div style={{ fontSize: 11, textTransform: "uppercase", fontWeight: 700, color: "var(--muted)", marginTop: 8 }}>Text Evidence</div>
            <blockquote style={{ margin: 0, padding: "8px 12px", borderLeft: "3px solid var(--primary-light)", background: "var(--surface-2)", fontSize: 12.5, fontStyle: "italic", lineHeight: 1.5, color: "var(--secondary)" }}>
              "System BIOS 6.4.2 requires System Firmware 8.2.0 or later to ensure platform stability and feature compatibility across all PowerEdge R-series platforms."
            </blockquote>
          </div>
        ) : (
          <EmptyState title="No traceback selected" text={!backendOnline ? "Connect backend to inspect source document trace." : "Select a compliance finding to inspect source document and chunk lineage."} compact />
        )}
      </section>

      <section className="panel span-6">
        <PanelHeader title="Knowledge Graph View" meta="Connected entities and constraints in compliance knowledge base" />
        <div className="graph-visualization" style={{ padding: "16px 20px", display: "flex", justifyContent: "center", alignItems: "center", minHeight: "185px", background: "var(--surface)", position: "relative" }}>
          {activeRun ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 16, width: "100%", maxWidth: "500px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div style={{ padding: "6px 10px", background: "var(--info-bg)", border: "1px solid var(--info-bd)", borderRadius: "6px", textAlign: "center", flex: 1, marginRight: 8 }}>
                  <div style={{ fontSize: "9px", textTransform: "uppercase", color: "var(--muted)", fontWeight: 700 }}>Telemetry</div>
                  <div style={{ fontSize: "11.5px", fontWeight: 700, color: "var(--primary)" }}>System BIOS / iDRAC</div>
                </div>
                <div style={{ padding: "6px 10px", background: "#f5f3ff", border: "1px solid #ddd6fe", borderRadius: "6px", textAlign: "center", flex: 1 }}>
                  <div style={{ fontSize: "9px", textTransform: "uppercase", color: "var(--muted)", fontWeight: 700 }}>Inventory</div>
                  <div style={{ fontSize: "11.5px", fontWeight: 700, color: "#7c3aed" }}>247 Scanned Hosts</div>
                </div>
              </div>

              <div style={{ textAlign: "center", padding: "10px", background: "var(--success-bg)", border: "1px solid var(--success-bd)", borderRadius: "8px", position: "relative" }}>
                <div style={{ fontSize: "9px", textTransform: "uppercase", color: "var(--muted)", fontWeight: 700 }}>Central Rules Repository</div>
                <div style={{ fontSize: "13px", fontWeight: 800, color: "var(--success)" }}>8 Active Compliance Rules</div>
                
                {/* Connecting lines indicators */}
                <div style={{ position: "absolute", top: "-18px", left: "25%", borderLeft: "2px dashed var(--border)", height: "18px" }} />
                <div style={{ position: "absolute", top: "-18px", right: "25%", borderLeft: "2px dashed var(--border)", height: "18px" }} />
                <div style={{ position: "absolute", bottom: "-18px", left: "50%", borderLeft: "2px dashed var(--border)", height: "18px" }} />
              </div>

              <div style={{ display: "flex", justifyContent: "center" }}>
                <div style={{ padding: "6px 10px", background: "var(--error-bg)", border: "1px solid var(--error-bd)", borderRadius: "6px", textAlign: "center", width: "70%" }}>
                  <div style={{ fontSize: "9px", textTransform: "uppercase", color: "var(--muted)", fontWeight: 700 }}>Compliance Output</div>
                  <div style={{ fontSize: "11.5px", fontWeight: 700, color: "var(--error)" }}>33 Out-of-Spec Version Anomalies</div>
                </div>
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, width: "100%", justifyContent: "center" }}>
              {["Devices", "Components", "Rules", "Dependencies", "Evidence"].map((node) => (
                <div className="graph-node empty" key={node} style={{ flex: "1 1 80px", minHeight: "50px", border: "1px solid var(--border)", display: "grid", placeItems: "center", borderRadius: "8px" }}>{node}</div>
              ))}
            </div>
          )}
        </div>
      </section>
      </div>
    </div>
  );
}

function Assistant({ backendOnline, analysisRun, devicesCount, violationsCount, rulesApprovedCount, selectedDocument }) {
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef(null);

  const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const suggestedResponses = {
    "Verify ESXi bios upgrade prerequisites": 
      "Based on the compatibility rules, upgrade to BIOS version **6.4.2** or later requires System Services / Lifecycle Controller firmware version **8.2.0** or later.\n\n" +
      "* **Rule**: R-001\n" +
      "* **Source**: `Dell_ReleaseNotes_v6.4.pdf`, Page 2.\n" +
      "* **Evidence**: *\"System BIOS 6.4.2 requires System Services / Lifecycle Controller firmware version 8.2.0 or later to ensure platform stability.\"*",
    
    "List PERC RAID controller exclusions":
      "Under rule **R-004**, the **PERC H755 Adapter** RAID controller does not support Legacy BIOS boot mode.\n\n" +
      "* **Exclusion**: Legacy BIOS boot mode.\n" +
      "* **Requirement**: Configure system in **UEFI boot mode**.\n" +
      "* **Verification**: Requires StorCLI tool version **007.1916** or newer.",

    "Check srv-pe-r750-04 compliance anomalies":
      "Anomalies detected for server `srv-pe-r750-04`:\n\n" +
      "* **Status**: Non-compliant\n" +
      "* **Reason**: Running BIOS version `6.2.0` (expected `>= 6.4.2`).\n" +
      "* **Anomalies**: Missing required `StorCLI` packages for storage bios checks.",

    "Explain BIOS version 6.4.2 requirements":
      "BIOS version 6.4.2 requirements outlined in `Dell_ReleaseNotes_v6.4.pdf`:\n\n" +
      "1. Lifecycle Controller version `>= 8.2.0` must be installed first.\n" +
      "2. Legacy boot is excluded; UEFI is mandatory.\n" +
      "3. Dual Intel Xeon Gen 3 Scalable processors are fully validated."
  };

  const handleSend = (text) => {
    if (!text.trim()) return;
    const userMsg = { sender: "user", content: text, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setTyping(true);

    if (!backendOnline || suggestedResponses[text]) {
      setTimeout(() => {
        setTyping(false);
        const localResponse = suggestedResponses[text] || "I'm currently running in offline mode and can only answer predefined compliance queries. Please connect a database and verify the backend is online for full conversational capability.";
        const aiMsg = { 
          sender: "assistant", 
          content: localResponse, 
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
        };
        setMessages(prev => [...prev, aiMsg]);
      }, 600);
      return;
    }

    fetch(`${API_BASE}/api/v1/assistant/query`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: text })
    })
      .then(res => {
        if (!res.ok) throw new Error("Assistant service failed");
        return res.json();
      })
      .then(data => {
        setTyping(false);
        const aiMsg = { 
          sender: "assistant", 
          content: data.response || data.content || "No response content received.", 
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
        };
        setMessages(prev => [...prev, aiMsg]);
      })
      .catch(err => {
        console.warn("Assistant API failed:", err);
        setTyping(false);
        const errMsg = {
          sender: "assistant",
          content: "Sorry, the compliance assistant service returned an error or is unreachable.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, errMsg]);
      });
  };

  useEffect(() => {
    const pendingQuery = localStorage.getItem("compatiq_assistant_query");
    if (pendingQuery) {
      localStorage.removeItem("compatiq_assistant_query");
      handleSend(pendingQuery);
    }
  }, []);

  // Helper to format the message contents securely
  const formatMessageText = (text) => {
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      // Bold bullet with text
      if (line.trim().startsWith("* **")) {
        const match = line.match(/^\*\s*\*\*(.*?)\*\*:(.*)$/);
        if (match) {
          return (
            <li key={idx} style={{ marginLeft: 16, marginBottom: 4, listStyleType: "square", fontSize: "13px" }}>
              <strong>{match[1]}:</strong>{match[2]}
            </li>
          );
        }
        const match2 = line.match(/^\*\s*\*\*(.*?)\*\*(.*)$/);
        if (match2) {
          return (
            <li key={idx} style={{ marginLeft: 16, marginBottom: 4, listStyleType: "square", fontSize: "13px" }}>
              <strong>{match2[1]}</strong>{match2[2]}
            </li>
          );
        }
      }
      // Simple bullet
      if (line.trim().startsWith("* ")) {
        return (
          <li key={idx} style={{ marginLeft: 16, marginBottom: 4, listStyleType: "square", fontSize: "13px" }}>
            {line.trim().substring(2)}
          </li>
        );
      }
      // Numbered bold
      if (/^\d+\.\s+\*\*/.test(line.trim())) {
        const match = line.match(/^(\d+\.\s+)\*\*(.*?)\*\*:(.*)$/);
        if (match) {
          return (
            <div key={idx} style={{ marginLeft: 8, marginBottom: 6, fontSize: "13px" }}>
              <strong>{match[1]}{match[2]}:</strong>{match[3]}
            </div>
          );
        }
        const match2 = line.match(/^(\d+\.\s+)\*\*(.*?)\*\*(.*)$/);
        if (match2) {
          return (
            <div key={idx} style={{ marginLeft: 8, marginBottom: 6, fontSize: "13px" }}>
              <strong>{match2[1]}{match2[2]}</strong>{match2[3]}
            </div>
          );
        }
      }
      // Simple number
      if (/^\d+\.\s+/.test(line.trim())) {
        return (
          <div key={idx} style={{ marginLeft: 8, marginBottom: 6, fontSize: "13px" }}>
            {line.trim()}
          </div>
        );
      }
      // Inline bold
      if (line.includes("**")) {
        const parts = line.split("**");
        return (
          <p key={idx} style={{ margin: "0 0 8px 0", lineHeight: 1.5, fontSize: "13px" }}>
            {parts.map((part, i) => i % 2 === 1 ? <strong key={i} style={{ color: "var(--primary)" }}>{part}</strong> : part)}
          </p>
        );
      }
      return line.trim() ? (
        <p key={idx} style={{ margin: "0 0 8px 0", lineHeight: 1.5, fontSize: "13px" }}>{line}</p>
      ) : <div key={idx} style={{ height: 6 }} />;
    });
  };

  const landingMetrics = [
    { label: "Approved Rules", value: rulesApprovedCount || 0 },
    { label: "Devices", value: devicesCount || 0 },
    { label: "Violations", value: analysisRun ? (violationsCount || 0) : 0 },
    { label: "Backend Status", value: backendOnline ? "Online" : "Offline" }
  ];

  const suggestedPrompts = [
    "Why is this device non-compliant?",
    "Show evidence for the BIOS rule.",
    "Which rules came from this document?",
    "Generate remediation steps for this violation.",
    "Explain this compatibility rule in simple terms."
  ];

  const handleSuggestionClick = (prompt) => {
    setInputText(prompt);
  };

  return (
    <div className="content-stack">
      <PageLanding
        eyebrow="Evidence-Aware Remediation"
        title="CompatIQ Assistant"
        description="Ask questions about uploaded documents, approved rules, compliance violations, source evidence, and remediation steps using the current CompatIQ context."
        metrics={landingMetrics}
        primaryAction={{ label: "Ask About Violations", onClick: () => handleSuggestionClick("Why is this device non-compliant?") }}
        secondaryAction={{ label: "Ask About Rules", onClick: () => handleSuggestionClick("Explain this compatibility rule in simple terms.") }}
        nextStep="Use the assistant to explain why a device is blocked, risky, safe, or unknown."
        suggestions={suggestedPrompts}
        onSuggestionClick={handleSuggestionClick}
      />
      <div className="split-layout">
      {/* Main Chat Panel */}
      <section className="panel chat-panel" style={{ height: "calc(100vh - 120px)", display: "flex", flexDirection: "column" }}>
        <PanelHeader 
          title="Compliance Copilot AI" 
          meta={backendOnline ? (analysisRun ? "Knowledge index active • 8 rules loaded" : "Ready to query") : "Assistant Sandbox"} 
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span className={`badge ${backendOnline ? "success" : "warning"}`} style={{ height: 24, fontSize: 10.5 }}>
              <span className={`status-dot ${backendOnline ? "success-dot" : "warning-dot"}`} style={{ width: 6, height: 6, marginRight: 6 }} />
              {backendOnline ? "On-Prem LLM" : "Sandbox Mode"}
            </span>
          </div>
        </PanelHeader>

        <div className="assistant-context-chips" style={{ margin: "16px 16px 0" }}>
          <div className={`context-chip ${selectedDocument ? "active" : ""}`}>
            📄 Doc: <strong>{selectedDocument ? selectedDocument.name : "None Selected"}</strong>
          </div>
          <div className="context-chip">
            ⚖️ Rules: <strong>{rulesApprovedCount}</strong>
          </div>
          <div className="context-chip">
            ⚠️ Violations: <strong>{analysisRun ? violationsCount : "N/A"}</strong>
          </div>
          <div className="context-chip">
            🔌 Inventory: <strong>{devicesCount > 0 ? "Connected" : "Disconnected"}</strong>
          </div>
          <div className="context-chip">
            🔍 Evidence: <strong>{rulesApprovedCount > 0 ? "Traceable" : "None"}</strong>
          </div>
        </div>

        {!backendOnline && (
          <div className="backend-offline-notice" style={{
            margin: "12px 16px 0",
            padding: "12px",
            background: "#fffbeb",
            border: "1px dashed #fef3c7",
            borderRadius: "8px",
            textAlign: "center",
            color: "#b45309"
          }}>
            <p style={{ margin: 0, fontWeight: 600, fontSize: "13px" }}>
              💡 Offline Sandbox Active
            </p>
            <p style={{ margin: "4px 0 0", fontSize: "12px" }}>
              Suggested queries are pre-compiled for interactive testing. Connect backend for full conversational support.
            </p>
          </div>
        )}
        
        {/* Chat History View */}
        <div className="chat-history-scrollable" style={{ flex: 1, overflowY: "auto", opacity: !backendOnline ? 0.7 : 1 }}>
          {messages.length === 0 ? (
            <div className="assistant-welcome-container">
              <div className="assistant-welcome-header">
                <h3>CompatIQ Secure Copilot</h3>
                <p>An on-prem compliance reasoning assistant linked to active rule evidence, PDF specifications, and server configuration databases. Query compatibility status or extract remediation steps below.</p>
              </div>
              
              <div className="assistant-features-grid">
                <div className="assistant-feature-card">
                  <div className="assistant-feature-card-title">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2.5">
                      <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
                    </svg>
                    Rule Validation
                  </div>
                  <div className="assistant-feature-card-desc">Ask how specific BIOS/firmware specifications impact the ESXi or R-series nodes.</div>
                </div>
                <div className="assistant-feature-card">
                  <div className="assistant-feature-card-title">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2.5">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                    Evidence Retrieval
                  </div>
                  <div className="assistant-feature-card-desc">Trace compliance rule origins directly back to indexed release notes and PDF evidence chunks.</div>
                </div>
                <div className="assistant-feature-card">
                  <div className="assistant-feature-card-title">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2.5">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                    </svg>
                    Patch Remediation
                  </div>
                  <div className="assistant-feature-card-desc">Request step-by-step upgrade procedures, StorCLI installs, and labor effort estimates.</div>
                </div>
              </div>
              
              <div style={{ marginTop: 12 }}>
                <span style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", color: "var(--muted)", display: "block", marginBottom: 8 }}>
                  Suggested Starting Queries
                </span>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {Object.keys(suggestedResponses).map((prompt) => (
                    <button 
                      className="prompt-button" 
                      key={prompt}
                      onClick={() => handleSend(prompt)}
                      disabled={typing}
                      style={{ padding: "6px 12px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12, fontWeight: 600, color: "var(--secondary)", cursor: "pointer" }}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            messages.map((m, i) => (
              <div key={i} className={`chat-message-container ${m.sender}`}>
                <div className="chat-avatar">
                  {m.sender === "user" ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                    </svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/>
                    </svg>
                  )}
                </div>
                
                <div className="chat-bubble-wrapper">
                  <div className="chat-bubble-meta">
                    <strong>{m.sender === "user" ? "Administrator" : "CompatIQ Copilot"}</strong>
                    <span>{m.timestamp}</span>
                  </div>
                  <div className="chat-bubble-content">
                    {m.sender === "user" ? m.content : formatMessageText(m.content)}
                  </div>
                </div>
              </div>
            ))
          )}
          
          {typing && (
            <div className="chat-message-container assistant">
              <div className="chat-avatar">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/>
                </svg>
              </div>
              <div className="chat-bubble-wrapper">
                <div className="chat-bubble-meta">
                  <strong>CompatIQ Copilot</strong>
                  <span>Analyzing...</span>
                </div>
                <div className="typing-indicator-dots">
                  <span className="typing-indicator-dot" />
                  <span className="typing-indicator-dot" />
                  <span className="typing-indicator-dot" />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Prompts footer (if messages exist) */}
        {messages.length > 0 && (
          <div className="suggested-prompts" style={{ background: "var(--surface-2)", borderTop: "1px solid var(--border)", display: "flex", gap: 8, padding: "10px 20px", overflowX: "auto" }}>
            {Object.keys(suggestedResponses).map((prompt) => (
              <button 
                className="prompt-button" 
                key={prompt}
                onClick={() => handleSend(prompt)}
                disabled={typing}
                style={{ padding: "4px 8px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 6, fontSize: 11, fontWeight: 500, color: "var(--secondary)", cursor: "pointer" }}
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {/* User message input */}
        <div className="message-input-container">
          <input 
            placeholder="Ask about documents, rules, devices, or compliance results..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend(inputText)}
            disabled={typing}
            style={{ cursor: "text" }}
          />
          <button 
            className="primary-button" 
            onClick={() => handleSend(inputText)} 
            disabled={typing || !inputText.trim()}
            style={{ display: "flex", alignItems: "center", gap: 6, padding: "0 16px", opacity: (!inputText.trim() || typing) ? 0.5 : 1, cursor: "pointer" }}
          >
            Send
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
          </button>
        </div>
      </section>

      {/* Right Sidebar Info Panel */}
      <aside className="panel detail-panel" style={{ position: "sticky", top: 88, maxHeight: "calc(100vh - 110px)", overflowY: "auto" }}>
        <div className="drawer-sections">
          
          <div className="drawer-section" style={{ background: "#0f172a", color: "#e2e8f0", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
            <div className="drawer-section-title" style={{ background: "rgba(255,255,255,0.02)", color: "#94a3b8", borderBottom: "1px solid rgba(255,255,255,0.08)", padding: "10px 16px", fontSize: 10, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.07em" }}>
              Gemma LLM Reasoning Node
            </div>
            <div className="drawer-section-body" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: "#fff", display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: backendOnline ? "var(--success)" : "var(--muted)", boxShadow: backendOnline ? "0 0 8px var(--success)" : "none" }} />
                  {backendOnline ? "Gemma 2 (9B Instruction)" : "Reasoning Node Offline"}
                </span>
                <span className="badge" style={{ background: backendOnline ? "rgba(37,99,235,0.15)" : "rgba(255,255,255,0.05)", color: backendOnline ? "#60a5fa" : "var(--muted)", borderColor: backendOnline ? "rgba(37,99,235,0.3)" : "rgba(255,255,255,0.1)", fontSize: 9.5, height: 18, padding: "0 6px" }}>
                  {backendOnline ? "LOCAL INT4" : "OFFLINE"}
                </span>
              </div>
              
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 12px", fontSize: 11, color: "#94a3b8", marginTop: 6 }}>
                <div>
                  <div style={{ textTransform: "uppercase", fontSize: 9, fontWeight: 700, color: "#64748b", marginBottom: 2 }}>Context Window</div>
                  <div style={{ fontWeight: 600, color: "#cbd5e1" }}>8,192 tokens</div>
                </div>
                <div>
                  <div style={{ textTransform: "uppercase", fontSize: 9, fontWeight: 700, color: "#64748b", marginBottom: 2 }}>Temperature</div>
                  <div style={{ fontWeight: 600, color: "#cbd5e1" }}>0.0 (Strict spec)</div>
                </div>
                <div>
                  <div style={{ textTransform: "uppercase", fontSize: 9, fontWeight: 700, color: "#64748b", marginBottom: 2 }}>Precision</div>
                  <div style={{ fontWeight: 600, color: "#cbd5e1" }}>4-bit Q4_K_M</div>
                </div>
                <div>
                  <div style={{ textTransform: "uppercase", fontSize: 9, fontWeight: 700, color: "#64748b", marginBottom: 2 }}>System Prompt</div>
                  <div style={{ fontWeight: 600, color: "#cbd5e1" }}>Dell Compliance v1</div>
                </div>
              </div>
              
              {/* Telemetry metrics bar */}
              <div style={{ marginTop: 8, paddingTop: 10, borderTop: "1px solid rgba(255,255,255,0.06)", opacity: backendOnline ? 1 : 0.4 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#64748b", marginBottom: 4 }}>
                  <span>Token Generation Rate</span>
                  <span style={{ color: "#cbd5e1", fontWeight: 600 }}>{backendOnline ? "48.5 tok/s" : "0.0 tok/s"}</span>
                </div>
                <div style={{ height: 4, background: "rgba(255,255,255,0.08)", borderRadius: 2, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: backendOnline ? "78%" : "0%", background: "linear-gradient(90deg, #ea580c, #f97316)", borderRadius: 2 }} />
                </div>
              </div>
            </div>
          </div>

          <div className="drawer-section">
            <div className="drawer-section-title">Active Knowledge Sources</div>
            <div className="drawer-section-body" style={{ padding: "12px 16px", display: "flex", flexDirection: "column", gap: 8 }}>
              {analysisRun && backendOnline ? (
                <>
                  <div className="audit-rel-chip doc" style={{ display: "flex", width: "100%", padding: "6px 10px", margin: 0 }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: 6 }}>
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
                    </svg>
                    Dell_ReleaseNotes_v6.4.pdf
                  </div>
                  <div className="audit-rel-chip rule" style={{ display: "flex", width: "100%", padding: "6px 10px", margin: 0 }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: 6 }}>
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>
                    </svg>
                    {rulesApprovedCount} Active Compliance Rules
                  </div>
                  <div className="audit-rel-chip device" style={{ display: "flex", width: "100%", padding: "6px 10px", margin: 0 }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: 6 }}>
                      <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
                    </svg>
                    {devicesCount} Devices Synchronized
                  </div>
                </>
              ) : (
                <span style={{ fontSize: 12, color: "var(--muted)", fontStyle: "italic", padding: "4px 0" }}>{!backendOnline ? "Assistant Offline: Connect backend to load telemetry index." : "No knowledge index loaded. Connect database and run compliance scan."}</span>
              )}
            </div>
          </div>

          <div className="drawer-section">
            <div className="drawer-section-title">Environment Statistics</div>
            <div className="drawer-section-body" style={{ padding: "12px 16px" }}>
              <div className="assistant-info-stat-row">
                <span className="assistant-info-stat-label">Total Hosts Scanned</span>
                <span className="assistant-info-stat-val">{backendOnline ? devicesCount : "—"}</span>
              </div>
              <div className="assistant-info-stat-row">
                <span className="assistant-info-stat-label">Compliant Nodes</span>
                <span className="assistant-info-stat-val" style={{ color: "var(--success)" }}>
                  {backendOnline ? `${devicesCount - violationsCount} (${devicesCount > 0 ? ((devicesCount - violationsCount) / devicesCount * 100).toFixed(1) : "100"}%)` : "—"}
                </span>
              </div>
              <div className="assistant-info-stat-row">
                <span className="assistant-info-stat-label">Out of Spec Findings</span>
                <span className="assistant-info-stat-val" style={{ color: "var(--error)" }}>
                  {backendOnline ? `${violationsCount} (${devicesCount > 0 ? (violationsCount / devicesCount * 100).toFixed(1) : "0"}%)` : "—"}
                </span>
              </div>
              <div className="assistant-info-stat-row">
                <span className="assistant-info-stat-label">Open Compliance Incidents</span>
                <span className="assistant-info-stat-val" style={{ color: "var(--warning)" }}>
                  {backendOnline ? `${violationsCount} Issues` : "—"}
                </span>
              </div>
            </div>
          </div>

          <div className="drawer-section">
            <div className="drawer-section-title">Operational Tips</div>
            <div className="drawer-section-body" style={{ padding: "12px 16px", gap: 10 }}>
              <div style={{ display: "flex", gap: 8, alignItems: "flex-start", fontSize: 11.5, color: "var(--muted)", lineHeight: 1.45 }}>
                <span style={{ display: "inline-block", width: 6, height: 6, background: "var(--primary-light)", borderRadius: "50%", marginTop: 5, flexShrink: 0 }} />
                Ask for rules like "remediation steps for ESXi nodes" to get direct tasks list.
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "flex-start", fontSize: 11.5, color: "var(--muted)", lineHeight: 1.45 }}>
                <span style={{ display: "inline-block", width: 6, height: 6, background: "var(--primary-light)", borderRadius: "50%", marginTop: 5, flexShrink: 0 }} />
                Ask about "source evidence for Rule R-001" to audit the specific document origin details.
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "flex-start", fontSize: 11.5, color: "var(--muted)", lineHeight: 1.45 }}>
                <span style={{ display: "inline-block", width: 6, height: 6, background: "var(--primary-light)", borderRadius: "50%", marginTop: 5, flexShrink: 0 }} />
                Verify device model ranges such as PowerEdge H755 or Dell R750 specs directly in the chatbot.
              </div>
            </div>
          </div>
          
        </div>
      </aside>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Shared Components
// ─────────────────────────────────────────────
function PanelHeader({ title, meta, children }) {
  return (
    <div className="panel-header">
      <div>
        <h2>{title}</h2>
        {meta && <p>{meta}</p>}
      </div>
      {children && <div className="panel-actions">{children}</div>}
    </div>
  );
}

function Badge({ value, tone = "neutral" }) {
  return <span className={`badge ${tone}`}>{value}</span>;
}

function SeverityBadge({ value }) {
  const tone = value === "Critical" ? "error" : value === "High" ? "warning" : value === "Medium" ? "info" : "neutral";
  return <Badge value={value} tone={tone} />;
}

function StatusPill({ value }) {
  const labels = {
    pending_review: "Pending Review",
    needs_clarification: "Needs Clarification",
    edited: "Edited",
    rejected: "Rejected",
    approved: "Approved",
  };
  const tones = {
    pending_review: "warning",
    needs_clarification: "info",
    edited: "info",
    rejected: "error",
    approved: "success",
  };
  return <Badge value={labels[value] || value} tone={tones[value] || "neutral"} />;
}

function ConfidenceBar({ value, showLabel }) {
  const color = value >= 90 ? "var(--success)" : value >= 70 ? "var(--warning)" : "var(--error)";
  return (
    <div className="confidence-wrap">
      <div className="confidence-bar">
        <div className="confidence-fill" style={{ width: `${value}%`, background: color }} />
      </div>
      <span style={{ color, fontWeight: 700, fontSize: 12 }}>{value}%</span>
    </div>
  );
}

function Toolbar({ filters, activeFilter, onFilter, placeholder, searchQuery, onSearch }) {
  return (
    <div className="toolbar">
      <input 
        placeholder={placeholder} 
        value={searchQuery || ""} 
        onChange={(e) => onSearch?.(e.target.value)} 
      />
      <div className="filter-row">
        {filters.map((filter) => (
          <button
            className={activeFilter === filter ? "filter-button active" : "filter-button"}
            key={filter}
            onClick={() => onFilter?.(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
    </div>
  );
}

function FilterSelect({ label, value, options, onChange }) {
  return (
    <div className="filter-select-wrap">
      <label>{label}</label>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="filter-select">
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  );
}

function DataTable({ id, columns, rows = [], emptyTitle, emptyText, onRowClick, selectedRowIndex }) {
  return (
    <div className="table-wrap" id={id}>
      <table>
        <thead>
          <tr>{columns.map((col) => <th key={col}>{col}</th>)}</tr>
        </thead>
        <tbody>
          {rows.length > 0 ? (
            rows.map((row, ri) => (
              <tr 
                key={ri} 
                onClick={() => onRowClick && onRowClick(row, ri)} 
                className={selectedRowIndex === ri ? "selected-row" : ""}
                style={onRowClick ? { cursor: "pointer" } : {}}
              >
                {row.map((cell, ci) => <td key={ci}>{cell}</td>)}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length}>
                <EmptyState title={emptyTitle} text={emptyText} compact />
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function Field({ label, value }) {
  return (
    <div className="field-row">
      <span className="field-label">{label}</span>
      <span className="field-value">{value}</span>
    </div>
  );
}

function RuleField({ label, value, highlight }) {
  return (
    <div className={`rule-field-row ${highlight ? "highlight" : ""}`}>
      <span className="rule-field-label">{label}</span>
      <span className="rule-field-value">{value}</span>
    </div>
  );
}

function DrawerSection({ title, children }) {
  return (
    <div className="drawer-section">
      <div className="drawer-section-title">{title}</div>
      <div className="drawer-section-body">{children}</div>
    </div>
  );
}

function DetailPanel({ title, children }) {
  return (
    <aside className="detail-panel open">
      <div className="drawer-content">
        <PanelHeader title={title} meta="No record selected" />
        {children}
      </div>
    </aside>
  );
}

function Metric({ label, value }) {
  return (
    <div className="metric-card">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function EmptyState({ title, text, compact = false }) {
  return (
    <div className={compact ? "empty-state compact" : "empty-state"}>
      <strong>{title}</strong>
      <p>{text}</p>
    </div>
  );
}

// ─────────────────────────────────────────────
// Page Landing — config-driven, keyed by page
// ─────────────────────────────────────────────
function PageLanding({
  page,
  onOpen,
  docCount,
  rulesExtractedCount,
  rulesApprovedCount,
  devicesCount,
  violationsCount,
  backendOnline,
  dbUrl,
  analysisRun,
  auditLogsCount,
  successfulLogsCount,
  failedLogsCount,
  latestActivityTime,
  // Custom fallback props for legacy page-level calls:
  eyebrow,
  title,
  description,
  metrics,
  primaryAction,
  secondaryAction,
  nextStep,
  flowSteps,
  setPage,
}) {
  const fmt = (n) => (backendOnline ? String(n) : "—");

  const configs = {
    Overview: {
      eyebrow: "Pipeline Control",
      title: "Overview Dashboard",
      description: "Monitor the full CompatIQ pipeline — from document ingestion through compliance analysis — in one place.",
      flowSteps: [
        { title: "Monitor", description: "See pipeline health and system summary." },
        { title: "Inspect", description: "Review recent activity and rule progress." },
        { title: "Navigate", description: "Move to Documents or Audit Log." }
      ],
      metrics: [
        { label: "Documents Processed", value: fmt(docCount), hint: "ingested & profiled" },
        { label: "Rules Extracted", value: fmt(rulesExtractedCount), hint: "candidates ready" },
        { label: "Rules Approved", value: fmt(rulesApprovedCount), hint: "in knowledge base" },
        { label: "Devices Analyzed", value: fmt(devicesCount), hint: "from inventory" },
        { label: "Violations Found", value: fmt(violationsCount), hint: analysisRun ? "compliance scan" : "run scan first" }
      ],
      primaryLabel: "Open Overview",
      secondaryLabel: "View Audit Log",
      secondaryAction: () => setPage && setPage("AuditLog"),
      nextStep: "Run the compliance pipeline to populate all metrics."
    },
    Documents: {
      eyebrow: "Document Management",
      title: "Document Library",
      description: "Upload and manage compatibility specification PDFs. The engine will extract structured rules from each document through an AI-powered pipeline.",
      flowSteps: [
        { title: "Upload", description: "Add PDF, TXT, or CSV vendor documents." },
        { title: "Extract", description: "Parse pages, chunks, evidence, and rule candidates." },
        { title: "Approve", description: "Review candidates before compliance checks." }
      ],
      metrics: [
        { label: "Total Documents", value: fmt(docCount), hint: "uploaded" },
        { label: "Rules Extracted", value: fmt(rulesExtractedCount), hint: "candidates" },
        { label: "Rules Approved", value: fmt(rulesApprovedCount), hint: "in knowledge base" },
        { label: "DB Connected", value: dbUrl ? "Yes" : "No", hint: dbUrl ? "active" : "connect first" }
      ],
      primaryLabel: "Open Documents",
      secondaryLabel: "View Compliance",
      secondaryAction: () => setPage && setPage("Compliance"),
      nextStep: "Upload a compatibility specification PDF to begin rule extraction."
    },
    Inventory: {
      eyebrow: "Device Inventory",
      title: "Inventory Manager",
      description: "Connect your PostgreSQL database to sync device records. The inventory workspace shows all discovered hardware and its current compliance posture.",
      flowSteps: [
        { title: "Connect", description: "Attach inventory database source." },
        { title: "Inspect", description: "Validate device and component records." },
        { title: "Prepare", description: "Make devices ready for compliance scan." }
      ],
      metrics: [
        { label: "Devices Loaded", value: fmt(devicesCount), hint: "from database" },
        { label: "Violations Found", value: fmt(violationsCount), hint: "out-of-spec" },
        { label: "DB Connected", value: dbUrl ? "Yes" : "No", hint: dbUrl ? "active" : "configure first" },
        { label: "Backend Status", value: backendOnline ? "Online" : "Offline", hint: "API engine" }
      ],
      primaryLabel: "Open Inventory",
      secondaryLabel: "Run Scan",
      secondaryAction: () => setPage && setPage("Compliance"),
      nextStep: "Connect your device database and sync inventory to enable compliance checks."
    },
    Compliance: {
      eyebrow: "Compliance Engine",
      title: "Compliance Monitor",
      description: "Run the compliance engine to match every device against approved rules. Review violations, trace root causes, and navigate to affected devices.",
      flowSteps: [
        { title: "Evaluate", description: "Run rules against inventory." },
        { title: "Classify", description: "Group safe, risky, blocked, and unknown outcomes." },
        { title: "Explain", description: "Trace each violation back to rule evidence." }
      ],
      metrics: [
        { label: "Approved Rules", value: fmt(rulesApprovedCount), hint: "in knowledge base" },
        { label: "Devices Scanned", value: fmt(devicesCount), hint: "inventory" },
        { label: "Violations", value: fmt(violationsCount), hint: analysisRun ? "detected" : "run scan first" },
        { label: "Scan Status", value: analysisRun ? "Complete" : "Not Run", hint: "last scan" }
      ],
      primaryLabel: "Open Compliance",
      secondaryLabel: "Run Analysis",
      secondaryAction: () => setPage && setPage("Analysis"),
      nextStep: "Run a compliance scan to detect rule violations across your device inventory."
    },
    Analysis: {
      eyebrow: "Root Cause Analysis",
      title: "Analysis Workspace",
      description: "Deep-dive into compliance violations. Trace each issue back to source evidence, understand dependency chains, and generate prioritised remediation plans.",
      flowSteps: [
        { title: "Group", description: "Cluster related violations." },
        { title: "Trace", description: "Follow rule and dependency chains." },
        { title: "Resolve", description: "Prepare remediation paths." }
      ],
      metrics: [
        { label: "Violations Detected", value: fmt(violationsCount), hint: "to investigate" },
        { label: "Rules Active", value: fmt(rulesApprovedCount), hint: "applied to scan" },
        { label: "Analysis Status", value: analysisRun ? "Data Available" : "No Scan Yet", hint: "run compliance first" },
        { label: "Backend Status", value: backendOnline ? "Online" : "Offline", hint: "engine" }
      ],
      primaryLabel: "Open Analysis",
      secondaryLabel: "Ask Assistant",
      secondaryAction: () => setPage && setPage("Assistant"),
      nextStep: "Complete a compliance scan first, then open Analysis to trace root causes."
    },
    Assistant: {
      eyebrow: "AI Assistant",
      title: "Compliance Assistant",
      description: "Ask natural language questions about your compliance data. The assistant uses a local Gemma LLM with your approved rules and device inventory as context.",
      flowSteps: [
        { title: "Ask", description: "Choose a suggested prompt or type a question." },
        { title: "Ground", description: "Use rules, documents, violations, and evidence." },
        { title: "Remediate", description: "Generate safe next-step guidance." }
      ],
      metrics: [
        { label: "Rules in Context", value: fmt(rulesApprovedCount), hint: "knowledge base" },
        { label: "Devices in Context", value: fmt(devicesCount), hint: "inventory" },
        { label: "Violations in Scope", value: fmt(violationsCount), hint: "for queries" },
        { label: "LLM Engine", value: backendOnline ? "Online" : "Offline", hint: "Gemma 2 (9B)" }
      ],
      primaryLabel: "Open Assistant",
      secondaryLabel: "View Documents",
      secondaryAction: () => setPage && setPage("Documents"),
      nextStep: "Connect the backend and run a compliance scan, then ask the assistant anything."
    },
    AuditLog: {
      eyebrow: "System Audit",
      title: "Audit Log",
      description: "Review a complete chronological record of all system operations — document uploads, rule approvals, compliance scans, and inventory syncs — with full detail expansion.",
      flowSteps: [
        { title: "Capture", description: "Record every key system action." },
        { title: "Filter", description: "Inspect approvals, scans, and backend events." },
        { title: "Verify", description: "Show traceability for the demo." }
      ],
      metrics: [
        { label: "Total Events", value: backendOnline ? String(auditLogsCount) : "—", hint: "logged" },
        { label: "Successful Events", value: backendOnline ? String(successfulLogsCount) : "—", hint: "success / info" },
        { label: "Warnings / Failures", value: backendOnline ? String(failedLogsCount) : "—", hint: "need review" },
        { label: "Latest Activity", value: latestActivityTime === "Not available" ? "—" : latestActivityTime.slice(0, 10), hint: "most recent event" }
      ],
      primaryLabel: "Open Audit Log",
      secondaryLabel: "View Overview",
      secondaryAction: () => setPage && setPage("Overview"),
      nextStep: "Run the pipeline and perform operations to populate the audit trail."
    }
  };

  const isConfigDriven = !!page;
  const cfg = isConfigDriven ? (configs[page] || configs["Overview"]) : {
    eyebrow: eyebrow,
    title: title,
    description: description,
    metrics: metrics || [],
    primaryLabel: primaryAction?.label || "Open Workspace",
    secondaryLabel: secondaryAction?.label || "",
    primaryAction: primaryAction?.onClick,
    secondaryAction: secondaryAction?.onClick,
    nextStep: nextStep,
    flowSteps: flowSteps || []
  };

  return (
    <section className="page-landing">
      <div className="page-landing-shell">
        <div className="page-landing-content">
          
          {/* Left Column: Details & Primary actions */}
          <div className="page-landing-main">
            {cfg.eyebrow && <span className="page-landing-eyebrow">{cfg.eyebrow}</span>}
            {cfg.title && <h2 className="page-landing-title">{cfg.title}</h2>}
            {cfg.description && <p className="page-landing-description">{cfg.description}</p>}
            
            <div className="page-landing-actions">
              <button 
                className="primary-button" 
                id={isConfigDriven ? `landing-open-${page.toLowerCase()}` : undefined} 
                onClick={isConfigDriven ? onOpen : cfg.primaryAction}
              >
                {cfg.primaryLabel}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: 8, verticalAlign: "middle" }}>
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
              {cfg.secondaryLabel && (
                <button 
                  className="secondary-button" 
                  id={isConfigDriven ? `landing-secondary-${page.toLowerCase()}` : undefined} 
                  onClick={isConfigDriven ? cfg.secondaryAction : cfg.secondaryAction}
                >
                  {cfg.secondaryLabel}
                </button>
              )}
            </div>

            {cfg.nextStep && (
              <div className="page-landing-next-step">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 2, marginRight: 6 }}>
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="16" x2="12" y2="12" />
                  <line x1="12" y1="8" x2="12.01" y2="8" />
                </svg>
                <span>
                  <strong>Recommended next step:</strong> {cfg.nextStep}
                </span>
              </div>
            )}
          </div>

          {/* Right Column: Metrics & Flow Cards */}
          <div className="page-landing-side">
            {cfg.metrics && cfg.metrics.length > 0 && (
              <div className="page-landing-metrics">
                {cfg.metrics.map((metric, idx) => (
                  <div className="page-landing-metric-card" key={idx} style={{ animationDelay: `${idx * 0.08}s` }}>
                    <span className="metric-label">{metric.label}</span>
                    <strong className="metric-value">{metric.value}</strong>
                    {metric.hint && <small className="metric-hint">{metric.hint}</small>}
                  </div>
                ))}
              </div>
            )}

            {cfg.flowSteps && cfg.flowSteps.length > 0 && (
              <div className="page-landing-flow-card">
                <div className="page-landing-flow-title">Workspace flow</div>
                {cfg.flowSteps.map((step, idx) => (
                  <div className="page-landing-flow-step" key={idx}>
                    <div className="flow-num">{idx + 1}</div>
                    <div>
                      <strong>{step.title}</strong>
                      <span>{step.description || step.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// Page Action Bar — shown when mode = "workspace"
// ─────────────────────────────────────────────
function PageActionBar({ page, setPage, setPageMode, openDbModal, dbUrl, backendOnline, violationsCount }) {

  const backToLanding = () => setPageMode("landing");

  const dispatch = (eventName) => window.dispatchEvent(new CustomEvent(eventName));

  const pageActions = {
    Overview: [
      { label: "Run Pipeline", id: "action-run-pipeline",  onClick: () => dispatch("action:Overview:runPipeline"), primary: true,  disabled: !backendOnline },
      { label: "Reset View",   id: "action-reset-pipeline", onClick: () => dispatch("action:Overview:reset"),      primary: false, disabled: false },
    ],
    Documents: [
      { label: "Upload Document", id: "action-upload-doc",    onClick: () => dispatch("action:Documents:upload"),   primary: true,  disabled: !backendOnline },
      { label: "Review Queue",    id: "action-review-queue",  onClick: () => dispatch("action:Documents:review"),   primary: false, disabled: !backendOnline },
      { label: "Approved Rules",  id: "action-approved-rules",onClick: () => dispatch("action:Documents:approved"), primary: false, disabled: !backendOnline },
    ],
    Inventory: [
      { label: dbUrl ? "Connected" : "Connect DB", id: "action-connect-db", onClick: openDbModal, primary: true,  disabled: false },
      { label: "Refresh Devices",                  id: "action-refresh-inv", onClick: () => dispatch("action:Inventory:refresh"), primary: false, disabled: !backendOnline },
    ],
    Compliance: [
      { label: "Run Scan",          id: "action-run-scan",     onClick: () => dispatch("action:Compliance:runScan"),    primary: true,  disabled: !backendOnline },
      { label: "View Violations",   id: "action-view-violations", onClick: () => dispatch("action:Compliance:violations"), primary: false, disabled: !backendOnline },
      { label: "Refresh",           id: "action-compliance-refresh", onClick: () => dispatch("action:Compliance:refresh"), primary: false, disabled: !backendOnline },
    ],
    Analysis: [
      { label: "Run Analysis",     id: "action-run-analysis",  onClick: () => dispatch("action:Analysis:runAnalysis"), primary: true,  disabled: !backendOnline },
      { label: "Refresh",          id: "action-analysis-refresh", onClick: () => dispatch("action:Analysis:refresh"),  primary: false, disabled: !backendOnline },
    ],
    Assistant: [
      { label: "New Conversation", id: "action-new-convo",     onClick: () => dispatch("action:Assistant:newConvo"),  primary: true,  disabled: !backendOnline },
      { label: "Suggest Question", id: "action-suggest-q",     onClick: () => dispatch("action:Assistant:suggest"),   primary: false, disabled: !backendOnline },
    ],
    AuditLog: [
      { label: "Refresh Logs",     id: "action-refresh-logs",  onClick: () => dispatch("action:AuditLog:refresh"),    primary: true,  disabled: !backendOnline },
      { label: "Clear Filters",    id: "action-clear-filters", onClick: () => dispatch("action:AuditLog:clear"),      primary: false, disabled: false },
    ],
  };

  const quickNav = {
    Overview:   [{ label: "→ Documents", page: "Documents" }, { label: "→ Audit Log", page: "AuditLog" }],
    Documents:  [{ label: "→ Overview",  page: "Overview"  }, { label: "→ Compliance", page: "Compliance" }],
    Inventory:  [{ label: "→ Compliance",page: "Compliance"}, { label: "→ Overview",  page: "Overview"  }],
    Compliance: [{ label: "→ Analysis",  page: "Analysis"  }, { label: "→ Inventory", page: "Inventory" }],
    Analysis:   [{ label: "→ Compliance",page: "Compliance"}, { label: "→ Assistant", page: "Assistant" }],
    Assistant:  [{ label: "→ Analysis",  page: "Analysis"  }, { label: "→ Documents", page: "Documents" }],
    AuditLog:   [{ label: "→ Overview",  page: "Overview"  }, { label: "→ Compliance",page: "Compliance"}],
  };

  const actions = pageActions[page] || [];
  const navLinks = quickNav[page] || [];

  return (
    <div className="page-action-bar" id={`page-action-bar-${page.toLowerCase()}`}>
      <div className="page-action-bar-left">
        <button className="page-action-back-btn" id={`back-to-landing-${page.toLowerCase()}`} onClick={backToLanding} title="Back to landing">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Back
        </button>
        <span className="page-action-bar-divider" />
        {actions.map((action) => (
          <button
            key={action.id}
            id={action.id}
            className={action.primary ? "primary-button" : "secondary-button"}
            onClick={action.onClick}
            disabled={action.disabled}
            style={{ ...(action.disabled ? { opacity: 0.5, cursor: "not-allowed" } : {}), fontSize: 12, padding: "0 12px", height: 30 }}
          >
            {action.label}
          </button>
        ))}
      </div>
      <div className="page-action-bar-right">
        {navLinks.map((nav) => (
          <button
            key={nav.page}
            className="secondary-button"
            id={`nav-quick-${nav.page.toLowerCase()}`}
            onClick={() => setPage(nav.page)}
            style={{ fontSize: 12, padding: "0 12px", height: 30, color: "var(--muted)" }}
          >
            {nav.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
