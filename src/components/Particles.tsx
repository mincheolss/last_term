import { useEffect, useRef } from 'react';
import type { AtmosphereConfig } from '../types';

interface ParticlesProps {
  config: AtmosphereConfig;
}

export function Particles({ config }: ParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || config.particleType === 'none') return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    type Particle = {
      x: number; y: number; size: number;
      speedX: number; speedY: number;
      opacity: number; rotation: number; rotSpeed: number;
      char?: string;
    };

    const count = config.particleType === 'rain' ? 120 : config.particleType === 'snow' ? 60 : 30;
    const particles: Particle[] = [];

    const charMap: Partial<Record<typeof config.particleType, string[]>> = {
      leaves: ['🍂', '🍁', '🌿'],
      petals: ['🌸', '🌺', '✿'],
      stars: ['✦', '✧', '⋆'],
    };

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        size: config.particleType === 'rain' ? 1 : Math.random() * 6 + 4,
        speedX: config.particleType === 'rain' ? -1.5 : Math.random() * 1.5 - 0.75,
        speedY: config.particleType === 'rain' ? Math.random() * 14 + 10 :
                config.particleType === 'snow' ? Math.random() * 1.5 + 0.5 :
                config.particleType === 'stars' ? 0.1 :
                Math.random() * 2 + 1,
        opacity: Math.random() * 0.6 + 0.2,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.04,
        char: charMap[config.particleType]
          ? charMap[config.particleType]![Math.floor(Math.random() * charMap[config.particleType]!.length)]
          : undefined,
      });
    }

    let animId: number;

    function draw() {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);

      for (const p of particles) {
        ctx!.save();
        ctx!.globalAlpha = p.opacity;

        if (config.particleType === 'rain') {
          ctx!.strokeStyle = 'rgba(150,180,220,0.6)';
          ctx!.lineWidth = p.size;
          ctx!.beginPath();
          ctx!.moveTo(p.x, p.y);
          ctx!.lineTo(p.x + p.speedX * 3, p.y + p.speedY * 2);
          ctx!.stroke();
        } else if (config.particleType === 'snow') {
          ctx!.fillStyle = 'rgba(220,235,255,0.9)';
          ctx!.beginPath();
          ctx!.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
          ctx!.fill();
        } else if (p.char) {
          ctx!.font = `${p.size * 3}px serif`;
          ctx!.translate(p.x, p.y);
          ctx!.rotate(p.rotation);
          ctx!.fillText(p.char, 0, 0);
        }

        ctx!.restore();

        // Update
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotSpeed;

        // Wrap
        if (p.y > canvas!.height + 20) {
          p.y = -20;
          p.x = Math.random() * canvas!.width;
        }
        if (p.x < -20) p.x = canvas!.width + 20;
        if (p.x > canvas!.width + 20) p.x = -20;

        // Stars twinkle
        if (config.particleType === 'stars') {
          p.opacity += Math.sin(Date.now() * 0.001 + p.x) * 0.005;
          p.opacity = Math.max(0.05, Math.min(0.8, p.opacity));
        }
      }

      animId = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [config.particleType]);

  if (config.particleType === 'none') return null;

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed', inset: 0, zIndex: 1,
        pointerEvents: 'none', opacity: 0.7,
      }}
    />
  );
}
