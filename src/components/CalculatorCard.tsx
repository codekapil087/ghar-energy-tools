import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CalculatorDefinition } from "@/lib/types";
import { ToolIcon } from "./ToolIcon";

export function CalculatorCard({
  calculator,
  priority = false
}: {
  calculator: CalculatorDefinition;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/tools/${calculator.slug}`}
      className={priority ? "tool-card tool-card-priority" : "tool-card"}
      aria-label={`${calculator.title}. Available now.`}
    >
      <span className="tool-card-topline">
        <span className="tool-card-icon">
          <ToolIcon name={calculator.icon} />
        </span>
        <span className="tool-card-status">Available now</span>
      </span>
      <span className="tool-card-category">{calculator.category}</span>
      <h3>{calculator.shortTitle}</h3>
      <p>{calculator.description}</p>
      <span className="tool-card-link">
        Calculate now <ArrowUpRight size={16} aria-hidden="true" />
      </span>
    </Link>
  );
}
