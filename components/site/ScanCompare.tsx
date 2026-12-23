"use client";

import Image from "next/image";
import { useState } from "react";

const SCANS = [
  { id: "xray", tab: "Chest X-ray", task: "Classifies the whole image", alt: "Chest X-ray", result: "labelled Covid by the model", at: "50% 50%" },
  { id: "cells", tab: "Blood cells", task: "Finds each cell", alt: "Blood smear", result: "with red and white cells boxed", at: "50% 0%" },
  { id: "scan", tab: "Ultrasound", task: "Outlines the area", alt: "Breast ultrasound", result: "with two regions outlined in green", at: "100% 50%" },
];
const SIZES = "(max-width: 900px) 100vw, 680px";

export default function ScanCompare() {
  const [index, setIndex] = useState(1);
  const [split, setSplit] = useState(45);
  const scan = SCANS[index];

  return (
    <div className="scan">
      <div className="scan-tabs" role="group" aria-label="Choose a scan">
        {SCANS.map((s, i) => (
          <button key={s.id} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>{s.tab}</button>
        ))}
      </div>
      <div className="scan-stage" style={{ "--split": `${split}%` } as React.CSSProperties}>
        <Image key={`${scan.id}-out`} src={`/work/${scan.id}-out.webp`} alt={`${scan.alt} ${scan.result}`} fill sizes={SIZES} style={{ objectPosition: scan.at }} />
        <Image key={`${scan.id}-in`} className="scan-before" src={`/work/${scan.id}-in.webp`} alt={`${scan.alt} before the model runs`} fill sizes={SIZES} style={{ objectPosition: scan.at }} />
        <span className="scan-handle" aria-hidden="true" />
        <input type="range" min={0} max={100} value={split} onChange={(e) => setSplit(+e.target.value)} aria-label="Slide between the original scan and the model's result" />
      </div>
      <p className="scan-key"><span>Original scan</span><b>{scan.task}</b><span>Model output</span></p>
    </div>
  );
}
