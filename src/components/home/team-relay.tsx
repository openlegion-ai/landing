"use client";

import { Braces, Check, Layers2, Pause, Play, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { EmbedScene } from "./embed-scene";
import { WorkspaceScene } from "./workspace-scene";
import styles from "./team-relay.module.css";

const durations = [3500, 4600, 1800];
const motionQuery = "(prefers-reduced-motion: no-preference)";
const products = ["app", "platform"] as const;
type Product = typeof products[number];

function listenToMotion(notify: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

type RelayProps = {
  name: string;
  products: Record<Product, string>;
  stages: Record<Product, [string, string, string]>;
  playback: { pause: string; play: string; replay: string };
};

export function TeamRelay({ name, products: names, stages, playback }: RelayProps) {
  const id = useId();
  const panels = useRef<HTMLDivElement>(null);
  const clock = useRef({ product: "app" as Product, stage: 0, remaining: durations[0] });
  const [product, setProduct] = useState<Product>("app");
  const [visible, setVisible] = useState(false);
  const [stage, setStage] = useState(0);
  const [ended, setEnded] = useState(false);
  const [revision, setRevision] = useState(0);
  const [requested, setRequested] = useState<boolean | null>(null);
  const motion = useSyncExternalStore(listenToMotion, () => window.matchMedia(motionQuery).matches, () => false);
  const playing = (requested ?? motion) && !ended;
  const running = visible && playing;
  const PlaybackIcon = ended ? RotateCcw : playing ? Pause : Play;
  const last = durations.length - 1;
  // SSR and reduced-motion visitors start with the complete, inspectable example.
  const still = requested === null && !motion;
  const currentStage = still ? last : stage;

  useEffect(() => {
    if (!panels.current) return;
    let onScreen = false;
    const update = () => setVisible(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting && entry.intersectionRatio >= .25;
      update();
    }, { threshold: [0, .25] });
    observer.observe(panels.current);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  const startExample = useCallback((next: Product) => {
    clock.current = { product: next, stage: 0, remaining: durations[0] };
    setProduct(next);
    setRevision((n) => n + 1);
    setStage(0);
    setEnded(false);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      if (/^#(?:department|workflow)-(?:sales|ops|research)$/.test(window.location.hash)) {
        startExample("app");
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [startExample]);

  useEffect(() => {
    if (clock.current.stage !== stage || clock.current.product !== product) {
      clock.current = { product, stage, remaining: durations[stage] };
    }
    if (!running) return;
    const active = clock.current;
    const start = performance.now();
    const timer = window.setTimeout(() => {
      if (stage === last) setEnded(true);
      else setStage(stage + 1);
    }, active.remaining);
    return () => {
      window.clearTimeout(timer);
      active.remaining = Math.max(0, active.remaining - (performance.now() - start));
    };
  }, [last, product, running, stage, revision]);

  function togglePlayback() {
    if (ended || still) {
      setStage(0);
      setEnded(false);
    }
    setRequested(ended || !playing);
  }

  function selectStage(index: number) {
    setRequested(false);
    setStage(index);
    setEnded(index === last);
  }

  return (
    <figure className={styles.relay} data-stage={currentStage} data-running={running} data-product={product} aria-label={name}>
      <figcaption className={styles.header}>
        <fieldset className={styles.products} aria-label={name}>
          {products.map((key) => {
            const Icon = key === "app" ? Layers2 : Braces;
            return (
              <label key={key}>
                <input type="radio" name={`${id}-product`} value={key} checked={product === key}
                  onChange={() => startExample(key)} aria-controls={`${id}-${key}`} />
                <span><Icon size={16} aria-hidden="true" />{names[key]}</span>
              </label>
            );
          })}
        </fieldset>
        <span className={styles.example}>{name}</span>
      </figcaption>
      <div className={styles.steps} role="group" aria-label={names[product]}>
        <div className={styles.stages}>
          {stages[product].map((label, index) => (
            <button type="button" key={label} aria-pressed={currentStage === index} data-past={index < currentStage}
              onClick={() => selectStage(index)}>
              <span className={styles.stepMark} aria-hidden="true">{index < currentStage && <Check size={10} />}</span>{label}
            </button>
          ))}
        </div>
        <button type="button" className={styles.playback} onClick={togglePlayback}
          aria-label={ended ? playback.replay : playing ? playback.pause : playback.play}
          title={ended ? playback.replay : playing ? playback.pause : playback.play}>
          <PlaybackIcon aria-hidden="true" size={15} />
        </button>
      </div>
      <div className={styles.panels} ref={panels}>
        <div id={`${id}-app`} className={styles.appPanel}>
          <WorkspaceScene stage={product === "app" ? currentStage : last} running={product === "app" && running && motion}
            onChangeDepartment={() => startExample("app")} />
        </div>
        <div id={`${id}-platform`} className={styles.platformPanel}>
          <EmbedScene stage={product === "platform" ? currentStage : last} running={product === "platform" && running && motion} />
        </div>
      </div>
    </figure>
  );
}
