import React, { useState, useEffect } from 'react';
import { SUITE, PLUGINS, MARQUEE_ITEMS, SYSTEM_STATS } from './data.js';
import BackgroundCanvas from './BackgroundCanvas.jsx';
import CustomCursor from './CustomCursor.jsx';
import BeamBox from './BeamBox.jsx';
import NoodleConnector from './NoodleConnector.jsx';

export default function App() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="app-container">
      <BackgroundCanvas />
      <CustomCursor />

      {/* Top Telemetry Navigation */}
      <nav className="top-nav">
        <a href="#" className="nav-brand" data-cursor="HOME">
          <span className="brand-dot" />
          <span>{SUITE.brand}</span>
        </a>

        <div className="nav-telemetry">
          <span className="telemetry-tag">
            <span className="status-indicator" />
            <span>[LATENCY: 0.0MS]</span>
          </span>
          <span className="telemetry-tag">[DSP: 64-BIT VST3]</span>
          <span className="telemetry-tag">[60 FPS ENGINE]</span>
        </div>

        <div className="nav-actions">
          <button className="icon-btn" onClick={toggleTheme} data-cursor="THEME">
            <span>{theme === 'dark' ? '☀️ LIGHT' : '🌙 DARK'}</span>
          </button>
        </div>
      </nav>

      {/* Expressive Hero Section */}
      <header className="hero-section">
        <div className="hero-meta-bar">
          <span className="hero-tag">[SYSTEM OVERVIEW]</span>
          <span className="telemetry-tag" style={{ color: 'var(--text-tertiary)' }}>
            VERSION {SUITE.version}
          </span>
        </div>

        <h1 className="hero-title">
          <span className="text-mask-word">
            <span>SUONARE</span>
          </span>{' '}
          <span className="text-mask-word">
            <span>AUDIO</span>
          </span>{' '}
          <span className="text-mask-word">
            <span>PLUGINS</span>
          </span>
        </h1>

        <p className="hero-subtitle">{SUITE.tagline}</p>

        <div className="hero-cta-group">
          <BeamBox accent="#E8622F">
            <a href="#plugins" className="btn-primary" data-cursor="EXPLORE">
              <span>EXPLORE PLUGINS →</span>
            </a>
          </BeamBox>

          <a href="downloads/KOROBELA-v1-Windows.zip" className="btn-secondary" data-cursor="DOWNLOAD">
            <span>DOWNLOAD SUITE (FREE VST3)</span>
          </a>
        </div>
      </header>

      {/* Infinite Marquee Ticker */}
      <div className="marquee-container">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={idx} className="marquee-item">
              <span>{item}</span>
              <span className="marquee-delimeter">◆</span>
            </div>
          ))}
        </div>
      </div>

      {/* System Stats HUD Row */}
      <div className="stats-grid">
        {SYSTEM_STATS.map((s, idx) => (
          <div key={idx} className="stat-card">
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.value}</div>
          </div>
        ))}
      </div>

      {/* Main Plugin Suite Cards Section */}
      <section id="plugins" className="plugins-section">
        <div className="section-header">
          <div>
            <div className="section-tag">[PRODUCT SUITE]</div>
            <h2 className="section-title">DSP PROCESSORS</h2>
          </div>
        </div>

        {PLUGINS.map((plugin) => (
          <BeamBox
            key={plugin.id}
            accent={plugin.accent}
            className="plugin-card-large"
            style={{ '--acc-color': plugin.accent }}
          >
            {/* Left Image Showcase */}
            <div className="plugin-image-wrap">
              <div className="hud-ring" style={{ '--acc-color': plugin.accent }} />
              <img src={plugin.shot} alt={plugin.name + ' UI'} loading="lazy" />
            </div>

            {/* Right Information & Specifications */}
            <div className="plugin-info-content">
              <div className="plugin-header">
                <span className="plugin-cat" style={{ '--acc-color': plugin.accent }}>
                  {plugin.category}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-tertiary)' }}>
                  ID: {plugin.id}
                </span>
              </div>

              <h3 className="plugin-name">{plugin.name}</h3>
              <div className="plugin-tagline">{plugin.tag}</div>
              <p className="plugin-desc">{plugin.desc}</p>

              {/* Specs Matrix */}
              <div className="specs-grid">
                {plugin.specs.map((spec, sIdx) => (
                  <div key={sIdx} className="spec-item">
                    <div className="spec-lbl">{spec.label}</div>
                    <div className="spec-val">{spec.value}</div>
                  </div>
                ))}
              </div>

              {/* Download Action */}
              <div className="plugin-actions">
                {plugin.status === 'available' ? (
                  <a
                    className="btn-primary"
                    style={{ background: plugin.accent, color: '#000' }}
                    href={plugin.download}
                    data-cursor="DOWNLOAD"
                  >
                    <span>DOWNLOAD VST3 PROCESSOR</span>
                  </a>
                ) : (
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      color: 'var(--text-tertiary)',
                      border: '1px solid var(--border-color)',
                      padding: '14px 24px',
                      width: '100%',
                      textAlign: 'center',
                      display: 'block',
                    }}
                  >
                    STATUS: DEVELOPMENT IN PROGRESS
                  </span>
                )}
              </div>

              {/* Noodle Feature Connection Animation */}
              <NoodleConnector noodles={plugin.noodles} accent={plugin.accent} />
            </div>
          </BeamBox>
        ))}
      </section>

      {/* Interactive Showcase Grid */}
      <section className="showcase-section">
        <div className="section-header">
          <div>
            <div className="section-tag">[SYSTEM ARCHITECTURE]</div>
            <h2 className="section-title">SUITE MAP</h2>
          </div>
        </div>

        <div className="showcase-grid">
          {PLUGINS.map((p) => (
            <BeamBox key={p.id} accent={p.accent}>
              <a href={`#${p.id}`} className="sc-card" data-cursor="VIEW">
                <div>
                  <div className="sc-id">SUONARE // {p.id}</div>
                  <div className="sc-name">{p.name}</div>
                  <div className="sc-tag">{p.tag}</div>
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    color: p.accent,
                    marginTop: '20px',
                  }}
                >
                  [INSPECT SPECS →]
                </div>
              </a>
            </BeamBox>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-section">
        <div>
          <div className="footer-brand">{SUITE.brand} {SUITE.subtitle}</div>
          <div>Engineered by {SUITE.author} · Industrial DSP Architecture</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div>© 2026 Moses Mawela. All Rights Reserved.</div>
          <div style={{ color: 'var(--text-tertiary)', fontSize: '10px' }}>
            [BUILD: 2026.07.22_RELEASE_PRO]
          </div>
        </div>
      </footer>
    </div>
  );
}
