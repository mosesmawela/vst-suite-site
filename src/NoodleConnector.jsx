import React from 'react';

export default function NoodleConnector({ noodles = [], accent = '#3B82F6' }) {
  return (
    <div className="noodle-container">
      <div className="noodle-header">
        <span className="noodle-tag">[SIGNAL PATH]</span>
        <span className="noodle-title">DSP FEATURE → OUTCOME MAPPING</span>
      </div>

      <div className="noodle-items">
        {noodles.map((n, i) => (
          <div key={i} className="noodle-row" style={{ '--noodle-acc': accent }}>
            <div className="noodle-node feature">
              <span className="node-dot" />
              <span className="node-text">{n.feature}</span>
            </div>

            <div className="noodle-path">
              <svg viewBox="0 0 200 40" preserveAspectRatio="none" className="noodle-svg">
                <path
                  d="M 0 20 C 80 0, 120 40, 200 20"
                  fill="none"
                  stroke="rgba(255,255,255,0.15)"
                  strokeWidth="1.5"
                />
                <path
                  d="M 0 20 C 80 0, 120 40, 200 20"
                  fill="none"
                  stroke={accent}
                  strokeWidth="2"
                  className="noodle-pulse-line"
                />
              </svg>
              <div className="energy-pulse" style={{ animationDelay: `${i * 0.4}s` }} />
            </div>

            <div className="noodle-node outcome">
              <span className="node-text">{n.outcome}</span>
              <span className="node-dot active" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
