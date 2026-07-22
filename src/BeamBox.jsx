import React from 'react';

export default function BeamBox({ children, className = '', accent = '#E8622F', style = {} }) {
  return (
    <div className={`beam-box-wrap ${className}`} style={{ '--beam-acc': accent, ...style }}>
      <div className="beam-line top" />
      <div className="beam-line right" />
      <div className="beam-line bottom" />
      <div className="beam-line left" />
      <div className="beam-box-content">{children}</div>
    </div>
  );
}
