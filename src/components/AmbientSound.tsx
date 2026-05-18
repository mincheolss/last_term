import { useEffect, useRef, useState } from 'react';
import type { AtmosphereConfig } from '../types';

// Generates procedural ambient sounds via Web Audio API (no files needed)
export function useAmbientSound(config: AtmosphereConfig, enabled: boolean) {
  const ctxRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<AudioNode[]>([]);

  const stopAll = () => {
    nodesRef.current.forEach((n) => {
      try { (n as OscillatorNode | AudioBufferSourceNode).stop(); } catch {}
    });
    nodesRef.current = [];
  };

  useEffect(() => {
    if (!enabled) {
      stopAll();
      ctxRef.current?.suspend();
      return;
    }

    const ctx = ctxRef.current || new AudioContext();
    ctxRef.current = ctx;
    if (ctx.state === 'suspended') ctx.resume();

    stopAll();

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.connect(ctx.destination);

    function makeNoise(type: 'white' | 'pink') {
      const bufSize = ctx.sampleRate * 4;
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = buf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < bufSize; i++) {
        const white = Math.random() * 2 - 1;
        if (type === 'pink') {
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          data[i] = (b0 + b1 + b2 + white * 0.5362) * 0.11;
        } else {
          data[i] = white;
        }
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      return src;
    }

    if (config.weatherCondition === 'rainy') {
      // Rain: filtered white noise
      const rain = makeNoise('white');
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1200;
      filter.Q.value = 0.5;
      const rainGain = ctx.createGain();
      rainGain.gain.value = 0.3;
      rain.connect(filter);
      filter.connect(rainGain);
      rainGain.connect(gain);
      rain.start();
      nodesRef.current.push(rain);
    }

    // Base cafe ambience: pink noise (crowd murmur) + subtle hiss
    const ambient = makeNoise('pink');
    const lpf = ctx.createBiquadFilter();
    lpf.type = 'lowpass';
    lpf.frequency.value = config.timeOfDay === 'latenight' ? 300 : 800;
    const ambGain = ctx.createGain();
    ambGain.gain.value = config.weatherCondition === 'rainy' ? 0.04 : 0.08;
    ambient.connect(lpf);
    lpf.connect(ambGain);
    ambGain.connect(gain);
    ambient.start();
    nodesRef.current.push(ambient);

    // Night: add subtle low drone
    if (['night', 'latenight', 'dawn'].includes(config.timeOfDay)) {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = 55;
      const oscGain = ctx.createGain();
      oscGain.gain.value = 0.018;
      osc.connect(oscGain);
      oscGain.connect(gain);
      osc.start();
      nodesRef.current.push(osc);
    }

    return () => {
      stopAll();
    };
  }, [enabled, config.weatherCondition, config.timeOfDay]);

  return {
    stop: stopAll,
  };
}

// Sound toggle button
export function SoundToggle({ config }: { config: AtmosphereConfig }) {
  const [on, setOn] = useState(false);
  useAmbientSound(config, on);

  return (
    <button
      onClick={() => setOn((x) => !x)}
      title={on ? '소리 끄기' : '카페 소리 켜기'}
      style={{
        position: 'fixed', bottom: 24, right: 24, zIndex: 20,
        width: 44, height: 44, borderRadius: '50%',
        background: on ? 'var(--accent)' : 'var(--card-bg)',
        border: '1px solid var(--border-soft)',
        cursor: 'pointer', fontSize: 18,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
        transition: 'all 0.2s',
      }}
    >
      {on ? '🔊' : '🔇'}
    </button>
  );
}
