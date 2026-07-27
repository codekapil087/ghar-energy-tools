import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CalculatorDefinition } from "@/lib/types";
import { ToolIcon } from "./ToolIcon";

export function CalculatorCard({
  calculator
}: {
  calculator: CalculatorDefinition;
}) {
  return (
    <Link href={`/tools/${calculator.slug}`} className="tool-card">
      <span className="tool-card-icon">
        <ToolIcon name={calculator.icon} />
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
