/* ============================================================
 * audio.js — Web Audio 实时合成音效
 * 每个角色一种音色，无需外部音频文件
 * ============================================================ */

const AudioEngine = (() => {
  let ctx = null, master = null, noiseBuf = null;
  let timer = null, step = 0, nextTime = 0, playing = false, muted = false;
  const BPM = 100, STEP_DUR = 60 / BPM / 4;
  let getActiveRoles = () => []; // 由 game.js 注入：返回 [{role, muted}, ...]

  function init() {
    if (ctx) return;
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = 0.55;
    master.connect(ctx.destination);
    const len = ctx.sampleRate * 0.5;
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  }

  function env(g, t, peak, dur) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  }

  function note(r, t) {
    if (!ctx) return;
    const f = r.freq || 440;
    switch (r.kind) {
      case 'kick': {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(150, t);
        o.frequency.exponentialRampToValueAtTime(45, t + 0.18);
        env(g, t, 0.9, 0.22); o.connect(g).connect(master); o.start(t); o.stop(t + 0.24);
        break;
      }
      case 'snare': {
        const s = ctx.createBufferSource(), g = ctx.createGain(), bp = ctx.createBiquadFilter();
        s.buffer = noiseBuf; bp.type = 'highpass'; bp.frequency.value = 1200;
        env(g, t, 0.5, 0.16); s.connect(bp).connect(g).connect(master); s.start(t); s.stop(t + 0.18);
        break;
      }
      case 'hat':
      case 'shaker': {
        const s = ctx.createBufferSource(), g = ctx.createGain(), hp = ctx.createBiquadFilter();
        s.buffer = noiseBuf; hp.type = 'highpass'; hp.frequency.value = r.kind === 'hat' ? 7000 : 4000;
        env(g, t, r.kind === 'hat' ? 0.22 : 0.16, 0.07);
        s.connect(hp).connect(g).connect(master); s.start(t); s.stop(t + 0.09);
        break;
      }
      case 'metal': {
        const s = ctx.createBufferSource(), g = ctx.createGain(), bp = ctx.createBiquadFilter();
        s.buffer = noiseBuf; bp.type = 'bandpass'; bp.frequency.value = 5200; bp.Q.value = 8;
        env(g, t, 0.35, 0.4); s.connect(bp).connect(g).connect(master); s.start(t); s.stop(t + 0.42);
        break;
      }
      case 'noise': {
        const s = ctx.createBufferSource(), g = ctx.createGain(), bp = ctx.createBiquadFilter();
        s.buffer = noiseBuf; bp.type = 'bandpass'; bp.frequency.value = 900;
        env(g, t, 0.28, 0.3); s.connect(bp).connect(g).connect(master); s.start(t); s.stop(t + 0.32);
        break;
      }
      case 'boop': {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'square';
        o.frequency.setValueAtTime(f, t);
        o.frequency.exponentialRampToValueAtTime(f * 0.6, t + 0.14);
        env(g, t, 0.3, 0.16); o.connect(g).connect(master); o.start(t); o.stop(t + 0.18);
        break;
      }
      case 'bass': {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'triangle'; o.frequency.value = f;
        env(g, t, 0.5, 0.34); o.connect(g).connect(master); o.start(t); o.stop(t + 0.36);
        break;
      }
      case 'bell': {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.value = f;
        env(g, t, 0.32, 0.5); o.connect(g).connect(master); o.start(t); o.stop(t + 0.52);
        break;
      }
      case 'tone': {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'triangle'; o.frequency.value = f;
        env(g, t, 0.26, 0.3); o.connect(g).connect(master); o.start(t); o.stop(t + 0.32);
        break;
      }
      case 'voice': {
        const o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
        o.type = 'sawtooth'; o.frequency.value = f;
        lp.type = 'lowpass'; lp.frequency.value = 1400;
        env(g, t, 0.18, 0.28); o.connect(lp).connect(g).connect(master); o.start(t); o.stop(t + 0.3);
        break;
      }
    }
  }

  function scheduler() {
    while (nextTime < ctx.currentTime + 0.12) {
      const active = getActiveRoles();
      active.forEach(item => {
        if (!item.muted && item.role && item.role.steps.includes(step)) {
          note(item.role, nextTime);
          if (typeof item.onBeat === 'function') item.onBeat();
        }
      });
      nextTime += STEP_DUR;
      step = (step + 1) % 16;
    }
  }

  return {
    init,
    setRoleProvider(fn) { getActiveRoles = fn; },
    start() {
      init();
      if (ctx.state === 'suspended') ctx.resume();
      if (playing) return;
      playing = true; step = 0; nextTime = ctx.currentTime + 0.05;
      timer = setInterval(scheduler, 25);
    },
    stop() { playing = false; clearInterval(timer); },
    isPlaying() { return playing; },
    toggleMuted() {
      muted = !muted;
      if (master) master.gain.value = muted ? 0 : 0.55;
      return muted;
    },
    isMuted() { return muted; }
  };
})();
