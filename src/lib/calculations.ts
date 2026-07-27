import type { CalculationResult } from "./types";

export type CalculatorValues = Record<string, number>;

const inr = (value: number, maximumFractionDigits = 0) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits
  }).format(Number.isFinite(value) ? value : 0);

const number = (value: number, digits = 1) =>
  new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: digits
  }).format(Number.isFinite(value) ? value : 0);

const pct = (value: number) => `${number(value, 1)}%`;
const value = (values: CalculatorValues, key: string) => values[key] ?? 0;
const fraction = (values: CalculatorValues, key: string) =>
  value(values, key) / 100;

const electricityBill = (v: CalculatorValues): CalculationResult => {
  const monthly = value(v, "units") * value(v, "tariff") + value(v, "fixed");
  return {
    headline: "Estimated monthly bill",
    primary: inr(monthly),
    summary: `At ${number(value(v, "units"))} units a month, your estimated annual electricity spend is ${inr(monthly * 12)}.`,
    metrics: [
      { label: "Energy charge", value: inr(value(v, "units") * value(v, "tariff")) },
      { label: "Fixed charge", value: inr(value(v, "fixed")) },
      { label: "Annual estimate", value: inr(monthly * 12) }
    ],
    assumptions: [
      "Uses one blended per-unit tariff entered by you.",
      "Taxes, slabs, fuel surcharges and rebates are not separately modelled."
    ]
  };
};

const applianceCost = (v: CalculatorValues): CalculationResult => {
  const kwh = (value(v, "watts") * value(v, "hours") * value(v, "days")) / 1000;
  const cost = kwh * value(v, "tariff");
  return {
    headline: "Estimated monthly running cost",
    primary: inr(cost),
    summary: `This appliance may use about ${number(kwh)} kWh over ${number(value(v, "days"), 0)} days.`,
    metrics: [
      { label: "Monthly energy", value: `${number(kwh)} kWh` },
      { label: "Daily cost", value: inr(cost / Math.max(value(v, "days"), 1), 1) },
      { label: "Annual cost", value: inr(cost * 12) }
    ],
    assumptions: [
      "Rated wattage is treated as steady consumption while the appliance is on.",
      "Cycling loads such as refrigerators and air conditioners may vary."
    ]
  };
};

const solarSize = (v: CalculatorValues): CalculationResult => {
  const daily = value(v, "monthlyUnits") / 30;
  const kw = daily / Math.max(value(v, "sunHours") * fraction(v, "performance"), 0.01);
  const roof = kw * value(v, "areaPerKw");
  return {
    headline: "Indicative solar system size",
    primary: `${number(kw, 2)} kW`,
    summary: `A system near ${number(kw, 2)} kW could offset the entered monthly consumption under your sunlight and performance assumptions.`,
    metrics: [
      { label: "Daily demand", value: `${number(daily)} kWh` },
      { label: "Indicative roof area", value: `${number(roof, 0)} sq ft` },
      { label: "Annual target", value: `${number(value(v, "monthlyUnits") * 12, 0)} kWh` }
    ],
    assumptions: [
      "This is an energy-balance estimate, not an installation design.",
      "Shading, orientation, inverter sizing and local approvals need a site survey."
    ]
  };
};

const solarGeneration = (v: CalculatorValues): CalculationResult => {
  const annual =
    value(v, "systemKw") *
    value(v, "sunHours") *
    365 *
    fraction(v, "performance");
  return {
    headline: "Estimated annual generation",
    primary: `${number(annual, 0)} kWh`,
    summary: `That is an average of about ${number(annual / 12, 0)} kWh per month.`,
    metrics: [
      { label: "Daily average", value: `${number(annual / 365)} kWh` },
      { label: "Monthly average", value: `${number(annual / 12, 0)} kWh` },
      { label: "Performance ratio", value: pct(value(v, "performance")) }
    ],
    assumptions: [
      "Uses your peak-sun-hours and performance ratio inputs.",
      "Actual generation changes with weather, shading, orientation and maintenance."
    ]
  };
};

const solarPayback = (v: CalculatorValues): CalculationResult => {
  const netCost = Math.max(value(v, "systemCost") - value(v, "upfrontBenefit"), 0);
  const annualSavings = value(v, "annualGeneration") * value(v, "tariff");
  const payback = annualSavings > 0 ? netCost / annualSavings : 0;
  return {
    headline: "Simple payback estimate",
    primary: `${number(payback, 1)} years`,
    summary: `The entered net cost is ${inr(netCost)} and first-year bill savings are estimated at ${inr(annualSavings)}.`,
    metrics: [
      { label: "Net upfront cost", value: inr(netCost) },
      { label: "First-year savings", value: inr(annualSavings) },
      { label: "20-year simple savings", value: inr(annualSavings * 20 - netCost) }
    ],
    assumptions: [
      "Simple payback excludes financing, degradation, maintenance and tariff changes.",
      "Enter only a benefit or subsidy you have independently verified."
    ]
  };
};

const rooftopArea = (v: CalculatorValues): CalculationResult => {
  const usable = value(v, "roofArea") * fraction(v, "usablePercent");
  const kw = usable / Math.max(value(v, "areaPerKw"), 1);
  return {
    headline: "Indicative rooftop capacity",
    primary: `${number(kw, 2)} kW`,
    summary: `${number(usable, 0)} sq ft of the entered roof area is treated as usable.`,
    metrics: [
      { label: "Usable area", value: `${number(usable, 0)} sq ft` },
      { label: "Panels at 550 W", value: `${Math.floor(kw / 0.55)} panels` },
      { label: "Area allowance", value: `${number(value(v, "areaPerKw"), 0)} sq ft/kW` }
    ],
    assumptions: [
      "Access paths, setbacks, shade and structural limits must be checked on site.",
      "Panel count is illustrative and uses 550 W modules."
    ]
  };
};

const subsidy = (v: CalculatorValues): CalculationResult => {
  const estimated = Math.min(
    value(v, "systemCost") * fraction(v, "subsidyRate"),
    value(v, "cap")
  );
  return {
    headline: "User-entered benefit estimate",
    primary: inr(estimated),
    summary: `After the entered benefit, the indicative out-of-pocket cost is ${inr(Math.max(value(v, "systemCost") - estimated, 0))}.`,
    metrics: [
      { label: "Entered rate", value: pct(value(v, "subsidyRate")) },
      { label: "Entered cap", value: inr(value(v, "cap")) },
      { label: "Net indicative cost", value: inr(Math.max(value(v, "systemCost") - estimated, 0)) }
    ],
    assumptions: [
      "No government rate is built in; verify eligibility and current values on an official portal.",
      "This calculator applies the lower of your percentage result and entered cap."
    ]
  };
};

const inverterVa = (v: CalculatorValues): CalculationResult => {
  const va =
    (value(v, "loadWatts") * value(v, "safetyFactor")) /
    Math.max(value(v, "powerFactor"), 0.1);
  return {
    headline: "Minimum indicative inverter rating",
    primary: `${number(va, 0)} VA`,
    summary: `Consider the next standard size above ${number(va, 0)} VA, after checking surge loads.`,
    metrics: [
      { label: "Connected load", value: `${number(value(v, "loadWatts"), 0)} W` },
      { label: "Design headroom", value: `${number((value(v, "safetyFactor") - 1) * 100, 0)}%` },
      { label: "Approx. kVA", value: `${number(va / 1000, 2)} kVA` }
    ],
    assumptions: [
      "Motor and compressor starting surges may require a larger inverter.",
      "Verify continuous and surge ratings with the manufacturer."
    ]
  };
};

const batteryCapacity = (v: CalculatorValues): CalculationResult => {
  const ah =
    (value(v, "loadWatts") * value(v, "hours")) /
    Math.max(
      value(v, "voltage") * fraction(v, "dod") * fraction(v, "efficiency"),
      0.01
    );
  return {
    headline: "Indicative battery capacity",
    primary: `${number(ah, 0)} Ah`,
    summary: `At ${number(value(v, "voltage"), 0)} V, the nominal stored energy is about ${number((ah * value(v, "voltage")) / 1000, 2)} kWh.`,
    metrics: [
      { label: "Backup energy needed", value: `${number((value(v, "loadWatts") * value(v, "hours")) / 1000, 2)} kWh` },
      { label: "Depth of discharge", value: pct(value(v, "dod")) },
      { label: "System efficiency", value: pct(value(v, "efficiency")) }
    ],
    assumptions: [
      "Battery capacity and performance vary with chemistry, age and discharge rate.",
      "Use a qualified installer for cable, fuse and battery-bank design."
    ]
  };
};

const batteryBackup = (v: CalculatorValues): CalculationResult => {
  const hours =
    (value(v, "voltage") *
      value(v, "capacityAh") *
      fraction(v, "dod") *
      fraction(v, "efficiency")) /
    Math.max(value(v, "loadWatts"), 1);
  return {
    headline: "Estimated backup time",
    primary: `${number(hours, 1)} hours`,
    summary: `The usable energy under your assumptions is about ${number((hours * value(v, "loadWatts")) / 1000, 2)} kWh.`,
    metrics: [
      { label: "Nominal energy", value: `${number((value(v, "voltage") * value(v, "capacityAh")) / 1000, 2)} kWh` },
      { label: "Usable energy", value: `${number((hours * value(v, "loadWatts")) / 1000, 2)} kWh` },
      { label: "Connected load", value: `${number(value(v, "loadWatts"), 0)} W` }
    ],
    assumptions: [
      "Real backup time can be lower due to ageing, temperature and high discharge rates.",
      "Do not exceed the inverter or battery manufacturer's current limits."
    ]
  };
};

const acTonnage = (v: CalculatorValues): CalculationResult => {
  const base = value(v, "roomArea") / Math.max(value(v, "areaPerTon"), 1);
  const sunFactor = 1 + value(v, "sunExposure") / 100;
  const occupancy = 1 + Math.max(value(v, "occupants") - 2, 0) * 0.05;
  const tonnes = base * sunFactor * occupancy;
  return {
    headline: "Rough cooling capacity",
    primary: `${number(tonnes, 2)} ton`,
    summary: `Use this as a shortlisting estimate, then confirm heat load and equipment selection with an HVAC professional.`,
    metrics: [
      { label: "Base area estimate", value: `${number(base, 2)} ton` },
      { label: "Sun adjustment", value: `+${number(value(v, "sunExposure"), 0)}%` },
      { label: "Cooling equivalent", value: `${number(tonnes * 3.517, 1)} kW` }
    ],
    assumptions: [
      "Room height, insulation, glazing, climate and floor level can materially change the result.",
      "This is not a substitute for a formal heat-load calculation."
    ]
  };
};

const acCost = (v: CalculatorValues): CalculationResult => {
  const kwh =
    (value(v, "tonnage") *
      value(v, "wattsPerTon") *
      value(v, "hours") *
      value(v, "days") *
      fraction(v, "dutyCycle")) /
    1000;
  const cost = kwh * value(v, "tariff");
  return {
    headline: "Estimated monthly AC cost",
    primary: inr(cost),
    summary: `Estimated monthly AC consumption is ${number(kwh, 0)} kWh at the entered duty cycle.`,
    metrics: [
      { label: "Monthly energy", value: `${number(kwh, 0)} kWh` },
      { label: "Daily average", value: inr(cost / Math.max(value(v, "days"), 1), 1) },
      { label: "Seasonal (4 months)", value: inr(cost * 4) }
    ],
    assumptions: [
      "The duty cycle approximates how often the compressor draws the entered power.",
      "Actual inverter AC use changes with set point, weather and room heat gain."
    ]
  };
};

const evCharging = (v: CalculatorValues): CalculationResult => {
  const batteryAdded = value(v, "batteryKwh") * fraction(v, "chargeAdded");
  const gridEnergy = batteryAdded / Math.max(fraction(v, "efficiency"), 0.01);
  const sessionCost = gridEnergy * value(v, "tariff");
  const monthly = sessionCost * value(v, "sessions");
  return {
    headline: "Estimated monthly home-charging cost",
    primary: inr(monthly),
    summary: `Each charging session draws about ${number(gridEnergy, 1)} kWh from the wall and costs ${inr(sessionCost, 1)}.`,
    metrics: [
      { label: "Energy per session", value: `${number(gridEnergy, 1)} kWh` },
      { label: "Cost per session", value: inr(sessionCost, 1) },
      { label: "Annual estimate", value: inr(monthly * 12) }
    ],
    assumptions: [
      "Charging losses are represented by the efficiency entered by you.",
      "Time-of-day charges, battery preconditioning and public charging are excluded."
    ]
  };
};

const geyserCost = (v: CalculatorValues): CalculationResult => {
  const thermalKwh =
    (value(v, "litres") * value(v, "temperatureRise") * 4.186) / 3600;
  const electricalKwh = thermalKwh / Math.max(fraction(v, "efficiency"), 0.01);
  const monthly = electricalKwh * value(v, "uses") * 30;
  const cost = monthly * value(v, "tariff");
  return {
    headline: "Estimated monthly water-heating cost",
    primary: inr(cost),
    summary: `Heating the entered water volume may use about ${number(electricalKwh, 2)} kWh per cycle.`,
    metrics: [
      { label: "Energy per cycle", value: `${number(electricalKwh, 2)} kWh` },
      { label: "Monthly energy", value: `${number(monthly, 1)} kWh` },
      { label: "Annual estimate", value: inr(cost * 12) }
    ],
    assumptions: [
      "Assumes 1 litre of water has approximately 1 kg of mass.",
      "Standing losses, pipe losses and thermostat cycling are not separately modelled."
    ]
  };
};

const systemComparison = (v: CalculatorValues): CalculationResult => {
  const gridMonthly = value(v, "monthlyUnits") * value(v, "tariff");
  const backupKwh =
    value(v, "backupLoadKw") * value(v, "outageHours") * 30;
  const generatorMonthly = backupKwh * value(v, "generatorCost");
  const solarAnnualGeneration =
    value(v, "solarKw") *
    value(v, "sunHours") *
    365 *
    fraction(v, "solarPerformance");
  const solarAnnualSavings =
    Math.min(solarAnnualGeneration, value(v, "monthlyUnits") * 12) *
    value(v, "tariff");
  const solarPaybackYears =
    solarAnnualSavings > 0 ? value(v, "solarCost") / solarAnnualSavings : 0;
  return {
    headline: "Three different jobs, compared",
    primary: `${number(solarPaybackYears, 1)} yr solar payback`,
    summary:
      "Solar can reduce purchased energy; an inverter shifts stored electricity; a generator creates backup energy from fuel. Their costs are not directly interchangeable.",
    metrics: [
      { label: "Current grid cost / month", value: inr(gridMonthly) },
      { label: "Generator backup / month", value: inr(generatorMonthly) },
      { label: "Solar first-year savings", value: inr(solarAnnualSavings) }
    ],
    assumptions: [
      "Generator cost per kWh must include the fuel and operating assumptions you choose.",
      "Inverter battery purchase and replacement are not included in solar payback.",
      "Solar savings are capped at the entered annual household consumption."
    ]
  };
};

export const calculators: Record<
  string,
  (values: CalculatorValues) => CalculationResult
> = {
  "electricity-bill": electricityBill,
  "appliance-cost": applianceCost,
  "solar-system-size": solarSize,
  "solar-generation": solarGeneration,
  "solar-payback": solarPayback,
  "rooftop-solar-area": rooftopArea,
  "solar-subsidy": subsidy,
  "inverter-va": inverterVa,
  "battery-capacity": batteryCapacity,
  "battery-backup": batteryBackup,
  "ac-tonnage": acTonnage,
  "ac-running-cost": acCost,
  "ev-charging-cost": evCharging,
  "geyser-cost": geyserCost,
  "solar-inverter-generator": systemComparison
};

export function calculate(slug: string, values: CalculatorValues) {
  const calculator = calculators[slug];
  if (!calculator) {
    throw new Error(`Unknown calculator: ${slug}`);
  }
  return calculator(values);
}
