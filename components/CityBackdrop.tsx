"use client";

import { useCallback, useEffect, useState } from "react";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";
import s from "./CityBackdrop.module.css";

const INTERVAL_MS = 9000;

function ChevronLeftIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={s.chevron}>
      <path d="M9.75 3.75L5.5 8l4.25 4.25" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={s.chevron}>
      <path d="M6.25 3.75L10.5 8l-4.25 4.25" />
    </svg>
  );
}

export function CityBackdrop() {
  const scenes = site.scenes;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  // Gradual crossfade ONLY on auto-switch; manual arrow-key / arrow-button changes switch immediately.
  const [instant, setInstant] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);
  // Start with ONLY scene 0 mounted so initial page load fetches 1 image, not all 7.
  const [loadedIndices, setLoadedIndices] = useState<number[]>([0]);

  const markLoaded = useCallback((indices: number[]) => {
    setLoadedIndices((prev) => {
      const nextSet = new Set(prev);
      let changed = false;
      for (const i of indices) {
        if (!nextSet.has(i)) {
          nextSet.add(i);
          changed = true;
        }
      }
      return changed ? Array.from(nextSet) : prev;
    });
  }, []);

  const step = useCallback(
    (delta: 1 | -1, isManual: boolean) => {
      setInstant(isManual);
      setDirection(delta);
      setIndex((current) => {
        const target = (current + delta + scenes.length) % scenes.length;
        const ahead = (target + delta + scenes.length) % scenes.length;
        const behind = (target - delta + scenes.length) % scenes.length;
        // Preload target plus both neighbors immediately so rapid arrow flipping feels instant.
        markLoaded(isManual ? [target, ahead, behind] : [target]);
        return target;
      });
    },
    [scenes.length, markLoaded],
  );

  const nextManual = useCallback(() => step(1, true), [step]);
  const prevManual = useCallback(() => step(-1, true), [step]);
  const nextAuto = useCallback(() => step(1, false), [step]);

  // Global ArrowLeft / ArrowRight keyboard shortcuts for instant scene switching
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "ArrowRight") {
        e.preventDefault();
        nextManual();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevManual();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [nextManual, prevManual]);

  // Pause rotation invisibly while tab is backgrounded.
  useEffect(() => {
    const onVisibilityChange = () => {
      setHidden(document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  // Warm both adjacent scenes 1.2s after each view so both left & right arrow switches are crisp.
  useEffect(() => {
    const nextIdx = (index + 1) % scenes.length;
    const prevIdx = (index - 1 + scenes.length) % scenes.length;
    const timer = window.setTimeout(() => {
      markLoaded([nextIdx, prevIdx]);
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [index, scenes.length, markLoaded]);

  // Reset the interval whenever `index` changes manually so a scene you just picked stays put.
  useEffect(() => {
    if (paused || hidden) return;
    const id = window.setInterval(nextAuto, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [index, nextAuto, paused, hidden]);

  const active = scenes[index];
  const prevIdx = (index - 1 + scenes.length) % scenes.length;
  const nextIdx = (index + 1) % scenes.length;

  return (
    <>
      <div
        className={`${s.backdrop} ${instant ? s.instant : ""}`}
        aria-hidden="true"
        style={{ backgroundImage: `url("${active.lqip}")` }}
      >
        {scenes.map((scene, i) => {
          if (!loadedIndices.includes(i)) return null;
          const isActive = i === index;
          const isHero = i === 0;
          const avifSrcSet = `${asset(`/scenes/${scene.slug}-1920.avif`)} 1920w, ${asset(`/scenes/${scene.slug}-3840.avif`)} 3840w`;
          const webpSrcSet = `${asset(`/scenes/${scene.slug}-1280.webp`)} 1280w, ${asset(`/scenes/${scene.slug}-1920.webp`)} 1920w, ${asset(`/scenes/${scene.slug}-3840.webp`)} 3840w`;

          return (
            <div
              key={scene.id}
              className={`${s.slide} ${isActive ? s.active : ""}`}
              style={{ backgroundImage: `url("${scene.lqip}")` }}
            >
              <picture className={s.picture}>
                <source type="image/avif" srcSet={avifSrcSet} sizes="100vw" />
                <source type="image/webp" srcSet={webpSrcSet} sizes="100vw" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset(`/scenes/${scene.slug}-1920.webp`)}
                  alt={scene.alt}
                  className={s.photo}
                  style={{ objectPosition: scene.position ?? "center center" }}
                  loading="eager"
                  decoding={isHero ? "sync" : "async"}
                  fetchPriority={isHero ? "high" : "low"}
                />
              </picture>
            </div>
          );
        })}
        <div className={s.vignette} />
      </div>

      <aside className={s.hud} aria-label="Background location controls">
        <p className={s.eyebrow}>{site.scenesCaption}</p>
        <div
          className={s.pill}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <button
            type="button"
            className={s.navBtn}
            onClick={prevManual}
            onMouseEnter={() => markLoaded([prevIdx])}
            aria-label={`Previous location: ${scenes[prevIdx].landmark}, ${scenes[prevIdx].city}`}
            title="Previous location (←)"
          >
            <ChevronLeftIcon />
          </button>

          <div className={s.labelTrack} aria-live="polite">
            <span
              key={active.id}
              className={`${s.labelSwap} ${instant ? "" : direction > 0 ? s.fromRight : s.fromLeft}`}
            >
              <span className={s.landmark}>{active.landmark}</span>
              <span className={s.city}>{active.city}</span>
            </span>
          </div>

          <button
            type="button"
            className={s.navBtn}
            onClick={nextManual}
            onMouseEnter={() => markLoaded([nextIdx])}
            aria-label={`Next location: ${scenes[nextIdx].landmark}, ${scenes[nextIdx].city}`}
            title="Next location (→)"
          >
            <ChevronRightIcon />
          </button>
        </div>
      </aside>
    </>
  );
}
