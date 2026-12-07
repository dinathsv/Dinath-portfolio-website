"use client";

import { useEffect, useRef } from "react";

const edgePadding = 12;

function createParticle(width, height, enterFromEdge = false) {
  const direction = Math.random() * Math.PI * 2;
  const speed = 11 + Math.random() * 23;
  const particle = {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: Math.cos(direction) * speed,
    vy: Math.sin(direction) * speed,
    radius: .85 + Math.random() * 1.4,
    opacity: .25 + Math.random() * .36,
    escaping: false,
  };

  if (enterFromEdge) {
    if (Math.random() < .5) {
      particle.x = particle.vx > 0 ? 0 : width;
    } else {
      particle.y = particle.vy > 0 ? 0 : height;
    }
  }

  return particle;
}

export default function BackgroundParticles() {
  const canvas = useRef(null);

  useEffect(() => {
    const surface = canvas.current;
    const context = surface.getContext("2d");
    if (!context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const particles = [];
    let width = 0;
    let height = 0;
    let pointer = null;
    let frame = 0;
    let previousTime = null;

    function paint() {
      context.clearRect(0, 0, width, height);
      for (const { x, y, radius, opacity, escaping } of particles) {
        context.globalAlpha = escaping ? Math.min(.9, opacity + .28) : opacity;
        context.beginPath();
        context.arc(x, y, radius, 0, 2 * Math.PI);
        context.fill();
      }
      context.globalAlpha = 1;
    }

    function setColor() {
      context.fillStyle = getComputedStyle(surface).color;
      paint();
    }

    function resize() {
      const nextWidth = surface.clientWidth;
      const nextHeight = surface.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);

      for (const particle of particles) {
        particle.x *= nextWidth / width;
        particle.y *= nextHeight / height;
      }
      width = nextWidth;
      height = nextHeight;
      surface.width = Math.round(width * ratio);
      surface.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      const count = Math.min(82, Math.max(25, Math.round((width * height) / 14500)));
      particles.length = Math.min(particles.length, count);
      while (particles.length < count) particles.push(createParticle(width, height));
      setColor();
    }

    function repel(particle) {
      if (!pointer || particle.escaping) return;

      const dx = particle.x - pointer.x;
      const dy = particle.y - pointer.y;
      const distance = Math.hypot(dx, dy);
      if (distance >= pointer.radius) return;

      const direction = distance ? Math.atan2(dy, dx) : Math.random() * 2 * Math.PI;
      const speed = 680 + (pointer.radius - distance) * 4;
      particle.vx = Math.cos(direction) * speed;
      particle.vy = Math.sin(direction) * speed;
      particle.escaping = true;
    }

    function animate(time) {
      const elapsed = previousTime === null ? 0 : Math.min((time - previousTime) / 1000, .04);
      previousTime = time;

      for (let index = 0; index < particles.length; index++) {
        const particle = particles[index];
        repel(particle);
        particle.x += particle.vx * elapsed;
        particle.y += particle.vy * elapsed;

        const outside = particle.x < -edgePadding || particle.x > width + edgePadding ||
          particle.y < -edgePadding || particle.y > height + edgePadding;
        if (outside) particles[index] = createParticle(width, height, true);
      }

      paint();
      frame = window.requestAnimationFrame(animate);
    }

    function updatePlayback() {
      window.cancelAnimationFrame(frame);
      previousTime = null;
      pointer = null;
      if (!document.hidden && !reducedMotion.matches) frame = window.requestAnimationFrame(animate);
    }

    function trackPointer(event) {
      if (reducedMotion.matches || !event.isPrimary) return;
      pointer = { x: event.clientX, y: event.clientY, radius: event.pointerType === "touch" ? 78 : 60 };
      if (event.type === "pointerdown") particles.forEach(repel);
    }

    function clearTouch(event) {
      if (event.isPrimary && event.pointerType !== "mouse") pointer = null;
    }

    function leaveViewport(event) {
      if (!event.relatedTarget) pointer = null;
    }

    resize();
    updatePlayback();
    const theme = new MutationObserver(setColor);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    reducedMotion.addEventListener("change", updatePlayback);
    document.addEventListener("visibilitychange", updatePlayback);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", trackPointer, { passive: true, capture: true });
    window.addEventListener("pointerdown", trackPointer, { passive: true, capture: true });
    window.addEventListener("pointerup", clearTouch, { passive: true, capture: true });
    window.addEventListener("pointercancel", clearTouch, { passive: true, capture: true });
    window.addEventListener("pointerout", leaveViewport, { passive: true, capture: true });

    return () => {
      window.cancelAnimationFrame(frame);
      theme.disconnect();
      reducedMotion.removeEventListener("change", updatePlayback);
      document.removeEventListener("visibilitychange", updatePlayback);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", trackPointer, true);
      window.removeEventListener("pointerdown", trackPointer, true);
      window.removeEventListener("pointerup", clearTouch, true);
      window.removeEventListener("pointercancel", clearTouch, true);
      window.removeEventListener("pointerout", leaveViewport, true);
    };
  }, []);

  return <canvas ref={canvas} className="background-particles" aria-hidden="true" />;
}
