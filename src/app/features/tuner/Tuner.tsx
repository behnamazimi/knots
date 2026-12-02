import { useState } from "react";
import { useSearchParams } from "react-router";
import type { RopePhysics } from "../../../engine/sim/rope";
import { useIsClient } from "../../shared/hooks";
import { SLIDERS, physicsFromParams, writePhysics } from "./physicsParams";
import styles from "./tuner.module.css";

/**
 * The material playground, shown with `?tune` in the URL: a slider per rope constant. Letting go
 * of a slider writes the values to the URL, which re-bakes the knot and keeps them for a share.
 */
export function Tuner({ base }: { base: RopePhysics }) {
  const [params, setParams] = useSearchParams();
  // Prerendered pages have no query string, so the panel only exists in the browser.
  if (!useIsClient() || !params.has("tune")) return null;
  return <TunerPanel initial={physicsFromParams(params, base)} base={base} onApply={apply} />;

  function apply(physics: RopePhysics) {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        writePhysics(next, physics, base);
        return next;
      },
      { replace: true, preventScrollReset: true },
    );
  }
}

function TunerPanel({
  initial,
  base,
  onApply,
}: {
  initial: RopePhysics;
  base: RopePhysics;
  onApply: (p: RopePhysics) => void;
}) {
  const [physics, setPhysics] = useState(initial);
  return (
    <section className={styles.tuner} aria-label="Rope material">
      <h2>Rope material</h2>
      {SLIDERS.map(({ key, label, min, max, step }) => (
        <label key={key} data-changed={physics[key] !== base[key]}>
          <span>{label}</span>
          <output>{physics[key]}</output>
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={physics[key]}
            onChange={(e) => setPhysics({ ...physics, [key]: Number(e.target.value) })}
            onPointerUp={() => onApply(physics)}
            onKeyUp={() => onApply(physics)}
          />
        </label>
      ))}
      <button
        type="button"
        onClick={() => {
          setPhysics(base);
          onApply(base);
        }}
      >
        Reset to defaults
      </button>
    </section>
  );
}
