// Web Audio API engine for UI Micro-feedback & Plugin DSP Audio Auditions

let ctx = null;
let soundEnabled = true;

function getAudioContext() {
  if (!ctx && typeof window !== 'undefined') {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      ctx = new AudioCtx();
    }
  }
  if (ctx && ctx.state === 'suspended') {
    ctx.resume();
  }
  return ctx;
}

export function setSoundEnabled(enabled) {
  soundEnabled = enabled;
}

export function isSoundEnabled() {
  return soundEnabled;
}

// System micro-interactions
export function playHoverSound() {
  if (!soundEnabled) return;
  try {
    const ac = getAudioContext();
    if (!ac) return;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, ac.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1400, ac.currentTime + 0.03);
    
    gain.gain.setValueAtTime(0.015, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.03);
    
    osc.connect(gain);
    gain.connect(ac.destination);
    
    osc.start();
    osc.stop(ac.currentTime + 0.035);
  } catch (e) {
    // Ignore audio context errors on un-interacted pages
  }
}

export function playClickSound() {
  if (!soundEnabled) return;
  try {
    const ac = getAudioContext();
    if (!ac) return;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(320, ac.currentTime);
    osc.frequency.exponentialRampToValueAtTime(80, ac.currentTime + 0.06);
    
    gain.gain.setValueAtTime(0.04, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.06);
    
    osc.connect(gain);
    gain.connect(ac.destination);
    
    osc.start();
    osc.stop(ac.currentTime + 0.065);
  } catch (e) {}
}

let activePreviewNodes = null;

export function stopPluginPreview() {
  if (activePreviewNodes) {
    try {
      activePreviewNodes.gain.gain.exponentialRampToValueAtTime(0.0001, activePreviewNodes.ac.currentTime + 0.1);
      setTimeout(() => {
        if (activePreviewNodes) {
          activePreviewNodes.nodes.forEach(n => {
            try { n.stop(); } catch (e) {}
            try { n.disconnect(); } catch (e) {}
          });
          activePreviewNodes = null;
        }
      }, 120);
    } catch (e) {
      activePreviewNodes = null;
    }
  }
}

export function playPluginPreview(pluginType) {
  stopPluginPreview();
  if (!soundEnabled) return;

  try {
    const ac = getAudioContext();
    if (!ac) return;

    const masterGain = ac.createGain();
    masterGain.gain.setValueAtTime(0.001, ac.currentTime);
    masterGain.gain.linearRampToValueAtTime(0.12, ac.currentTime + 0.05);
    masterGain.connect(ac.destination);

    const nodes = [];

    if (pluginType === 'saturation') {
      // KOROBELA: Transient punch & distortion
      const kickOsc = ac.createOscillator();
      const kickGain = ac.createGain();
      kickOsc.frequency.setValueAtTime(150, ac.currentTime);
      kickOsc.frequency.exponentialRampToValueAtTime(45, ac.currentTime + 0.15);
      
      kickGain.gain.setValueAtTime(0.3, ac.currentTime);
      kickGain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.3);

      // Waveshaper distortion
      const shaper = ac.createWaveShaper();
      const curve = new Float32Array(44100);
      for (let i = 0; i < 44100; i++) {
        const x = (i * 2) / 44100 - 1;
        curve[i] = Math.tanh(x * 3);
      }
      shaper.curve = curve;

      kickOsc.connect(kickGain);
      kickGain.connect(shaper);
      shaper.connect(masterGain);

      kickOsc.start();
      kickOsc.stop(ac.currentTime + 0.35);
      nodes.push(kickOsc);
    } else if (pluginType === 'subbass') {
      // KOKOTA: Deep low fundamental synth
      const subOsc = ac.createOscillator();
      const subGain = ac.createGain();
      subOsc.type = 'sine';
      subOsc.frequency.setValueAtTime(45, ac.currentTime);
      
      subGain.gain.setValueAtTime(0.3, ac.currentTime);
      subGain.gain.linearRampToValueAtTime(0.2, ac.currentTime + 0.3);
      subGain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.8);

      subOsc.connect(subGain);
      subGain.connect(masterGain);

      subOsc.start();
      subOsc.stop(ac.currentTime + 0.85);
      nodes.push(subOsc);
    } else if (pluginType === 'rhythm') {
      // STANCE: Sidechain volume pump synth
      const synthOsc = ac.createOscillator();
      const pumpGain = ac.createGain();
      synthOsc.type = 'sawtooth';
      synthOsc.frequency.setValueAtTime(130.81, ac.currentTime); // C3

      // Sidechain ducking envelope repetition
      pumpGain.gain.setValueAtTime(0.01, ac.currentTime);
      pumpGain.gain.linearRampToValueAtTime(0.2, ac.currentTime + 0.2);
      pumpGain.gain.setValueAtTime(0.01, ac.currentTime + 0.25);
      pumpGain.gain.linearRampToValueAtTime(0.2, ac.currentTime + 0.45);
      pumpGain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.7);

      const filter = ac.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1200, ac.currentTime);

      synthOsc.connect(pumpGain);
      pumpGain.connect(filter);
      filter.connect(masterGain);

      synthOsc.start();
      synthOsc.stop(ac.currentTime + 0.75);
      nodes.push(synthOsc);
    } else if (pluginType === 'reverb') {
      // MOYA: Shimmering reverb tail
      const rootFreqs = [261.63, 329.63, 392.00, 523.25]; // C chord
      rootFreqs.forEach((freq, idx) => {
        const osc = ac.createOscillator();
        const g = ac.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ac.currentTime);
        
        g.gain.setValueAtTime(0.05, ac.currentTime + idx * 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 1.2 + idx * 0.1);

        osc.connect(g);
        g.connect(masterGain);

        osc.start(ac.currentTime + idx * 0.05);
        osc.stop(ac.currentTime + 1.4);
        nodes.push(osc);
      });
    }

    activePreviewNodes = { ac, nodes, gain: masterGain };
  } catch (e) {}
}
