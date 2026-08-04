"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Info, RotateCcw, ShieldCheck } from "lucide-react";
import type { CalculatorDefinition, FieldDefinition } from "@/lib/types";
import { calculate } from "@/lib/calculations";

export function CalculatorExperience({
  calculator
}: {
  calculator: CalculatorDefinition;
}) {
  const defaults = useMemo(
    () =>
      Object.fromEntries(
        calculator.fields.map((field) => [field.key, String(field.defaultValue)])
      ),
    [calculator]
  );
  const [values, setValues] = useState<Record<string, string>>(defaults);
  const numericValues = Object.fromEntries(
    calculator.fields.map((field) => {
      const raw = values[field.key];
      return [field.key, raw?.trim() === "" ? Number.NaN : Number(raw)];
    })
  );
  const result = calculate(calculator.slug, numericValues);
  const errors = Object.fromEntries(
    calculator.fields.map((field) => [field.key, fieldError(field)])
  );

  function updateValue(key: string, rawValue: string) {
    setValues((current) => ({
      ...current,
      [key]: rawValue
    }));
  }

  function fieldError(field: FieldDefinition) {
    const raw = values[field.key];
    if (!raw || raw.trim() === "") return "Enter a value.";
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return "Enter a valid number.";
    if (parsed < field.min || parsed > field.max) {
      return `Use a value from ${field.min.toLocaleString("en-IN")} to ${field.max.toLocaleString("en-IN")}.`;
    }
    return "";
  }

  return (
    <div className="calculator-shell">
      <div className="calculator-inputs">
        <div className="calculator-panel-heading">
          <div>
            <span className="eyebrow">Your inputs</span>
            <h2>Enter your household details</h2>
          </div>
          <button
            type="button"
            className="reset-button"
            onClick={() => setValues(defaults)}
          >
            <RotateCcw size={15} aria-hidden="true" /> Reset
          </button>
        </div>
        <div className="field-grid">
          {calculator.fields.map((field) => (
            <label className="field" key={field.key}>
              <span className="field-label">
                {field.label}
                {field.help && (
                  <span className="field-help" title={field.help}>
                    <Info size={14} aria-hidden="true" />
                  </span>
                )}
              </span>
              <span className="input-wrap">
                <input
                  type="number"
                  inputMode="decimal"
                  value={values[field.key]}
                  min={field.min}
                  max={field.max}
                  step={field.step ?? 1}
                  onChange={(event) =>
                    updateValue(field.key, event.currentTarget.value)
                  }
                  aria-describedby={`${field.key}-range${field.help ? ` ${field.key}-help` : ""}${errors[field.key] ? ` ${field.key}-error` : ""}`}
                  aria-invalid={Boolean(errors[field.key])}
                />
                {field.unit && <span>{field.unit}</span>}
              </span>
              <small id={`${field.key}-range`}>
                Range: {field.min.toLocaleString("en-IN")}–{field.max.toLocaleString("en-IN")}
              </small>
              {field.help && <small id={`${field.key}-help`}>{field.help}</small>}
              {errors[field.key] && (
                <small className="field-error" id={`${field.key}-error`}>
                  {errors[field.key]}
                </small>
              )}
            </label>
          ))}
        </div>
        <div className="privacy-note">
          <ShieldCheck size={18} aria-hidden="true" />
          <span>Your numbers stay in this browser. Nothing is uploaded.</span>
        </div>
      </div>

      <section
        className="result-card"
        aria-live="polite"
        aria-atomic="true"
        data-valid={Object.values(errors).every((error) => !error)}
      >
        <span className="eyebrow eyebrow-light">Your estimate</span>
        <p className="result-label">{result.headline}</p>
        <p className="result-primary">{result.primary}</p>
        <p className="result-summary">{result.summary}</p>
        <div className="result-metrics">
          {result.metrics.map((metric) => (
            <div key={metric.label}>
              <span>{metric.label}</span>
              <strong>{metric.value}</strong>
            </div>
          ))}
        </div>
        <div className="result-assumptions">
          <h3>Keep in mind</h3>
          {result.assumptions.map((assumption) => (
            <p key={assumption}>
              <CheckCircle2 size={15} aria-hidden="true" />
              {assumption}
            </p>
          ))}
        </div>
      </section>
    </div>
  );
}
