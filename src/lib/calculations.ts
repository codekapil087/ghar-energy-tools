import type { CalculationResult } from "./types";
import { getCalculator } from "./registry";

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

const periodEnergyCost = (
  watts: number,
  multiplier: number,
  hours: number,
  days: number,
  tariff: number
) => {
  const kwh = (watts * multiplier * hours * days) / 1000;
  return { kwh, cost: kwh * tariff };
};

const equipmentPeriodResult = (
  v: CalculatorValues,
  options: {
    countKey?: string;
    headline: string;
    summarySubject: string;
    assumptions: string[];
  }
): CalculationResult => {
  const { kwh, cost } = periodEnergyCost(
    value(v, "watts"),
    options.countKey ? value(v, options.countKey) : 1,
    value(v, "hours"),
    value(v, "days"),
    value(v, "tariff")
  );
  return {
    headline: options.headline,
    primary: inr(cost),
    summary: `${options.summarySubject} may use about ${number(kwh, 2)} kWh over ${number(value(v, "days"), 0)} days.`,
    metrics: [
      { label: "Energy for period", value: `${number(kwh, 2)} kWh` },
      { label: "Average daily cost", value: inr(cost / Math.max(value(v, "days"), 1), 2) },
      { label: "Annualised cost", value: inr((cost / Math.max(value(v, "days"), 1)) * 365) }
    ],
    assumptions: options.assumptions
  };
};

const ceilingFanCost = (v: CalculatorValues): CalculationResult =>
  equipmentPeriodResult(v, {
    countKey: "count",
    headline: "Estimated fan running cost",
    summarySubject: "The entered fans",
    assumptions: [
      "Each fan is assumed to draw the entered wattage whenever it is on.",
      "Speed setting, regulator type, motor condition and different fan schedules are not separately modelled."
    ]
  });

const refrigeratorCost = (v: CalculatorValues): CalculationResult => {
  const runningHours = 24 * fraction(v, "dutyCycle");
  const { kwh, cost } = periodEnergyCost(
    value(v, "watts"),
    1,
    runningHours,
    value(v, "days"),
    value(v, "tariff")
  );
  return {
    headline: "Estimated refrigerator running cost",
    primary: inr(cost),
    summary: `At the entered ${pct(value(v, "dutyCycle"))} duty cycle, the refrigerator may use about ${number(kwh, 2)} kWh over ${number(value(v, "days"), 0)} days.`,
    metrics: [
      { label: "Energy for period", value: `${number(kwh, 2)} kWh` },
      { label: "Equivalent run time/day", value: `${number(runningHours, 1)} hours` },
      { label: "Annualised cost", value: inr((cost / Math.max(value(v, "days"), 1)) * 365) }
    ],
    assumptions: [
      "Duty cycle is a user-entered estimate of compressor running time, not a built-in appliance claim.",
      "Ambient temperature, door opening, defrost heaters, load and appliance condition can materially change consumption."
    ]
  };
};

const waterPumpCost = (v: CalculatorValues): CalculationResult =>
  equipmentPeriodResult(v, {
    countKey: "count",
    headline: "Estimated water-pump running cost",
    summarySubject: "The entered pumps",
    assumptions: [
      "Electrical input wattage is treated as steady while each pump runs.",
      "Starting current, pump loading, head, flow, motor efficiency and control losses are not separately modelled."
    ]
  });

const lightingCost = (v: CalculatorValues): CalculationResult =>
  equipmentPeriodResult(v, {
    countKey: "count",
    headline: "Estimated lighting cost",
    summarySubject: "The entered lights",
    assumptions: [
      "All lights in the group are assumed to have the same entered wattage and runtime.",
      "Driver losses, dimming and different switching schedules are not separately modelled."
    ]
  });

const airCoolerCost = (v: CalculatorValues): CalculationResult =>
  equipmentPeriodResult(v, {
    countKey: "count",
    headline: "Estimated air-cooler running cost",
    summarySubject: "The entered air coolers",
    assumptions: [
      "Fan and water-pump power are assumed to be included in the entered nameplate wattage.",
      "Speed settings, pump cycling and different cooler schedules are not separately modelled."
    ]
  });

const inductionCooktopCost = (v: CalculatorValues): CalculationResult => {
  const effectiveWatts = value(v, "watts") * fraction(v, "powerPercent");
  const { kwh, cost } = periodEnergyCost(
    effectiveWatts,
    1,
    value(v, "hours"),
    value(v, "days"),
    value(v, "tariff")
  );
  return {
    headline: "Estimated induction cooking cost",
    primary: inr(cost),
    summary: `The entered schedule may use about ${number(kwh, 2)} kWh over ${number(value(v, "days"), 0)} days.`,
    metrics: [
      { label: "Average input power", value: `${number(effectiveWatts, 0)} W` },
      { label: "Energy for period", value: `${number(kwh, 2)} kWh` },
      { label: "Annualised cost", value: inr((cost / Math.max(value(v, "days"), 1)) * 365) }
    ],
    assumptions: [
      "Average power percentage is entered by you to represent power-level changes and cycling.",
      "Cookware, recipe, heat losses, boost modes and idle time can change actual electricity use."
    ]
  };
};

const washingMachineCost = (v: CalculatorValues): CalculationResult => {
  const kwh =
    (value(v, "watts") * value(v, "cycleHours") * value(v, "cycles")) /
    1000;
  const cost = kwh * value(v, "tariff");
  return {
    headline: "Estimated washing-machine cost",
    primary: inr(cost),
    summary: `${number(value(v, "cycles"), 0)} cycles may use about ${number(kwh, 2)} kWh at the entered power and duration.`,
    metrics: [
      { label: "Energy per cycle", value: `${number(kwh / Math.max(value(v, "cycles"), 1), 2)} kWh` },
      { label: "Energy for period", value: `${number(kwh, 2)} kWh` },
      { label: "Cost per cycle", value: inr(cost / Math.max(value(v, "cycles"), 1), 2) }
    ],
    assumptions: [
      "Rated wattage is treated as steady throughout the entered cycle duration.",
      "Water heating, motor cycling, programme choice, load size and standby use can change actual consumption."
    ]
  };
};

const standbyPowerCost = (v: CalculatorValues): CalculationResult => {
  const { kwh, cost } = periodEnergyCost(
    value(v, "watts"),
    1,
    24,
    value(v, "days"),
    value(v, "tariff")
  );
  return {
    headline: "Estimated standby power cost",
    primary: inr(cost),
    summary: `${number(value(v, "watts"), 1)} W left on standby may use about ${number(kwh, 2)} kWh over ${number(value(v, "days"), 0)} days.`,
    metrics: [
      { label: "Energy for period", value: `${number(kwh, 2)} kWh` },
      { label: "Average daily cost", value: inr(cost / Math.max(value(v, "days"), 1), 2) },
      { label: "Annualised cost", value: inr((cost / Math.max(value(v, "days"), 1)) * 365) }
    ],
    assumptions: [
      "The entered total standby wattage is assumed constant for 24 hours per day.",
      "Use measured standby power where possible; devices that fully switch off should not be included."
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
  "ceiling-fan-cost": ceilingFanCost,
  "refrigerator-cost": refrigeratorCost,
  "water-pump-cost": waterPumpCost,
  "lighting-cost": lightingCost,
  "air-cooler-cost": airCoolerCost,
  "induction-cooktop-cost": inductionCooktopCost,
  "washing-machine-cost": washingMachineCost,
  "standby-power-cost": standbyPowerCost,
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
  const definition = getCalculator(slug);
  if (!calculator || !definition) {
    throw new Error(`Unknown calculator: ${slug}`);
  }
  const normalised = Object.fromEntries(
    definition.fields.map((field) => {
      const raw = values[field.key];
      const safe = Number.isFinite(raw) ? raw : field.defaultValue;
      return [field.key, Math.min(Math.max(safe, field.min), field.max)];
    })
  );
  return calculator(normalised);
}
