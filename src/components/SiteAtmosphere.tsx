import React, { useEffect, useRef } from 'react';

export const SiteAtmosphere: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let isMobile = false;

    const setSize = () => {
      if (!canvas) return;
      width = window.innerWidth;
      height = window.innerHeight;
      isMobile = width < 768;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
    };

    setSize();
    window.addEventListener('resize', setSize);

    // Damped scroll tracking for buttery-smooth transitions
    let targetScrollProgress = 0;
    let currentScrollProgress = 0;

    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight;
      const viewHeight = window.innerHeight;
      const maxScroll = Math.max(1, docHeight - viewHeight);
      targetScrollProgress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Ambient floating luminescence particles: ~85% Cobalt/Electric Blue, ~15% Soft Amber
    const particleCount = isMobile ? 22 : 42;
    const particles = Array.from({ length: particleCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      radius: Math.random() * 2 + 0.8,
      alpha: Math.random() * 0.5 + 0.25,
      phase: Math.random() * Math.PI * 2,
      phaseSpeed: Math.random() * 0.02 + 0.01,
      isAmber: idx % 7 === 0, // Selective, restrained warm amber highlights
    }));

    // Traveling light pulses along primary manifolds (selective amber event & transition)
    const lightPulses = [
      { progress: 0.12, speed: 0.0018, size: 4.2, manifoldIdx: 0, mode: 'cobalt' as const },
      { progress: 0.65, speed: 0.0022, size: 3.5, manifoldIdx: 0, mode: 'amber' as const }, // Distinct amber signal event
      { progress: 0.38, speed: 0.0016, size: 4.5, manifoldIdx: 1, mode: 'electric' as const },
      { progress: 0.85, speed: 0.0020, size: 3.2, manifoldIdx: 1, mode: 'transition' as const }, // Smooth transition between cobalt and amber
      { progress: 0.50, speed: 0.0024, size: 3.8, manifoldIdx: 2, mode: 'cobalt' as const },
    ];

    let t = 0;

    // Spline curve generator for smooth 3D manifold ribbons
    const getManifoldPoints = (
      time: number,
      config: {
        originX: number;
        originY: number;
        length: number;
        amplitudeX: number;
        amplitudeY: number;
        freq: number;
        phase: number;
        angle: number;
        steps: number;
        widthBase: number;
        widthVar: number;
      }
    ) => {
      const topPoints: [number, number, number][] = []; // x, y, z
      const botPoints: [number, number, number][] = [];
      const midPoints: [number, number, number][] = [];

      for (let i = 0; i <= config.steps; i++) {
        const u = i / config.steps;
        const paramDist = u * config.length;

        const cosA = Math.cos(config.angle);
        const sinA = Math.sin(config.angle);

        // Sinusoidal harmonic organic waves
        const wave1 = Math.sin(time * 0.4 + u * config.freq * Math.PI * 2 + config.phase) * config.amplitudeY;
        const wave2 = Math.cos(time * 0.25 + u * (config.freq * 1.5) * Math.PI * 2 + config.phase * 0.7) * (config.amplitudeX * 0.6);
        const waveZ = Math.sin(time * 0.3 + u * Math.PI * 3 + config.phase) * 0.5 + 0.5;

        const sx = config.originX + (paramDist * cosA - (wave1 + wave2) * sinA);
        const sy = config.originY + (paramDist * sinA + (wave1 + wave2) * cosA);

        const w = (config.widthBase + Math.sin(u * Math.PI + time * 0.5 + config.phase) * config.widthVar) * (0.8 + waveZ * 0.4);

        const nx = -sinA * w;
        const ny = cosA * w;

        topPoints.push([sx + nx, sy + ny, waveZ]);
        botPoints.push([sx - nx, sy - ny, waveZ]);
        midPoints.push([sx, sy, waveZ]);
      }

      return { topPoints, botPoints, midPoints };
    };

    // Smooth, continuous interpolation of visual atmosphere with scroll progress
    // Creates rhythmic dynamic range without ever letting quiet sections become black voids:
    // Hero (1.0) -> Work (0.55) -> Thinking (0.38) -> Ideas (0.40) -> Now (0.26, faint spatial structure) -> Writing (0.20, subtle cobalt depth) -> About (0.18, quiet dimmed room) -> Connect (0.78, cinematic finale)
    const controlPoints: [number, number][] = [
      [0.0, 1.0],
      [0.18, 0.72],
      [0.28, 0.55],
      [0.40, 0.38],
      [0.54, 0.40],
      [0.68, 0.26],
      [0.80, 0.20],
      [0.88, 0.18],
      [0.94, 0.48],
      [1.0, 0.78],
    ];

    const getIntensity = (s: number) => {
      const clampedS = Math.min(Math.max(s, 0), 1);
      for (let i = 0; i < controlPoints.length - 1; i++) {
        const [s0, v0] = controlPoints[i];
        const [s1, v1] = controlPoints[i + 1];
        if (clampedS >= s0 && clampedS <= s1) {
          const t = (clampedS - s0) / (s1 - s0);
          const smoothT = (1 - Math.cos(t * Math.PI)) / 2;
          return v0 + (v1 - v0) * smoothT;
        }
      }
      return 0.72;
    };

    const renderScene = (time: number, scroll: number) => {
      // Current scroll-derived visual intensity
      const intensity = getIntensity(scroll);

      // 1. Pure #050505 Nearly Black Base
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, width, height);

      // 2. Volumetric Cool Cobalt Atmospheric Glow (Dominant)
      // Centers drift and expand gracefully with scroll position
      const glowCx = width * (0.64 - scroll * 0.16);
      const glowCy = height * (0.46 + Math.sin(scroll * Math.PI) * 0.15 + (scroll > 0.85 ? (scroll - 0.85) * 1.2 : 0));
      const glowRadius = Math.max(width, height) * (0.75 + scroll * 0.15);

      const radiantGlow = ctx.createRadialGradient(glowCx, glowCy, 20, glowCx, glowCy, glowRadius);
      radiantGlow.addColorStop(0, `rgba(37, 99, 235, ${0.28 * intensity})`); // Primary Cobalt #2563EB
      radiantGlow.addColorStop(0.3, `rgba(29, 78, 216, ${0.17 * intensity})`); // Deep Cobalt #1D4ED8
      radiantGlow.addColorStop(0.6, `rgba(15, 35, 115, ${0.08 * intensity})`); // Deep Cobalt shadow
      radiantGlow.addColorStop(0.88, `rgba(5, 5, 5, ${0.03 * intensity})`);
      radiantGlow.addColorStop(1, 'rgba(5, 5, 5, 0)');

      ctx.fillStyle = radiantGlow;
      ctx.fillRect(0, 0, width, height);

      // 2B. Restrained Warm Amber Localized Glow (Subtle, secondary accent)
      // Gently breathes and peaks around the Ideas/Explorations section (scroll ~0.44 - 0.58)
      const ideasBonus = Math.max(0, 1 - Math.abs(scroll - 0.51) / 0.16);
      const amberGlowAlpha = (0.025 + ideasBonus * 0.045) * intensity;
      const amberCx = width * (0.35 + Math.sin(time * 0.18 + scroll * 2) * 0.06);
      const amberCy = height * (0.36 + scroll * 0.28);
      const amberRadius = Math.min(width, height) * (0.35 + ideasBonus * 0.12);

      const warmAmberGlow = ctx.createRadialGradient(amberCx, amberCy, 8, amberCx, amberCy, amberRadius);
      warmAmberGlow.addColorStop(0, `rgba(245, 158, 11, ${amberGlowAlpha})`); // Amber #F59E0B
      warmAmberGlow.addColorStop(0.45, `rgba(251, 191, 36, ${amberGlowAlpha * 0.45})`); // Soft Amber #FBBF24
      warmAmberGlow.addColorStop(1, 'rgba(5, 5, 5, 0)');

      ctx.fillStyle = warmAmberGlow;
      ctx.fillRect(0, 0, width, height);

      // 3. LAYER 1: Distant Background Topological Grid (Cobalt)
      const bgGridSteps = isMobile ? 12 : 20;
      const bgTime = time * 0.35 + scroll * 0.8;
      ctx.lineWidth = 1;

      for (let j = 0; j < bgGridSteps; j++) {
        const v = j / bgGridSteps;
        const startY = height * 0.05 + v * height * 0.9;
        ctx.beginPath();

        for (let i = 0; i <= 30; i++) {
          const u = i / 30;
          const gx = u * width;
          const gy =
            startY +
            Math.sin(bgTime * 0.5 + u * Math.PI * 3 + v * Math.PI) * (32 + v * 18) +
            Math.cos(bgTime * 0.3 + v * 4) * 18;

          if (i === 0) ctx.moveTo(gx, gy);
          else ctx.lineTo(gx, gy);
        }

        const bgAlpha = (0.04 + Math.sin(v * Math.PI) * 0.08) * intensity;
        ctx.strokeStyle = `rgba(37, 99, 235, ${bgAlpha})`; // Primary Cobalt #2563EB
        ctx.stroke();
      }

      // 4. LAYER 2: PRIMARY LUMINOUS MANIFOLDS (Cobalt & Electric Blue System)
      // As scroll increases, the origin, curvature, and phase shift organically across sections
      const scrollShiftY = scroll * height * 0.35;
      const scrollAngleDelta = Math.sin(scroll * Math.PI * 1.5) * 0.12;

      const manifoldConfigs = [
        // Primary Manifold A: Massive Arch traversing diagonally (Primary Cobalt & Electric Blue)
        {
          originX: width * (-0.05 + Math.sin(scroll * Math.PI) * 0.08),
          originY: height * 0.68 - scrollShiftY * 0.8,
          length: Math.hypot(width, height) * (1.15 + scroll * 0.1),
          amplitudeX: width * (0.08 + scroll * 0.03),
          amplitudeY: height * (0.18 - scroll * 0.04),
          freq: 1.1 + scroll * 0.2,
          phase: 0.2 + scroll * 1.5,
          angle: -Math.PI * 0.19 + scrollAngleDelta,
          steps: isMobile ? 36 : 64,
          widthBase: (isMobile ? 55 : 120) * (1 - scroll * 0.15),
          widthVar: isMobile ? 25 : 55,
          primaryColor: 'rgba(37, 99, 235, ', // Primary Cobalt #2563EB
          accentColor: 'rgba(96, 165, 250, ', // Electric Blue #60A5FA
        },
        // Primary Manifold B: Counter-Flow (Deep Cobalt & Cool Specular White)
        {
          originX: width * (0.15 - scroll * 0.1),
          originY: height * (0.95 - scroll * 0.25),
          length: Math.hypot(width, height) * 0.95,
          amplitudeX: width * 0.06,
          amplitudeY: height * 0.14,
          freq: 1.3,
          phase: 2.1 + scroll * 1.2,
          angle: -Math.PI * 0.28 - scrollAngleDelta * 0.8,
          steps: isMobile ? 32 : 56,
          widthBase: isMobile ? 40 : 85,
          widthVar: isMobile ? 20 : 45,
          primaryColor: 'rgba(29, 78, 216, ', // Deep Cobalt #1D4ED8
          accentColor: 'rgba(255, 255, 255, ',
        },
        // Secondary Manifold C: Orbital ribbon (Deep Cobalt & Primary Cobalt)
        {
          originX: width * (0.45 + scroll * 0.12),
          originY: height * (0.05 + scroll * 0.35),
          length: width * (0.75 + scroll * 0.25),
          amplitudeX: width * 0.05,
          amplitudeY: height * 0.12,
          freq: 0.9,
          phase: 4.3 + scroll * 1.8,
          angle: Math.PI * 0.18 + scrollAngleDelta * 0.5,
          steps: isMobile ? 26 : 48,
          widthBase: isMobile ? 30 : 65,
          widthVar: isMobile ? 15 : 30,
          primaryColor: 'rgba(29, 78, 216, ', // Deep Cobalt #1D4ED8
          accentColor: 'rgba(37, 99, 235, ', // Primary Cobalt #2563EB
        },
      ];

      const activeManifolds = isMobile ? manifoldConfigs.slice(0, 2) : manifoldConfigs;
      const generatedManifolds = activeManifolds.map((cfg) => getManifoldPoints(time, cfg));

      // Draw each manifold with liquid glass fills, radiant edge highlights, and dense contours
      generatedManifolds.forEach((m, mIdx) => {
        const cfg = activeManifolds[mIdx];
        const { topPoints, botPoints } = m;

        // A. Translucent Liquid Glass Fill Body
        ctx.beginPath();
        ctx.moveTo(topPoints[0][0], topPoints[0][1]);
        for (let i = 1; i < topPoints.length; i++) {
          ctx.lineTo(topPoints[i][0], topPoints[i][1]);
        }
        for (let i = botPoints.length - 1; i >= 0; i--) {
          ctx.lineTo(botPoints[i][0], botPoints[i][1]);
        }
        ctx.closePath();

        const grad = ctx.createLinearGradient(
          topPoints[0][0],
          topPoints[0][1],
          topPoints[topPoints.length - 1][0],
          topPoints[topPoints.length - 1][1]
        );
        grad.addColorStop(0, `${cfg.primaryColor}${0.03 * intensity})`);
        grad.addColorStop(0.35, `${cfg.primaryColor}${0.20 * intensity})`);
        grad.addColorStop(0.65, `${cfg.accentColor}${0.16 * intensity})`);
        grad.addColorStop(1, `${cfg.primaryColor}${0.02 * intensity})`);

        ctx.fillStyle = grad;
        ctx.fill();

        // B. Fine Longitudinal Flow Streamlines inside the ribbon
        const interiorStreams = isMobile ? 3 : 5;
        for (let s = 1; s <= interiorStreams; s++) {
          const ratio = s / (interiorStreams + 1);
          ctx.beginPath();
          for (let i = 0; i < topPoints.length; i++) {
            const px = topPoints[i][0] * (1 - ratio) + botPoints[i][0] * ratio;
            const py = topPoints[i][1] * (1 - ratio) + botPoints[i][1] * ratio;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          const streamAlpha = (s === Math.ceil(interiorStreams / 2) ? 0.35 : 0.18) * intensity * (0.8 + m.midPoints[0][2] * 0.4);
          ctx.strokeStyle = `${cfg.primaryColor}${streamAlpha})`;
          ctx.lineWidth = s === Math.ceil(interiorStreams / 2) ? 1.4 : 0.8;
          ctx.stroke();
        }

        // C. Dense Topographic Transverse Contours
        const contourStep = isMobile ? 3 : 2;
        for (let i = 0; i < topPoints.length; i += contourStep) {
          const u = i / topPoints.length;
          const z = topPoints[i][2];

          ctx.beginPath();
          ctx.moveTo(topPoints[i][0], topPoints[i][1]);
          ctx.lineTo(botPoints[i][0], botPoints[i][1]);

          const waveLuminance = Math.sin(u * Math.PI * 4 + time * 0.8 + mIdx) * 0.5 + 0.5;
          const contourAlpha = (0.10 + waveLuminance * 0.42 + z * 0.22) * intensity;

          ctx.strokeStyle =
            waveLuminance > 0.75
              ? `rgba(255, 255, 255, ${contourAlpha * 0.85})`
              : `${cfg.accentColor}${contourAlpha})`;

          ctx.lineWidth = waveLuminance > 0.8 ? 1.4 : 0.85;
          ctx.stroke();
        }

        // D. Primary Luminous Crest Edge (White / Electric Blue Specular Edge with Cobalt Bloom)
        ctx.save();
        ctx.shadowColor = '#2563EB'; // Primary Cobalt Bloom
        ctx.shadowBlur = (isMobile ? 8 : 14) * intensity;

        // Top Edge
        ctx.beginPath();
        ctx.moveTo(topPoints[0][0], topPoints[0][1]);
        for (let i = 1; i < topPoints.length; i++) {
          ctx.lineTo(topPoints[i][0], topPoints[i][1]);
        }
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.88 * intensity})`;
        ctx.lineWidth = 1.75;
        ctx.stroke();

        // Secondary glow pass
        ctx.strokeStyle = `rgba(37, 99, 235, ${0.9 * intensity})`; // Primary Cobalt #2563EB
        ctx.lineWidth = 3;
        ctx.stroke();

        // Bottom Edge
        ctx.beginPath();
        ctx.moveTo(botPoints[0][0], botPoints[0][1]);
        for (let i = 1; i < botPoints.length; i++) {
          ctx.lineTo(botPoints[i][0], botPoints[i][1]);
        }
        ctx.strokeStyle = `${cfg.accentColor}${0.75 * intensity})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();

        ctx.restore();
      });

      // 5. LAYER 3: TRAVELING LIGHT SIGNALS (Cobalt & Selective Amber Signals)
      lightPulses.forEach((pulse) => {
        if (pulse.manifoldIdx >= generatedManifolds.length) return;
        const targetManifold = generatedManifolds[pulse.manifoldIdx];
        const pts = targetManifold.midPoints;

        if (!prefersReducedMotion) {
          pulse.progress += pulse.speed;
          if (pulse.progress > 1) pulse.progress = 0;
        }

        const floatIndex = pulse.progress * (pts.length - 1);
        const baseIndex = Math.floor(floatIndex);
        const fract = floatIndex - baseIndex;
        const nextIndex = Math.min(baseIndex + 1, pts.length - 1);

        const px = pts[baseIndex][0] * (1 - fract) + pts[nextIndex][0] * fract;
        const py = pts[baseIndex][1] * (1 - fract) + pts[nextIndex][1] * fract;

        const haloGrad = ctx.createRadialGradient(px, py, 1, px, py, pulse.size * 5.5);

        if (pulse.mode === 'amber') {
          // Discrete warm Amber light signal (event)
          haloGrad.addColorStop(0, `rgba(255, 255, 255, ${0.95 * intensity})`);
          haloGrad.addColorStop(0.25, `rgba(251, 191, 36, ${0.85 * intensity})`); // Soft Amber #FBBF24
          haloGrad.addColorStop(0.65, `rgba(245, 158, 11, ${0.45 * intensity})`); // Amber #F59E0B
          haloGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
        } else if (pulse.mode === 'transition') {
          // Smooth transition between Electric Blue and Amber along the cycle
          const amberFactor = Math.sin(pulse.progress * Math.PI * 2) * 0.5 + 0.5;
          const r = Math.round(96 * (1 - amberFactor) + 245 * amberFactor);
          const g = Math.round(165 * (1 - amberFactor) + 158 * amberFactor);
          const b = Math.round(250 * (1 - amberFactor) + 11 * amberFactor);

          haloGrad.addColorStop(0, `rgba(255, 255, 255, ${0.95 * intensity})`);
          haloGrad.addColorStop(0.3, `rgba(${r}, ${g}, ${b}, ${0.75 * intensity})`);
          haloGrad.addColorStop(0.65, `rgba(37, 99, 235, ${0.35 * intensity})`);
          haloGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        } else if (pulse.mode === 'electric') {
          // Electric Blue signal
          haloGrad.addColorStop(0, `rgba(255, 255, 255, ${0.95 * intensity})`);
          haloGrad.addColorStop(0.3, `rgba(96, 165, 250, ${0.8 * intensity})`); // Electric Blue #60A5FA
          haloGrad.addColorStop(0.65, `rgba(37, 99, 235, ${0.35 * intensity})`);
          haloGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        } else {
          // Primary Cobalt signal
          haloGrad.addColorStop(0, `rgba(255, 255, 255, ${0.95 * intensity})`);
          haloGrad.addColorStop(0.3, `rgba(37, 99, 235, ${0.8 * intensity})`); // Primary Cobalt #2563EB
          haloGrad.addColorStop(0.65, `rgba(29, 78, 216, ${0.35 * intensity})`); // Deep Cobalt #1D4ED8
          haloGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        }

        ctx.beginPath();
        ctx.arc(px, py, pulse.size * 5.5, 0, Math.PI * 2);
        ctx.fillStyle = haloGrad;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(px, py, pulse.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${intensity})`;
        ctx.fill();
      });

      // 6. LAYER 4: ORBITAL PARTICLES (~85% Electric Blue, ~15% Soft Amber)
      particles.forEach((p) => {
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          p.phase += p.phaseSpeed;

          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }

        const pulse = Math.sin(p.phase) * 0.4 + 0.6;
        const alpha = p.alpha * pulse * intensity;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        // Selective amber particles vs dominant electric blue
        if (p.isAmber) {
          ctx.fillStyle = `rgba(251, 191, 36, ${alpha * 0.9})`; // Soft Amber #FBBF24
        } else {
          ctx.fillStyle = `rgba(96, 165, 250, ${alpha * 0.85})`; // Electric Blue #60A5FA
        }
        ctx.fill();

        if (p.radius > 1.4) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 0.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.9})`;
          ctx.fill();
        }
      });

      // 7. LAYER 5: TEXT CONTRAST PROTECTION & VIGNETTE
      // At top (Hero), strong left protection for ABHINAV KHOKHAR. As you scroll, provides gentle reading contrast.
      const leftProtectionWidth = width * (isMobile ? 0.85 : 0.62);
      const textProtection = ctx.createLinearGradient(0, 0, leftProtectionWidth, 0);
      const heroProtectionAlpha = Math.max(0, 1 - scroll * 4); // Strongest in Hero
      const contentProtectionAlpha = 0.35 + (1 - intensity) * 0.25; // Gentle throughout page

      textProtection.addColorStop(0, `rgba(5, 5, 5, ${contentProtectionAlpha + heroProtectionAlpha * 0.28})`);
      textProtection.addColorStop(0.5, `rgba(5, 5, 5, ${contentProtectionAlpha * 0.6 + heroProtectionAlpha * 0.20})`);
      textProtection.addColorStop(1, 'rgba(5, 5, 5, 0)');

      ctx.fillStyle = textProtection;
      ctx.fillRect(0, 0, leftProtectionWidth, height);

      // Deep perimeter vignette
      const vignette = ctx.createRadialGradient(
        width * 0.5,
        height * 0.5,
        Math.min(width, height) * 0.35,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.8
      );
      vignette.addColorStop(0, 'rgba(5, 5, 5, 0)');
      vignette.addColorStop(0.65, 'rgba(5, 5, 5, 0.40)');
      vignette.addColorStop(1, 'rgba(5, 5, 5, 0.94)');

      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);
    };

    if (prefersReducedMotion) {
      // For reduced motion, render rich static composition that updates smoothly on scroll
      const updateStatic = () => {
        currentScrollProgress += (targetScrollProgress - currentScrollProgress) * 0.1;
        renderScene(2.8, currentScrollProgress);
        if (Math.abs(targetScrollProgress - currentScrollProgress) > 0.001) {
          animationFrameId = requestAnimationFrame(updateStatic);
        }
      };
      updateStatic();
      window.addEventListener('scroll', () => {
        handleScroll();
        if (!animationFrameId) animationFrameId = requestAnimationFrame(updateStatic);
      }, { passive: true });
    } else {
      const loop = () => {
        t += 0.007; // Slow, deliberate, continuous motion
        currentScrollProgress += (targetScrollProgress - currentScrollProgress) * 0.08;
        renderScene(t, currentScrollProgress);
        animationFrameId = requestAnimationFrame(loop);
      };
      loop();
    }

    return () => {
      window.removeEventListener('resize', setSize);
      window.removeEventListener('scroll', handleScroll);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover block"
      />
      {/* Subtle Analog Film Grain / Noise Overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
};
