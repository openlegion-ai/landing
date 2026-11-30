"use client";

import { Activity, ArrowUpRight, FileCheck2, MessageSquare, Pause, Play, RotateCcw, ScanSearch } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CtaLink } from "@/components/site/cta-link";
import { RelayField } from "./relay-field";
import styles from "./team-relay.module.css";

const icons = [MessageSquare, ScanSearch, FileCheck2];
const durations = [3400, 3800, 1600];
const motionQuery = "(prefers-reduced-motion: no-preference)";

function listenToMotion(notify: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

type RelayProps = {
  name: string;
  app: string;
  platform: string;
  artifactHref: string;
  stages: { label: string; caption: string; line: string }[];
  playback: { pause: string; play: string; replay: string };
};

export function TeamRelay({ name, app, platform, artifactHref, stages, playback }: RelayProps) {
  const frame = useRef<HTMLElement>(null);
  const clock = useRef({ stage: -1, remaining: 0 });
  const [visible, setVisible] = useState(false);
  const [stage, setStage] = useState(0);
  const [ended, setEnded] = useState(false);
  const [requested, setRequested] = useState<boolean | null>(null);
  const motion = useSyncExternalStore(listenToMotion, () => window.matchMedia(motionQuery).matches, () => false);
  const playing = (requested ?? motion) && !ended;
  const running = visible && playing;
  const PlaybackIcon = ended ? RotateCcw : playing ? Pause : Play;
  const last = stages.length - 1;

  useEffect(() => {
    if (!frame.current) return;
    let onScreen = false;
    const update = () => setVisible(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    observer.observe(frame.current);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => {
    if (clock.current.stage !== stage) clock.current = { stage, remaining: durations[stage] };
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
  }, [last, running, stage]);

  function togglePlayback() {
    if (ended) {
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
    <figure ref={frame} className={styles.relay} data-stage={stage} data-running={running} aria-label={name}>
      <figcaption className={styles.header}>
        <span className={styles.app}><Activity className={styles.mark} size={18} aria-hidden="true" />{app}</span>
        <span className={styles.example}>{name}</span>
        <button type="button" className={styles.playback} onClick={togglePlayback}
          aria-label={ended ? playback.replay : playing ? playback.pause : playback.play}>
          <PlaybackIcon aria-hidden="true" size={15} />
        </button>
      </figcaption>
      <div className={styles.diagram}>
        <RelayField moving={running && motion} />
        <span className={styles.engineName}>{platform}</span>
      </div>
      <div className={styles.controls} role="group" aria-label={name}>
        {stages.map(({ label }, index) => (
          <button type="button" key={label} aria-pressed={stage === index}
            data-past={index < stage} onClick={() => selectStage(index)}>
            <i className={styles.tick} aria-hidden="true" />{label}
          </button>
        ))}
      </div>
      <div className={styles.readout}>
        {stages.map(({ label, caption, line }, index) => {
          const Icon = icons[index];
          const delivered = index === last;
          return (
            <div key={label} className={styles.row} data-active={stage === index}
              aria-hidden={stage === index ? undefined : true} inert={stage !== index}>
              <span className={styles.statusIcon}><Icon size={18} aria-hidden="true" /></span>
              <div className={styles.content}>
                <small>{delivered ? <bdi dir="ltr">{caption}</bdi> : caption}</small>
                {delivered
                  ? <CtaLink href={artifactHref} product="app" destination="walkthrough" location="hero_delivered_file"
                      className={styles.file}>{line}<ArrowUpRight size={17} aria-hidden="true" /></CtaLink>
                  : <p>{line}</p>}
              </div>
            </div>
          );
        })}
      </div>
    </figure>
  );
}
