export type CalculatorCategory =
  | "Electricity"
  | "Solar"
  | "Backup power"
  | "Cooling"
  | "EV & heating";

export type FieldDefinition = {
  key: string;
  label: string;
  unit?: string;
  defaultValue: number;
  min: number;
  max: number;
  step?: number;
  help?: string;
};

export type ResultMetric = {
  label: string;
  value: string;
};

export type CalculationResult = {
  headline: string;
  primary: string;
  summary: string;
  metrics: ResultMetric[];
  assumptions: string[];
};

export type CalculatorDefinition = {
  slug: string;
  title: string;
  shortTitle: string;
  category: CalculatorCategory;
  icon: string;
  description: string;
  intro: string;
  formulaNote: string;
  fields: FieldDefinition[];
  featured?: boolean;
};
