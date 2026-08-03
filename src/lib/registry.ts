import type { CalculatorDefinition } from "./types";

export const calculatorRegistry: CalculatorDefinition[] = [
  {
    slug: "electricity-bill",
    title: "Electricity Bill Calculator",
    shortTitle: "Electricity bill",
    category: "Electricity",
    icon: "receipt",
    featured: true,
    description: "Estimate monthly and annual electricity spend using your own tariff.",
    intro:
      "Turn monthly units into a simple household budget estimate. Use the effective rate from a recent bill for the most useful comparison.",
    formulaNote: "Monthly cost = units × blended tariff + fixed charge.",
    fields: [
      { key: "units", label: "Monthly consumption", unit: "kWh", defaultValue: 250, min: 0, max: 10000, step: 1 },
      { key: "tariff", label: "Effective tariff", unit: "₹/kWh", defaultValue: 8, min: 0, max: 50, step: 0.1, help: "Use total energy charges divided by billed units." },
      { key: "fixed", label: "Monthly fixed charges", unit: "₹", defaultValue: 150, min: 0, max: 10000, step: 10 }
    ]
  },
  {
    slug: "appliance-cost",
    title: "Appliance Electricity Cost Calculator",
    shortTitle: "Appliance cost",
    category: "Electricity",
    icon: "plug",
    featured: true,
    description: "See what one appliance may add to your monthly bill.",
    intro:
      "Compare fans, pumps, refrigerators, televisions and other devices using their rated watts and your real usage pattern.",
    formulaNote: "Energy (kWh) = watts × hours × days ÷ 1,000.",
    fields: [
      { key: "watts", label: "Appliance power", unit: "W", defaultValue: 75, min: 1, max: 10000, step: 1 },
      { key: "hours", label: "Use per day", unit: "hours", defaultValue: 8, min: 0, max: 24, step: 0.25 },
      { key: "days", label: "Days per month", unit: "days", defaultValue: 30, min: 1, max: 31, step: 1 },
      { key: "tariff", label: "Electricity tariff", unit: "₹/kWh", defaultValue: 8, min: 0, max: 50, step: 0.1 }
    ]
  },
  {
    slug: "ceiling-fan-cost",
    title: "Ceiling Fan Electricity Cost Calculator",
    shortTitle: "Ceiling fan cost",
    category: "Electricity",
    icon: "wind",
    description: "Estimate ceiling fan electricity use and cost from your own fan ratings and routine.",
    intro: "Add the number of fans you use, their nameplate wattage and your actual daily runtime to estimate energy and cost.",
    formulaNote: "Energy (kWh) = fan watts × number of fans × hours per day × days ÷ 1,000; cost = energy × tariff.",
    fields: [
      { key: "watts", label: "Power per fan", unit: "W", defaultValue: 75, min: 1, max: 500, step: 1, help: "Example only. Replace 75 W with the rating on your fan or manual." },
      { key: "count", label: "Fans used", unit: "fans", defaultValue: 3, min: 1, max: 100, step: 1, help: "Example only. Enter the number of fans with similar power and usage." },
      { key: "hours", label: "Use per day", unit: "hours", defaultValue: 8, min: 0, max: 24, step: 0.25, help: "Example only. Enter your average daily runtime." },
      { key: "days", label: "Days in period", unit: "days", defaultValue: 30, min: 1, max: 366, step: 1, help: "Example only. Use 30 for a typical month or choose another billing period." },
      { key: "tariff", label: "Electricity tariff", unit: "INR/kWh", defaultValue: 8, min: 0, max: 100, step: 0.1, help: "Example only. Use the effective tariff from a recent bill." }
    ]
  },
  {
    slug: "refrigerator-cost",
    title: "Refrigerator Electricity Cost Calculator",
    shortTitle: "Refrigerator cost",
    category: "Electricity",
    icon: "snowflake",
    description: "Estimate refrigerator running cost with a user-entered wattage and duty cycle.",
    intro: "Model a refrigerator that cycles on and off by entering its rated power, estimated running share and your electricity tariff.",
    formulaNote: "Energy (kWh) = rated watts × 24 hours × duty-cycle percentage × days ÷ 1,000; cost = energy × tariff.",
    fields: [
      { key: "watts", label: "Rated running power", unit: "W", defaultValue: 150, min: 1, max: 3000, step: 1, help: "Example only. Replace 150 W with the appliance nameplate or manual value." },
      { key: "dutyCycle", label: "Estimated duty cycle", unit: "%", defaultValue: 35, min: 1, max: 100, step: 1, help: "Example only. This is the share of time the compressor is assumed to run." },
      { key: "days", label: "Days in period", unit: "days", defaultValue: 30, min: 1, max: 366, step: 1, help: "Example only. Enter the length of the period you want to estimate." },
      { key: "tariff", label: "Electricity tariff", unit: "INR/kWh", defaultValue: 8, min: 0, max: 100, step: 0.1, help: "Example only. Use the effective tariff from a recent bill." }
    ]
  },
  {
    slug: "water-pump-cost",
    title: "Water Pump Running Cost Calculator",
    shortTitle: "Water pump cost",
    category: "Electricity",
    icon: "droplets",
    description: "Estimate water-pump electricity cost from rated power, quantity and operating time.",
    intro: "Use the motor input wattage and actual pumping schedule to estimate the energy used over your chosen period.",
    formulaNote: "Energy (kWh) = pump watts × number of pumps × hours per day × days ÷ 1,000; cost = energy × tariff.",
    fields: [
      { key: "watts", label: "Input power per pump", unit: "W", defaultValue: 750, min: 1, max: 50000, step: 10, help: "Example only. Use electrical input power, not water output or horsepower alone." },
      { key: "count", label: "Pumps used", unit: "pumps", defaultValue: 1, min: 1, max: 50, step: 1, help: "Example only. Group only pumps with similar power and runtime." },
      { key: "hours", label: "Run time per day", unit: "hours", defaultValue: 1, min: 0, max: 24, step: 0.1, help: "Example only. Enter the average total runtime per day." },
      { key: "days", label: "Days in period", unit: "days", defaultValue: 30, min: 1, max: 366, step: 1, help: "Example only. Enter the period you want to estimate." },
      { key: "tariff", label: "Electricity tariff", unit: "INR/kWh", defaultValue: 8, min: 0, max: 100, step: 0.1, help: "Example only. Use the effective tariff from a recent bill." }
    ]
  },
  {
    slug: "lighting-cost",
    title: "Lighting Electricity Cost Calculator",
    shortTitle: "Lighting cost",
    category: "Electricity",
    icon: "sun",
    description: "Estimate the electricity cost of a group of lamps using your wattage and schedule.",
    intro: "Calculate one group of similar bulbs or fixtures at a time using their rated wattage, count and daily runtime.",
    formulaNote: "Energy (kWh) = watts per light × number of lights × hours per day × days ÷ 1,000; cost = energy × tariff.",
    fields: [
      { key: "watts", label: "Power per light", unit: "W", defaultValue: 9, min: 0.1, max: 2000, step: 0.1, help: "Example only. Replace 9 W with the rating printed on the lamp or fixture." },
      { key: "count", label: "Lights used", unit: "lights", defaultValue: 10, min: 1, max: 1000, step: 1, help: "Example only. Enter the number of similar lights." },
      { key: "hours", label: "Use per day", unit: "hours", defaultValue: 5, min: 0, max: 24, step: 0.25, help: "Example only. Enter average daily runtime." },
      { key: "days", label: "Days in period", unit: "days", defaultValue: 30, min: 1, max: 366, step: 1, help: "Example only. Enter the period you want to estimate." },
      { key: "tariff", label: "Electricity tariff", unit: "INR/kWh", defaultValue: 8, min: 0, max: 100, step: 0.1, help: "Example only. Use the effective tariff from a recent bill." }
    ]
  },
  {
    slug: "air-cooler-cost",
    title: "Air Cooler Running Cost Calculator",
    shortTitle: "Air cooler cost",
    category: "Cooling",
    icon: "wind",
    description: "Estimate air-cooler electricity use and cost from its input power and your usage.",
    intro: "Enter the power printed on the cooler, how many units run and the hours they operate during your chosen period.",
    formulaNote: "Energy (kWh) = cooler watts × number of coolers × hours per day × days ÷ 1,000; cost = energy × tariff.",
    fields: [
      { key: "watts", label: "Power per cooler", unit: "W", defaultValue: 200, min: 1, max: 5000, step: 1, help: "Example only. Replace 200 W with the input power on your cooler." },
      { key: "count", label: "Coolers used", unit: "coolers", defaultValue: 1, min: 1, max: 50, step: 1, help: "Example only. Group coolers only if their power and runtime are similar." },
      { key: "hours", label: "Use per day", unit: "hours", defaultValue: 8, min: 0, max: 24, step: 0.25, help: "Example only. Enter average daily runtime." },
      { key: "days", label: "Days in period", unit: "days", defaultValue: 30, min: 1, max: 366, step: 1, help: "Example only. Enter the period you want to estimate." },
      { key: "tariff", label: "Electricity tariff", unit: "INR/kWh", defaultValue: 8, min: 0, max: 100, step: 0.1, help: "Example only. Use the effective tariff from a recent bill." }
    ]
  },
  {
    slug: "induction-cooktop-cost",
    title: "Induction Cooktop Cost Calculator",
    shortTitle: "Induction cooktop cost",
    category: "EV & heating",
    icon: "plug",
    description: "Estimate induction-cooktop cost using rated power, average power setting and cooking time.",
    intro: "Account for cooking below full power by entering an average power percentage along with your daily cooking time.",
    formulaNote: "Energy (kWh) = rated watts × average-power percentage × hours per day × days ÷ 1,000; cost = energy × tariff.",
    fields: [
      { key: "watts", label: "Cooktop rated power", unit: "W", defaultValue: 1800, min: 1, max: 10000, step: 10, help: "Example only. Replace 1,800 W with the rating on your cooktop." },
      { key: "powerPercent", label: "Average power setting", unit: "%", defaultValue: 60, min: 1, max: 100, step: 1, help: "Example only. Estimate the average share of full rated power used while cooking." },
      { key: "hours", label: "Cooking time per day", unit: "hours", defaultValue: 1.5, min: 0, max: 24, step: 0.1, help: "Example only. Enter total daily cooking time." },
      { key: "days", label: "Days in period", unit: "days", defaultValue: 30, min: 1, max: 366, step: 1, help: "Example only. Enter the period you want to estimate." },
      { key: "tariff", label: "Electricity tariff", unit: "INR/kWh", defaultValue: 8, min: 0, max: 100, step: 0.1, help: "Example only. Use the effective tariff from a recent bill." }
    ]
  },
  {
    slug: "washing-machine-cost",
    title: "Washing Machine Electricity Cost Calculator",
    shortTitle: "Washing machine cost",
    category: "Electricity",
    icon: "droplets",
    description: "Estimate washing-machine electricity cost from power, cycle duration and cycle count.",
    intro: "Use the machine's input power and your actual programme duration and number of cycles for the selected period.",
    formulaNote: "Energy (kWh) = machine watts × cycle duration in hours × number of cycles ÷ 1,000; cost = energy × tariff.",
    fields: [
      { key: "watts", label: "Machine input power", unit: "W", defaultValue: 500, min: 1, max: 10000, step: 10, help: "Example only. Use the rated input power; heated programmes can draw more." },
      { key: "cycleHours", label: "Cycle duration", unit: "hours", defaultValue: 1, min: 0.05, max: 24, step: 0.05, help: "Example only. Enter the duration of the programme you normally use." },
      { key: "cycles", label: "Cycles in period", unit: "cycles", defaultValue: 20, min: 0, max: 1000, step: 1, help: "Example only. Enter your cycle count for the selected period." },
      { key: "tariff", label: "Electricity tariff", unit: "INR/kWh", defaultValue: 8, min: 0, max: 100, step: 0.1, help: "Example only. Use the effective tariff from a recent bill." }
    ]
  },
  {
    slug: "standby-power-cost",
    title: "Appliance Standby Power Cost Calculator",
    shortTitle: "Standby power cost",
    category: "Electricity",
    icon: "clock",
    description: "Estimate the always-on electricity cost of appliances left in standby mode.",
    intro: "Add the measured or labelled standby wattage of always-connected devices, then enter your tariff and time period.",
    formulaNote: "Energy (kWh) = total standby watts × 24 hours × days ÷ 1,000; cost = energy × tariff.",
    fields: [
      { key: "watts", label: "Total standby power", unit: "W", defaultValue: 25, min: 0, max: 10000, step: 0.1, help: "Example only. Add measured standby watts for all devices you want to include." },
      { key: "days", label: "Days in period", unit: "days", defaultValue: 30, min: 1, max: 366, step: 1, help: "Example only. Enter the period you want to estimate." },
      { key: "tariff", label: "Electricity tariff", unit: "INR/kWh", defaultValue: 8, min: 0, max: 100, step: 0.1, help: "Example only. Use the effective tariff from a recent bill." }
    ]
  },
  {
    slug: "solar-system-size",
    title: "Solar System Size Calculator",
    shortTitle: "Solar system size",
    category: "Solar",
    icon: "sun",
    featured: true,
    description: "Estimate the rooftop solar capacity needed for your electricity use.",
    intro:
      "Start with monthly consumption, then adjust the local peak-sun-hours and system performance assumptions.",
    formulaNote: "System kW = daily energy ÷ (sun hours × performance ratio).",
    fields: [
      { key: "monthlyUnits", label: "Monthly electricity use", unit: "kWh", defaultValue: 360, min: 1, max: 20000, step: 1 },
      { key: "sunHours", label: "Peak sun hours", unit: "hours/day", defaultValue: 5, min: 1, max: 8, step: 0.1 },
      { key: "performance", label: "System performance ratio", unit: "%", defaultValue: 78, min: 50, max: 95, step: 1 },
      { key: "areaPerKw", label: "Roof area allowance", unit: "sq ft/kW", defaultValue: 100, min: 60, max: 180, step: 5 }
    ]
  },
  {
    slug: "solar-generation",
    title: "Solar Generation Calculator",
    shortTitle: "Solar generation",
    category: "Solar",
    icon: "chart",
    featured: true,
    description: "Estimate annual energy from a rooftop solar system.",
    intro:
      "Explore how system capacity, sunlight and real-world losses affect annual output.",
    formulaNote: "Annual generation = kW × sun hours × 365 × performance ratio.",
    fields: [
      { key: "systemKw", label: "Solar system capacity", unit: "kW", defaultValue: 3, min: 0.1, max: 1000, step: 0.1 },
      { key: "sunHours", label: "Peak sun hours", unit: "hours/day", defaultValue: 5, min: 1, max: 8, step: 0.1 },
      { key: "performance", label: "System performance ratio", unit: "%", defaultValue: 78, min: 50, max: 95, step: 1 }
    ]
  },
  {
    slug: "solar-payback",
    title: "Solar Payback Calculator",
    shortTitle: "Solar payback",
    category: "Solar",
    icon: "coins",
    featured: true,
    description: "Estimate simple payback using your quote and expected generation.",
    intro:
      "Test a solar quote without assuming a future tariff increase. Enter only incentives you have verified.",
    formulaNote: "Simple payback = net upfront cost ÷ first-year bill savings.",
    fields: [
      { key: "systemCost", label: "Installed system cost", unit: "₹", defaultValue: 210000, min: 0, max: 100000000, step: 1000 },
      { key: "upfrontBenefit", label: "Verified upfront benefit", unit: "₹", defaultValue: 0, min: 0, max: 10000000, step: 1000 },
      { key: "annualGeneration", label: "Expected annual generation", unit: "kWh", defaultValue: 4800, min: 1, max: 1000000, step: 10 },
      { key: "tariff", label: "Avoided electricity tariff", unit: "₹/kWh", defaultValue: 8, min: 0, max: 50, step: 0.1 }
    ]
  },
  {
    slug: "rooftop-solar-area",
    title: "Rooftop Solar Area Calculator",
    shortTitle: "Rooftop solar area",
    category: "Solar",
    icon: "ruler",
    description: "Estimate how much solar capacity may fit on your usable roof.",
    intro:
      "Reserve space for shade, setbacks, tanks and walkways before estimating rooftop capacity.",
    formulaNote: "Indicative capacity = usable roof area ÷ area required per kW.",
    fields: [
      { key: "roofArea", label: "Total roof area", unit: "sq ft", defaultValue: 800, min: 1, max: 1000000, step: 10 },
      { key: "usablePercent", label: "Usable roof share", unit: "%", defaultValue: 65, min: 5, max: 100, step: 1 },
      { key: "areaPerKw", label: "Area allowance", unit: "sq ft/kW", defaultValue: 100, min: 60, max: 180, step: 5 }
    ]
  },
  {
    slug: "solar-subsidy",
    title: "Solar Subsidy Estimator",
    shortTitle: "Solar benefit estimate",
    category: "Solar",
    icon: "badge",
    description: "Model a benefit using values you verified from an official source.",
    intro:
      "Policy values can change. This tool intentionally contains no built-in government rate; enter the current verified percentage and cap yourself.",
    formulaNote: "Benefit = lower of system cost × entered rate and entered cap.",
    fields: [
      { key: "systemCost", label: "Eligible system cost", unit: "₹", defaultValue: 200000, min: 0, max: 100000000, step: 1000 },
      { key: "subsidyRate", label: "Verified benefit rate", unit: "%", defaultValue: 20, min: 0, max: 100, step: 1 },
      { key: "cap", label: "Verified maximum benefit", unit: "₹", defaultValue: 60000, min: 0, max: 10000000, step: 1000 }
    ]
  },
  {
    slug: "inverter-va",
    title: "Inverter VA Calculator",
    shortTitle: "Inverter VA",
    category: "Backup power",
    icon: "gauge",
    featured: true,
    description: "Estimate inverter capacity from connected load and headroom.",
    intro:
      "Add the wattage of appliances that must operate during an outage, then allow for power factor and headroom.",
    formulaNote: "Required VA = load watts × safety factor ÷ power factor.",
    fields: [
      { key: "loadWatts", label: "Essential connected load", unit: "W", defaultValue: 650, min: 1, max: 100000, step: 10 },
      { key: "powerFactor", label: "Assumed power factor", defaultValue: 0.8, min: 0.3, max: 1, step: 0.01 },
      { key: "safetyFactor", label: "Sizing factor", unit: "×", defaultValue: 1.25, min: 1, max: 2.5, step: 0.05 }
    ]
  },
  {
    slug: "battery-capacity",
    title: "Battery Capacity Calculator",
    shortTitle: "Battery capacity",
    category: "Backup power",
    icon: "battery",
    description: "Estimate battery amp-hours for a target backup duration.",
    intro:
      "Size a nominal battery bank from essential load, backup hours, voltage, depth of discharge and efficiency.",
    formulaNote: "Ah = watts × hours ÷ (voltage × DoD × efficiency).",
    fields: [
      { key: "loadWatts", label: "Backup load", unit: "W", defaultValue: 500, min: 1, max: 100000, step: 10 },
      { key: "hours", label: "Required backup", unit: "hours", defaultValue: 4, min: 0.1, max: 72, step: 0.25 },
      { key: "voltage", label: "Battery-bank voltage", unit: "V", defaultValue: 12, min: 6, max: 400, step: 1 },
      { key: "dod", label: "Allowed depth of discharge", unit: "%", defaultValue: 50, min: 10, max: 100, step: 1 },
      { key: "efficiency", label: "System efficiency", unit: "%", defaultValue: 85, min: 40, max: 100, step: 1 }
    ]
  },
  {
    slug: "battery-backup",
    title: "Battery Backup Calculator",
    shortTitle: "Battery backup",
    category: "Backup power",
    icon: "clock",
    description: "Estimate how long a battery may run your essential load.",
    intro:
      "Turn battery voltage and amp-hours into usable runtime while allowing for depth of discharge and conversion losses.",
    formulaNote: "Hours = voltage × Ah × DoD × efficiency ÷ load watts.",
    fields: [
      { key: "voltage", label: "Battery-bank voltage", unit: "V", defaultValue: 12, min: 6, max: 400, step: 1 },
      { key: "capacityAh", label: "Battery capacity", unit: "Ah", defaultValue: 150, min: 1, max: 10000, step: 1 },
      { key: "loadWatts", label: "Connected load", unit: "W", defaultValue: 400, min: 1, max: 100000, step: 10 },
      { key: "dod", label: "Allowed depth of discharge", unit: "%", defaultValue: 50, min: 10, max: 100, step: 1 },
      { key: "efficiency", label: "System efficiency", unit: "%", defaultValue: 85, min: 40, max: 100, step: 1 }
    ]
  },
  {
    slug: "ac-tonnage",
    title: "AC Tonnage Calculator",
    shortTitle: "AC tonnage",
    category: "Cooling",
    icon: "snowflake",
    description: "Get a rough room AC capacity shortlist before a heat-load survey.",
    intro:
      "Room area is only a starting point. Adjust for sun exposure and occupancy, then have an HVAC professional confirm the selection.",
    formulaNote: "Indicative tonnage = area ÷ area-per-ton × sun × occupancy factors.",
    fields: [
      { key: "roomArea", label: "Room floor area", unit: "sq ft", defaultValue: 150, min: 20, max: 10000, step: 5 },
      { key: "areaPerTon", label: "Planning allowance", unit: "sq ft/ton", defaultValue: 120, min: 50, max: 250, step: 5 },
      { key: "sunExposure", label: "Sun exposure adjustment", unit: "%", defaultValue: 10, min: 0, max: 50, step: 1 },
      { key: "occupants", label: "Regular occupants", defaultValue: 2, min: 1, max: 30, step: 1 }
    ]
  },
  {
    slug: "ac-running-cost",
    title: "AC Running Cost Calculator",
    shortTitle: "AC running cost",
    category: "Cooling",
    icon: "wind",
    description: "Estimate monthly air-conditioner electricity use and cost.",
    intro:
      "Use your AC tonnage, approximate input power and expected compressor duty cycle for a planning estimate.",
    formulaNote: "Energy = tonnage × watts/ton × hours × days × duty cycle.",
    fields: [
      { key: "tonnage", label: "AC capacity", unit: "ton", defaultValue: 1.5, min: 0.5, max: 20, step: 0.1 },
      { key: "wattsPerTon", label: "Input power allowance", unit: "W/ton", defaultValue: 1100, min: 300, max: 3000, step: 50 },
      { key: "hours", label: "Use per day", unit: "hours", defaultValue: 8, min: 0, max: 24, step: 0.25 },
      { key: "days", label: "Days per month", unit: "days", defaultValue: 30, min: 1, max: 31, step: 1 },
      { key: "dutyCycle", label: "Compressor duty cycle", unit: "%", defaultValue: 65, min: 10, max: 100, step: 1 },
      { key: "tariff", label: "Electricity tariff", unit: "₹/kWh", defaultValue: 8, min: 0, max: 50, step: 0.1 }
    ]
  },
  {
    slug: "ev-charging-cost",
    title: "EV Home Charging Cost Calculator",
    shortTitle: "EV charging cost",
    category: "EV & heating",
    icon: "car",
    description: "Estimate the home electricity cost of charging an electric vehicle.",
    intro:
      "Model the energy added per session, charging losses and the number of home-charging sessions each month.",
    formulaNote: "Wall energy = battery kWh × charge added ÷ charging efficiency.",
    fields: [
      { key: "batteryKwh", label: "Vehicle battery capacity", unit: "kWh", defaultValue: 40, min: 1, max: 300, step: 0.5 },
      { key: "chargeAdded", label: "Battery added per session", unit: "%", defaultValue: 50, min: 1, max: 100, step: 1 },
      { key: "efficiency", label: "Charging efficiency", unit: "%", defaultValue: 88, min: 50, max: 100, step: 1 },
      { key: "sessions", label: "Sessions per month", defaultValue: 8, min: 0, max: 100, step: 1 },
      { key: "tariff", label: "Electricity tariff", unit: "₹/kWh", defaultValue: 8, min: 0, max: 50, step: 0.1 }
    ]
  },
  {
    slug: "geyser-cost",
    title: "Geyser Electricity Cost Calculator",
    shortTitle: "Geyser cost",
    category: "EV & heating",
    icon: "droplets",
    description: "Estimate the energy needed to heat household water.",
    intro:
      "Calculate from litres heated, temperature rise, heater efficiency and your electricity tariff.",
    formulaNote: "Thermal kWh = litres × temperature rise × 4.186 ÷ 3,600.",
    fields: [
      { key: "litres", label: "Hot water per cycle", unit: "litres", defaultValue: 25, min: 1, max: 1000, step: 1 },
      { key: "temperatureRise", label: "Temperature rise", unit: "°C", defaultValue: 35, min: 1, max: 90, step: 1 },
      { key: "efficiency", label: "Heater efficiency", unit: "%", defaultValue: 90, min: 40, max: 100, step: 1 },
      { key: "uses", label: "Cycles per day", defaultValue: 1, min: 0, max: 20, step: 0.5 },
      { key: "tariff", label: "Electricity tariff", unit: "₹/kWh", defaultValue: 8, min: 0, max: 50, step: 0.1 }
    ]
  },
  {
    slug: "solar-inverter-generator",
    title: "Solar vs Inverter vs Generator Comparison",
    shortTitle: "System comparison",
    category: "Backup power",
    icon: "scale",
    description: "Compare the different jobs and indicative costs of three systems.",
    intro:
      "Solar, inverters and generators solve different problems. This planner makes the trade-offs visible without pretending they are interchangeable.",
    formulaNote: "Grid, generator backup and solar savings are calculated separately.",
    fields: [
      { key: "monthlyUnits", label: "Monthly electricity use", unit: "kWh", defaultValue: 300, min: 1, max: 20000, step: 1 },
      { key: "tariff", label: "Grid tariff", unit: "₹/kWh", defaultValue: 8, min: 0, max: 50, step: 0.1 },
      { key: "backupLoadKw", label: "Outage backup load", unit: "kW", defaultValue: 0.8, min: 0.1, max: 100, step: 0.1 },
      { key: "outageHours", label: "Typical outage", unit: "hours/day", defaultValue: 2, min: 0, max: 24, step: 0.25 },
      { key: "generatorCost", label: "Generator energy cost", unit: "₹/kWh", defaultValue: 25, min: 0, max: 500, step: 0.5 },
      { key: "solarKw", label: "Solar system capacity", unit: "kW", defaultValue: 3, min: 0.1, max: 1000, step: 0.1 },
      { key: "solarCost", label: "Solar installed cost", unit: "₹", defaultValue: 210000, min: 0, max: 100000000, step: 1000 },
      { key: "sunHours", label: "Peak sun hours", unit: "hours/day", defaultValue: 5, min: 1, max: 8, step: 0.1 },
      { key: "solarPerformance", label: "Solar performance ratio", unit: "%", defaultValue: 78, min: 50, max: 95, step: 1 }
    ]
  }
];

export const featuredCalculators = calculatorRegistry.filter(
  (calculator) => calculator.featured
);

export const calculatorCategories = [
  "All",
  "Electricity",
  "Solar",
  "Backup power",
  "Cooling",
  "EV & heating"
] as const;

export function getCalculator(slug: string) {
  return calculatorRegistry.find((calculator) => calculator.slug === slug);
}
