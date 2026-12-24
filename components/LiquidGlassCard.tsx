"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { hasFinePointer, prefersReducedMotion } from "@/lib/asset";
import s from "./LiquidGlassCard.module.css";

interface LiquidGlassCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Liquid Glass surface with a critically-damped spring sheen.
 * Per Emil Kowalski's performance rules:
 * - Never writes inherited CSS variables on the parent container during pointermove
 *   (which would trigger style recalc on all children every frame).
 * - Animates GPU-only `transform: translate3d()` directly on the leaf sheen orb,
 *   interpolated with spring momentum rather than raw 1:1 mouse coords.
 */
export function LiquidGlassCard({ children, className }: LiquidGlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const springRef = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    tx: 0,
    ty: 0,
    active: false,
    raf: 0,
    lastTime: 0,
  });

  useEffect(() => {
    const state = springRef.current;
    return () => {
      if (state.raf) window.cancelAnimationFrame(state.raf);
    };
  }, []);

  const tick = (now: number) => {
    const state = springRef.current;
    const orb = sheenRef.current;
    if (!orb) {
      state.raf = 0;
      return;
    }

    const dt = Math.min((now - (state.lastTime || now)) / 1000, 0.032);
    state.lastTime = now;

    // Critically damped spring (stiffness 180, damping 27 -> organic liquid light, zero overshoot)
    const stiffness = 180;
    const damping = 27;
    const ax = (state.tx - state.x) * stiffness - state.vx * damping;
    const ay = (state.ty - state.y) * stiffness - state.vy * damping;

    state.vx += ax * dt;
    state.vy += ay * dt;
    state.x += state.vx * dt;
    state.y += state.vy * dt;

    orb.style.transform = `translate3d(${state.x.toFixed(1)}px, ${state.y.toFixed(1)}px, 0)`;

    const settled =
      Math.abs(state.tx - state.x) < 0.35 &&
      Math.abs(state.ty - state.y) < 0.35 &&
      Math.abs(state.vx) < 0.35 &&
      Math.abs(state.vy) < 0.35;

    if (settled) {
      state.x = state.tx;
      state.y = state.ty;
      state.vx = 0;
      state.vy = 0;
      orb.style.transform = `translate3d(${state.x.toFixed(1)}px, ${state.y.toFixed(1)}px, 0)`;
      state.raf = 0;
    } else {
      state.raf = window.requestAnimationFrame(tick);
    }
  };

  const handlePointerEnter = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !hasFinePointer() || prefersReducedMotion()) return;
    const card = cardRef.current;
    const orb = sheenRef.current;
    if (!card || !orb) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const state = springRef.current;
    state.x = x;
    state.y = y;
    state.tx = x;
    state.ty = y;
    state.vx = 0;
    state.vy = 0;
    state.active = true;
    orb.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    orb.style.opacity = "1";
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !hasFinePointer() || prefersReducedMotion()) return;
    const card = cardRef.current;
    const orb = sheenRef.current;
    if (!card || !orb) return;

    const rect = card.getBoundingClientRect();
    const state = springRef.current;
    state.tx = e.clientX - rect.left;
    state.ty = e.clientY - rect.top;

    if (!state.active) {
      state.active = true;
      state.x = state.tx;
      state.y = state.ty;
      orb.style.opacity = "1";
    }

    if (!state.raf) {
      state.lastTime = performance.now();
      state.raf = window.requestAnimationFrame(tick);
    }
  };

  const handlePointerLeave = () => {
    const state = springRef.current;
    const orb = sheenRef.current;
    state.active = false;
    if (orb) orb.style.opacity = "0";
  };

  return (
    <div
      ref={cardRef}
      className={className ? `${s.glass} ${className}` : s.glass}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className={s.specular} aria-hidden="true" />
      <div className={s.sheenLayer} aria-hidden="true">
        <div ref={sheenRef} className={s.sheenOrb} />
      </div>
      <div className={s.content}>{children}</div>
    </div>
  );
}
