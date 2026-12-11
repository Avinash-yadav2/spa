"use client";

import type { ReactNode } from "react";
import { openPlanner, type PlanPreset } from "./VisitPlanner";

export default function PlanButton({
  preset,
  className = "btn-gold",
  children = "Plan your visit",
}: { preset?: PlanPreset; className?: string; children?: ReactNode }) {
  return (
    <button type="button" onClick={() => openPlanner(preset)} className={className}>
      {children}
    </button>
  );
}
