"use client";

import Image from "next/image";
import { ArrowUpRight, FileCheck2, FileText, MessageSquare, Pause, Play, RotateCcw, ScanSearch } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CtaLink } from "@/components/site/cta-link";
import styles from "./home.module.css";

const icons = [MessageSquare, ScanSearch, FileCheck2];
const motionQuery = "(prefers-reduced-motion: no-preference)";

function listenToMotion(notify: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

type RelayProps = {
  name: string;
  artifact: { title: string; href: string };
  stages: { label: string; line: string }[];
  playback: { pause: string; play: string; replay: string };
};

export function TeamRelay({ name, artifact, stages, playback }: RelayProps) {
  const frame = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [stage, setStage] = useState(0);
  const [requested, setRequested] = useState<boolean | null>(null);
  const motion = useSyncExternalStore(listenToMotion, () => window.matchMedia(motionQuery).matches, () => false);
  const finished = stage === stages.length - 1;
  const playing = (requested ?? motion) && !finished;
  const Icon = icons[stage];
  const PlaybackIcon = finished ? RotateCcw : playing ? Pause : Play;

  useEffect(() => {
    const target = frame.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible) return;
    const timer = window.setTimeout(() => setStage(stage + 1), 3200);
    return () => window.clearTimeout(timer);
  }, [playing, stage, visible]);

  function togglePlayback() {
    if (finished) setStage(0);
    setRequested(finished || !playing);
  }

  return (
    <figure ref={frame} className={styles.relay} data-stage={stage} aria-label={name}>
      <div className={styles.stageImage}>
        <picture>
          <source media="(max-width: 700px)" srcSet="/agent-team/studio-small.webp" />
          <Image src="/agent-team/studio.webp" alt="" width={1440} height={960} unoptimized loading="eager" fetchPriority="high" />
        </picture>
        {stage === 1 && <span aria-hidden="true" className={styles.sourceStack}><i /><i /><ScanSearch size={20} /></span>}
        {finished && <CtaLink href={artifact.href} product="app" destination="walkthrough" location="hero_delivered_file" className={styles.receivedFile}>
          <span><FileText size={14} aria-hidden="true" /><bdi dir="ltr">notes.md</bdi><ArrowUpRight size={14} aria-hidden="true" /></span>
          <strong>{artifact.title}</strong>
        </CtaLink>}
        <i key={stage} className={styles.optics} aria-hidden="true" />
      </div>
      <figcaption className={styles.console}>
        <div className={styles.relayHeader}>
          <span className={styles.caption}>{name}</span>
          <button type="button" className={styles.playback} onClick={togglePlayback}
            aria-label={finished ? playback.replay : playing ? playback.pause : playback.play}>
            <PlaybackIcon aria-hidden="true" size={14} />
          </button>
        </div>
        <p key={stage} className={styles.status}><Icon size={19} aria-hidden="true" />{stages[stage].line}</p>
        <div className={styles.steps} role="group" aria-label={name}>
          {stages.map(({ label }, i) => (
            <button type="button" key={label} aria-pressed={stage === i} onClick={() => { setRequested(false); setStage(i); }}>
              <span className={styles.track} data-past={i < stage} aria-hidden="true" />{label}
            </button>
          ))}
        </div>
      </figcaption>
    </figure>
  );
}
