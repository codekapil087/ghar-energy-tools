import { calculatorRegistry } from "./registry";

export const faqCategories = [
  { slug: "electricity-bills", label: "Electricity bills and tariffs", count: 12 },
  { slug: "energy-audits", label: "Energy-saving basics and home energy audits", count: 12 },
  { slug: "fans-ventilation", label: "Ceiling fans and home ventilation", count: 10 },
  { slug: "air-conditioners", label: "Air conditioners and room cooling", count: 15 },
  { slug: "air-coolers", label: "Air coolers", count: 8 },
  { slug: "refrigerators", label: "Refrigerators and freezers", count: 12 },
  { slug: "lighting", label: "Lighting and LED bulbs", count: 10 },
  { slug: "water-pumps", label: "Household water pumps", count: 8 },
  { slug: "water-heating", label: "Geysers and water heating", count: 10 },
  { slug: "cooking", label: "Induction cooktops and kitchen appliances", count: 12 },
  { slug: "laundry", label: "Washing machines and laundry", count: 10 },
  { slug: "standby", label: "Standby power, chargers and electronics", count: 8 },
  { slug: "inverters", label: "Inverters, UPS systems and backup power", count: 12 },
  { slug: "batteries", label: "Home batteries and battery maintenance", count: 10 },
  { slug: "solar", label: "Rooftop solar systems", count: 15 },
  { slug: "ev-charging", label: "EV charging at home", count: 8 },
  { slug: "renters", label: "Energy saving for renters and apartments", count: 7 },
  { slug: "seasonal", label: "Seasonal and climate-related energy saving", count: 8 },
  { slug: "safety", label: "Appliance maintenance and electrical safety", count: 8 },
  { slug: "ghar-tools", label: "Ghar Energy Tools, privacy and offline use", count: 5 }
] as const;

export type FaqCategorySlug = (typeof faqCategories)[number]["slug"];

export type FaqDefinition = {
  slug: string;
  question: string;
  answer: string;
  category: FaqCategorySlug;
  keywords: string[];
  sortOrder: number;
  relatedCalculatorSlugs?: string[];
  safetyNotice?: string;
  sourceNote?: string;
};

type FaqSeed = readonly [
  question: string,
  guidance: string,
  keywords: string,
  relatedCalculator?: string,
  safetyNotice?: string
];

const ELECTRICAL_SAFETY =
  "Do not open wiring, distribution boards or high-power equipment yourself; use a qualified electrician for inspection and repair.";
const INSTALLER_SAFETY =
  "Sizing, protection, earthing and installation should be confirmed by a qualified professional familiar with the equipment and local requirements.";

const faqSeeds: Record<FaqCategorySlug, readonly FaqSeed[]> = {
  "electricity-bills": [
    ["How can I calculate the effective electricity tariff from my bill?", "Divide the bill components you want to model by the billed kWh, while keeping fixed charges separate when you want to compare changes in consumption.", "effective tariff,billed units,energy charge", "electricity-bill"],
    ["What is the difference between fixed charges and energy charges?", "Fixed charges generally apply regardless of consumption, while energy charges are linked to billed units; both must be considered when estimating the total bill.", "fixed charge,energy charge,bill components", "electricity-bill"],
    ["How does slab-based electricity billing affect an estimate?", "Under slab billing, the rate can change as consumption crosses defined bands, so one simple per-unit rate may not reproduce the utility calculation exactly.", "slab billing,tiered tariff,units", "electricity-bill"],
    ["Why does my electricity bill change between seasons?", "Cooling, water heating, refrigeration duty cycles, daylight hours and occupancy can all shift with weather and household routines, changing total consumption.", "seasonal bill,summer,winter,consumption", "electricity-bill"],
    ["Why should I check the billing period before comparing two bills?", "Bills covering different numbers of days are not directly comparable; daily average kWh provides a fairer starting point than the total alone.", "billing period,daily average,bill comparison", "electricity-bill"],
    ["How should taxes and surcharges be handled in a home-energy estimate?", "Treat taxes, fuel adjustments and other surcharges according to how they appear on your own bill rather than assuming they are part of a universal tariff.", "tax,surcharge,fuel adjustment,tariff", "electricity-bill"],
    ["What should I check if the meter reading on my bill looks wrong?", "Compare the previous and current readings, meter number, reading type and billing dates with the physical meter and contact the utility when the records do not align.", "meter reading,meter number,billing error"],
    ["What can cause an unexpectedly high electricity bill?", "Longer appliance runtime, a changed tariff, estimated readings, faulty equipment, water-pump problems or wiring faults can contribute, so compare both bill details and household changes.", "high bill,fault,usage change", "electricity-bill", ELECTRICAL_SAFETY],
    ["What is the difference between an estimated and an actual meter reading?", "An estimated reading is calculated without a confirmed on-site or remote reading, while an actual reading reflects the meter value recorded for that billing cycle.", "estimated reading,actual reading,meter"],
    ["What do watts, kilowatts and kilowatt-hours mean on my bill?", "Watts and kilowatts describe power at a moment, while kilowatt-hours describe energy accumulated over time and are the usual basis for billed units.", "watts,kilowatts,kilowatt-hours,kWh", "appliance-cost"],
    ["Can I compare bills using only the final amount payable?", "The final amount can hide changes in units, fixed charges, arrears or adjustments, so compare billed kWh and individual charge lines as well.", "bill comparison,amount payable,billed kWh", "electricity-bill"],
    ["Why might the tariff shown on a bill differ from my simple calculation?", "Slabs, time periods, taxes, rebates, demand charges and rounding can make the effective rate differ from any single printed rate.", "effective rate,rounding,rebate,tariff", "electricity-bill"]
  ],
  "energy-audits": [
    ["How do I perform a basic room-by-room home energy audit?", "List every electrical load by room, record rated power and realistic runtime, then compare the largest estimated users with meter or bill evidence.", "home energy audit,room by room,appliance list", "appliance-cost"],
    ["How do I read an appliance nameplate for an energy estimate?", "Look for input power in watts or rated current and voltage, and distinguish electrical input from capacity, output power or marketing labels.", "nameplate,input power,watts,rating", "appliance-cost"],
    ["Can a smart plug measure appliance electricity use accurately?", "A compatible energy-monitoring plug can show accumulated kWh for suitable plug-in loads, but its current and power limits must match the appliance.", "smart plug,energy meter,kWh measurement", "appliance-cost", ELECTRICAL_SAFETY],
    ["How can I identify the appliances using the most electricity?", "Estimate or measure energy rather than comparing wattage alone, because a moderate load running all day may use more than a high-power load used briefly.", "high consumption,appliance ranking,runtime", "appliance-cost"],
    ["How do I find standby or phantom loads at home?", "Check devices that remain warm, lit or connected when idle, then use a suitable meter or manufacturer information to total their standby watts.", "standby load,phantom power,always on", "standby-power-cost"],
    ["Why can measured consumption differ from rated wattage?", "Nameplate power may describe a maximum or test condition, while thermostats, motors, speed controls and duty cycles change actual draw over time.", "rated wattage,measured consumption,duty cycle", "appliance-cost"],
    ["How should I enter decimal usage hours into a calculator?", "Convert minutes to a fraction of an hour by dividing by sixty; for example, thirty minutes becomes 0.5 hours as a replaceable illustration.", "decimal hours,minutes,usage time", "appliance-cost"],
    ["How do I estimate several similar appliances together?", "Multiply power by the number of appliances only when their wattage and runtime are genuinely similar; otherwise calculate each group separately.", "multiple appliances,count,grouping", "appliance-cost"],
    ["Which appliance should I investigate first in an energy audit?", "Prioritise loads with high measured or estimated kWh, unusually long runtime, recent behaviour changes or signs of poor maintenance.", "audit priority,largest load,maintenance", "appliance-cost"],
    ["How many days should I monitor an appliance?", "Monitor long enough to include normal weekdays, weekends and cycling behaviour; a single short reading may not represent a refrigerator, pump or seasonal load.", "monitoring period,energy measurement,normal use"],
    ["Should I audit one appliance or the whole home first?", "A whole-home bill and meter trend provides context, while appliance-level checks help explain the total; using both avoids focusing on an insignificant load.", "whole home audit,appliance audit,meter trend", "electricity-bill"],
    ["How often should I repeat a home energy audit?", "Repeat the audit after major appliance, occupancy or routine changes and when bills shift without an obvious explanation, rather than relying permanently on old assumptions.", "repeat audit,usage change,bill change"]
  ],
  "fans-ventilation": [
    ["Do BLDC ceiling fans always use less electricity?", "BLDC motors can be efficient, but compare the specific model's input power, airflow, speed settings and your runtime instead of assuming every product performs alike.", "BLDC fan,fan efficiency,input power", "ceiling-fan-cost"],
    ["How does fan speed affect electricity consumption?", "Power can change with speed and regulator design, so the nameplate maximum alone may overstate typical use while a simple linear assumption may also be inaccurate.", "fan speed,power,regulator", "ceiling-fan-cost"],
    ["Does the type of fan regulator matter?", "Electronic and older resistance-based controls manage power differently; measure the complete fan circuit or consult reliable product information when accuracy matters.", "fan regulator,electronic regulator,power", "ceiling-fan-cost", ELECTRICAL_SAFETY],
    ["Can running a ceiling fan with an AC reduce cooling demand?", "Air movement can improve perceived comfort and may allow a different thermostat setting, but the result depends on occupants, humidity, room conditions and control choices.", "fan with AC,thermal comfort,cooling", "ac-running-cost"],
    ["How does cross ventilation affect home cooling?", "Openings on suitable sides can move outdoor air through a room when outside conditions are favourable, but hot or humid air may increase discomfort instead.", "cross ventilation,airflow,passive cooling"],
    ["When is an exhaust fan useful for energy management?", "Exhaust fans can remove heat, moisture or cooking pollutants at the source, reducing lingering indoor loads, but they also draw conditioned air from elsewhere.", "exhaust fan,moisture,kitchen ventilation"],
    ["How should I calculate the cost of several ceiling fans?", "Group fans only when their wattage and daily schedule are similar, then enter the count, runtime, billing period and your own effective tariff.", "multiple fans,count,running cost", "ceiling-fan-cost"],
    ["Can dust and poor maintenance increase fan energy use?", "Dust, bearing wear, imbalance and electrical problems can reduce airflow or alter operation, so clean safely and arrange service when noise, heat or speed changes appear.", "fan maintenance,dust,bearing,airflow", "ceiling-fan-cost", ELECTRICAL_SAFETY],
    ["What should I compare when choosing an efficient fan?", "Compare declared input power together with airflow, usable speed range, room suitability, warranty and test information rather than wattage alone.", "efficient fan,airflow,wattage,selection"],
    ["Why does actual fan consumption differ from a calculator estimate?", "Voltage, speed setting, regulator losses, motor condition and daily runtime can differ from the values entered, so measured kWh is stronger evidence.", "fan estimate,actual consumption,voltage", "ceiling-fan-cost"]
  ],
  "air-conditioners": [
    ["What is the difference between inverter and fixed-speed AC operation?", "An inverter AC can vary compressor output while a fixed-speed unit typically cycles more distinctly, but actual energy depends on load, controls, installation and model performance.", "inverter AC,fixed speed,compressor", "ac-running-cost"],
    ["Does AC tonnage tell me its electrical input power?", "Tonnage describes cooling capacity rather than electrical draw, so use the product's input-power data and operating behaviour for a cost estimate.", "AC tonnage,input power,cooling capacity", "ac-tonnage"],
    ["How does the thermostat setting affect AC consumption?", "The set point changes how hard and how long the system must work relative to indoor heat gain and outdoor conditions; there is no universal saving for one setting.", "thermostat,set point,AC consumption", "ac-running-cost"],
    ["Do sleep mode and eco mode always save electricity?", "These modes change temperature, fan or compressor control according to the model, so review the manual and compare measured energy under similar conditions.", "sleep mode,eco mode,AC controls", "ac-running-cost"],
    ["Why do dirty AC filters increase running time?", "Restricted airflow can reduce heat transfer and comfort, prompting longer operation; clean or replace filters according to the manufacturer instructions.", "dirty filter,airflow,AC maintenance", "ac-running-cost"],
    ["What does compressor duty cycle mean in an AC cost estimate?", "Duty cycle approximates the share of time or average loading represented by the entered power, helping model equipment that does not draw full power continuously.", "compressor duty cycle,average load,AC estimate", "ac-running-cost"],
    ["How does humidity affect air-conditioner energy use?", "Removing moisture is part of the cooling load, so humid air, ventilation and door opening can change comfort and compressor operation even at the same temperature.", "humidity,dehumidification,cooling load", "ac-running-cost"],
    ["Can curtains and insulation reduce room cooling demand?", "Reducing solar gain and heat transfer can lower the load entering a room, but effectiveness depends on orientation, material, glazing and how the space is used.", "curtains,insulation,solar gain,AC"],
    ["Why is room size not enough to select AC tonnage?", "Ceiling height, climate, windows, sun exposure, insulation, occupants and internal equipment also affect heat load and should be assessed before selection.", "room size,heat load,AC sizing", "ac-tonnage"],
    ["How does direct sun exposure affect AC running cost?", "Solar heat through roofs, walls and windows raises the cooling load, with timing and orientation influencing how strongly it affects a particular room.", "sun exposure,solar heat,AC cost", "ac-running-cost"],
    ["Do gaps around doors and windows waste cooling energy?", "Uncontrolled air leakage admits warm or humid air and releases conditioned air, so safe weather-sealing can improve control without blocking required ventilation.", "air leakage,door gap,window sealing"],
    ["When might an AC need professional servicing?", "Reduced cooling, unusual noise, water leakage, icing, repeated tripping or a sudden energy increase can indicate a fault needing qualified diagnosis.", "AC service,fault,high consumption", "ac-running-cost", ELECTRICAL_SAFETY],
    ["Should I turn off the ceiling fan when using an AC?", "A fan adds a small electrical load but may improve comfort through air movement; compare total comfort and settings rather than judging either device alone.", "fan and AC,air movement,total energy", "ac-running-cost"],
    ["Why does AC consumption rise during peak summer weather?", "Higher outdoor temperature, stronger sun and warmer building surfaces increase heat gain, often extending compressor operation for the same indoor target.", "summer AC,heat gain,peak weather", "ac-running-cost"],
    ["How can I estimate AC running cost more accurately?", "Use measured or documented input power, realistic daily hours, a user-estimated duty cycle and your effective tariff, then compare the result with actual bills.", "AC cost estimate,input power,tariff", "ac-running-cost"]
  ],
  "air-coolers": [
    ["Are air coolers suitable for humid climates?", "Evaporative cooling works differently as humidity changes, so comfort may be limited in humid weather even though the fan and pump still consume electricity.", "air cooler,humid climate,evaporative cooling", "air-cooler-cost"],
    ["What electrical parts contribute to air-cooler consumption?", "The fan motor and water pump are the main electrical loads in many units, while controls or additional features may add smaller loads.", "air cooler fan,pump,power", "air-cooler-cost"],
    ["Why does an air cooler need ventilation?", "Evaporative coolers generally need a path for moist air to leave; a sealed room can become humid and reduce the cooling effect.", "air cooler ventilation,moist air,window"],
    ["Does an air cooler's water use affect electricity consumption?", "Water use and electrical energy are different measures, although pump condition, water level and mineral buildup can influence operation and maintenance.", "air cooler water,pump,maintenance"],
    ["How do air-cooler speed settings affect running cost?", "Fan power can vary by speed and design, while the pump may operate continuously or separately, so use measured or documented input when possible.", "air cooler speed,running cost,fan power", "air-cooler-cost"],
    ["How often should an air cooler be cleaned?", "Cleaning frequency depends on dust, water quality and use; inspect pads, tank, pump and airflow regularly and follow the manufacturer guidance.", "air cooler cleaning,pads,tank,pump"],
    ["How is an air cooler different from an air conditioner?", "An air cooler uses evaporation and airflow, while an AC uses a refrigeration cycle and can control temperature and moisture differently; their suitability and loads are not interchangeable.", "air cooler versus AC,evaporation,refrigeration"],
    ["How can I estimate an air cooler's actual running cost?", "Enter the cooler's input watts, quantity, actual hours and days plus your own tariff, then compare with a plug-in meter if the load is suitable.", "air cooler running cost,wattage,hours", "air-cooler-cost", ELECTRICAL_SAFETY]
  ],
  "refrigerators": [
    ["What does refrigerator duty cycle mean?", "Duty cycle estimates the share of time the compressor runs at the represented power rather than assuming it draws full rated power all day.", "refrigerator duty cycle,compressor,runtime", "refrigerator-cost"],
    ["Why does a refrigerator compressor cycle on and off?", "The thermostat and control system cycle cooling to maintain conditions, with frequency affected by heat entering the cabinet, settings and appliance design.", "compressor cycling,thermostat,refrigerator"],
    ["How does opening the refrigerator door affect energy use?", "Door opening admits warm and often humid air, which the appliance must cool again; duration and frequency matter more than a single brief event.", "refrigerator door,energy use,warm air", "refrigerator-cost"],
    ["How can I check whether a refrigerator door seal is working?", "Inspect for damage and consistent contact around the door; condensation, frost or an easy gap may justify manufacturer-approved adjustment or replacement.", "door seal,gasket,refrigerator maintenance"],
    ["How do frost-free and direct-cool refrigerators differ in energy behaviour?", "Frost-free designs use controls and defrost components differently from direct-cool units, so compare the specific product label and measured use rather than the category alone.", "frost free,direct cool,defrost"],
    ["What refrigerator temperature setting should I use?", "Use the manufacturer-recommended food-safe range and verify with an appropriate thermometer; an unnecessarily cold setting can increase cooling demand.", "refrigerator temperature,thermostat,food safety"],
    ["Do refrigerator defrost heaters affect electricity use?", "Automatic defrost systems periodically use energy and change compressor operation, which is one reason a simple steady-watt calculation is only an estimate.", "defrost heater,refrigerator energy,cycling", "refrigerator-cost"],
    ["Does an empty refrigerator use more electricity than a full one?", "Cabinet contents affect thermal mass and airflow, but door opening, settings, seals, ambient heat and appliance design can be more important than a simple full-or-empty rule.", "empty refrigerator,full refrigerator,thermal mass"],
    ["How much ventilation space does a refrigerator need?", "Provide the clearances specified by the manufacturer so heat can leave the condenser area; blocked airflow can raise temperatures and impair operation.", "refrigerator clearance,ventilation,condenser"],
    ["When should I consider replacing an old refrigerator?", "Compare measured consumption, condition, repair needs, capacity and the verified performance of a suitable replacement instead of relying on age alone.", "old refrigerator,replacement,measured energy"],
    ["What should I do with a refrigerator after a power cut?", "Follow the appliance manual for restart delays and food safety, and avoid rapid manual switching that may stress the compressor or protection device.", "power cut,refrigerator restart,compressor", "refrigerator-cost", ELECTRICAL_SAFETY],
    ["How can I measure refrigerator electricity consumption?", "Use a correctly rated energy meter over enough days to capture compressor and defrost cycles, then compare accumulated kWh with the calculator estimate.", "measure refrigerator,kWh meter,duty cycle", "refrigerator-cost", ELECTRICAL_SAFETY]
  ],
  "lighting": [
    ["Does lower LED wattage always mean lower brightness?", "Wattage describes electrical input, while brightness is better compared using lumens together with beam pattern, fixture losses and room needs.", "LED wattage,brightness,lumens", "lighting-cost"],
    ["What is the difference between lumens and watts?", "Lumens describe light output and watts describe electrical power, so both are useful when comparing lighting performance and running cost.", "lumens,watts,light output", "lighting-cost"],
    ["Does warm-white or cool-white light use more electricity?", "Colour appearance alone does not determine input power; compare the actual wattage, lumen output and product data of the specific lamps.", "warm white,cool white,LED power"],
    ["Do dimmers reduce LED electricity consumption?", "Compatible dimming can reduce input as light output is lowered, but behaviour depends on the lamp, driver and dimmer combination.", "LED dimmer,driver,power", "lighting-cost", ELECTRICAL_SAFETY],
    ["Can motion sensors reduce lighting waste?", "A correctly placed sensor can limit unnecessary runtime in intermittently used areas, although sensor standby power and unsuitable switching should be considered.", "motion sensor,lighting runtime,standby"],
    ["Are timers useful for outdoor lighting?", "Timers can create a predictable schedule, while daylight sensors may respond to seasonal changes; choose controls that match safety and occupancy needs.", "lighting timer,outdoor light,daylight sensor"],
    ["How do I calculate the cost of several light fixtures?", "Group fixtures by matching wattage and schedule, calculate each different group separately, and apply your own billing-period tariff.", "multiple lights,fixture count,cost", "lighting-cost"],
    ["What should I check when choosing outdoor LED lighting?", "Consider verified wattage, lumen output, beam control, weather protection, switching hours and maintainability rather than brightness claims alone.", "outdoor LED,weather rating,lumens"],
    ["How can daylight reduce lighting electricity use?", "Arrange work areas and controls to use available daylight without glare or excessive heat gain, and switch only the zones that still need artificial light.", "daylight,lighting zones,energy saving"],
    ["Why can LED lamps fail before their expected life?", "Heat, enclosed fixtures, voltage conditions, driver quality and switching patterns can affect life and performance, so use compatible fittings and investigate repeated failures.", "LED failure,driver,heat,voltage", "lighting-cost", ELECTRICAL_SAFETY]
  ],
  "water-pumps": [
    ["How is pump horsepower different from electrical input watts?", "Horsepower may describe mechanical output or a nominal class, while the motor's electrical input power is the appropriate value for an electricity-cost estimate.", "pump horsepower,input watts,motor", "water-pump-cost"],
    ["Why is pump water output not the same as electrical power?", "Flow and pressure are hydraulic results, while electricity input also reflects motor and pump efficiency, operating point and system losses.", "pump output,electrical input,flow,head"],
    ["How does tank overflow waste electricity?", "A pump that continues after the tank is full uses energy without useful storage and wastes water, so reliable level control and regular checks matter.", "tank overflow,pump electricity,water level", "water-pump-cost"],
    ["Can an automatic water-level controller save pump runtime?", "A suitable controller can stop unnecessary pumping and reduce overflow, but sensor placement, electrical protection and reliable installation are essential.", "water level controller,pump runtime,overflow", "water-pump-cost", INSTALLER_SAFETY],
    ["How should I estimate daily water-pump runtime?", "Record several normal fill cycles and add their durations, accounting for different seasonal demand rather than guessing from one unusually busy day.", "pump runtime,fill cycle,hours", "water-pump-cost"],
    ["How does delivery head affect pump operation?", "The vertical lift and pipe resistance influence flow, loading and suitability, so two homes using the same motor rating can have different outcomes.", "pump head,pipe resistance,flow"],
    ["Why does a water pump need extra starting capacity?", "Motors can draw a brief starting current above normal running current, which matters for wiring, protection, inverters and generators even when energy cost is based on runtime.", "pump starting current,motor surge,inverter", "inverter-va", INSTALLER_SAFETY],
    ["What maintenance problems can increase pump running time?", "Leaks, blocked pipes, worn components, air entry, low voltage or a faulty level system can reduce delivery and extend runtime, requiring qualified diagnosis.", "pump maintenance,leak,blocked pipe,runtime", "water-pump-cost", ELECTRICAL_SAFETY]
  ],
  "water-heating": [
    ["How do storage and instant geysers differ in energy use?", "Storage units heat and retain a volume of water, while instant units heat during flow; actual energy depends on water volume, temperature rise, losses and usage.", "storage geyser,instant heater,water volume", "geyser-cost"],
    ["How does a geyser thermostat setting affect consumption?", "A higher target temperature usually requires more heat and may increase standing loss, but safe settings and manufacturer guidance should take priority.", "geyser thermostat,temperature,energy", "geyser-cost"],
    ["What is standing heat loss in a storage water heater?", "Heat escapes from stored hot water through the tank and connected pipes, causing reheating even when no hot water is drawn.", "standing loss,storage geyser,insulation"],
    ["Can additional insulation reduce geyser heat loss?", "Only use manufacturer-approved methods that do not cover controls, vents or safety devices; tank and pipe insulation suitability depends on the installation.", "geyser insulation,pipe insulation,heat loss", "geyser-cost", INSTALLER_SAFETY],
    ["Why does incoming water temperature matter?", "Colder inlet water needs a larger temperature rise to reach the same target, so seasonal inlet conditions can change heating energy.", "water temperature,temperature rise,season", "geyser-cost"],
    ["How can I estimate geyser heating duration?", "Use the actual water volume, temperature rise, heater input and efficiency as planning inputs, while recognising thermostat cycling and losses.", "geyser heating time,heater power,volume", "geyser-cost"],
    ["Is a timer useful for a storage geyser?", "A timer can limit unnecessary reheating when schedules are predictable, but it must be correctly rated and should not bypass safety controls.", "geyser timer,schedule,standing loss", "geyser-cost", INSTALLER_SAFETY],
    ["How does solar water heating compare with an electric geyser?", "Solar water heating can reduce purchased heating energy when conditions and sizing are suitable, but backup needs, roof constraints, maintenance and seasonal output vary.", "solar water heater,electric geyser,backup"],
    ["How should I choose a geyser size?", "Base capacity on simultaneous hot-water demand, recovery time, available electrical supply and space, then confirm selection with the manufacturer or installer.", "geyser size,capacity,hot water demand", "geyser-cost", INSTALLER_SAFETY],
    ["What electrical safety checks are important for a geyser?", "Correct earthing, circuit protection, cable sizing, isolation and water-safe installation are essential because the equipment combines high power and water.", "geyser safety,earthing,circuit protection", "geyser-cost", ELECTRICAL_SAFETY]
  ],
  "cooking": [
    ["How does induction cooking differ from resistance heating?", "Induction transfers energy through compatible cookware, while resistance elements heat a surface or element first; actual efficiency varies with equipment, cookware and cooking method.", "induction,resistance cooking,cookware", "induction-cooktop-cost"],
    ["Why does an induction cooktop cycle at lower settings?", "Many cooktops control average heat by varying power or cycling, so rated maximum wattage does not mean full power is drawn continuously.", "induction cycling,power setting,average power", "induction-cooktop-cost"],
    ["What does average power percentage mean in the induction calculator?", "It represents your estimate of average draw as a share of rated power during cooking, accounting for lower settings and cycling.", "average power percentage,induction calculator,rated power", "induction-cooktop-cost"],
    ["What cookware works with an induction cooktop?", "Use cookware identified as induction compatible with a flat base and suitable size, following both cookware and appliance instructions.", "induction cookware,compatible pan,flat base"],
    ["Can a pressure cooker reduce cooking energy?", "Pressure cooking can shorten some recipes, but the outcome depends on food, quantity, heat control and total cooking time rather than a universal percentage.", "pressure cooker,cooking time,energy"],
    ["Is an electric kettle efficient for heating water?", "A kettle heats water directly and can be practical when you heat only the quantity needed, but compare its actual power, time and automatic shutoff operation.", "electric kettle,water heating,quantity"],
    ["When can a microwave use less energy for reheating?", "For suitable small portions, shorter direct heating may use less total energy than heating a larger appliance, but cookware, programme and food quantity matter.", "microwave,reheating,portion"],
    ["How can I estimate rice-cooker electricity use?", "Separate active cooking time from keep-warm time because their power levels and durations can differ substantially, then use measured or documented values.", "rice cooker,keep warm,cooking power", "appliance-cost"],
    ["Why is cooking duration important in an electricity estimate?", "Energy accumulates from power over time, so a lower-power method running much longer may not automatically use less than a higher-power method.", "cooking duration,power,energy", "induction-cooktop-cost"],
    ["Do pan size and lids affect induction cooking?", "A suitable pan base supports proper coupling, while a lid can reduce heat loss for many recipes; follow appliance size limits and cooking needs.", "pan size,lid,induction efficiency"],
    ["Does an induction cooktop use standby electricity?", "Displays and control electronics may draw a small amount while connected; measure safely if standby cost matters and include it with other always-on loads.", "induction standby,display,phantom load", "standby-power-cost", ELECTRICAL_SAFETY],
    ["What electrical safety is required for high-power kitchen appliances?", "Use correctly rated outlets, circuits, plugs and protection, keep connections dry and stop using equipment that overheats, sparks or repeatedly trips protection.", "kitchen safety,high power,outlet,circuit", "induction-cooktop-cost", ELECTRICAL_SAFETY]
  ],
  "laundry": [
    ["How does washing-machine cycle duration affect electricity use?", "A longer programme can accumulate more energy, but power changes during filling, tumbling, heating, spinning and pauses, so duration alone is not the whole result.", "washing cycle,duration,electricity", "washing-machine-cost"],
    ["Does a cold-water wash use less electricity than a heated wash?", "When the machine heats water electrically, temperature choice can be a major load; fabric care, hygiene needs and manufacturer instructions should guide programme selection.", "cold wash,heated wash,water heating", "washing-machine-cost"],
    ["Is a full washing-machine load always more efficient?", "A suitably full load can reduce the number of cycles, but overloading can impair cleaning and strain the machine, so stay within the specified capacity.", "full load,partial load,washing capacity"],
    ["How does spin speed affect total laundry energy?", "Higher spin can remove more water and may reduce later drying needs, while the machine's own motor behaviour, fabric limits and programme design also matter.", "spin speed,drying,laundry energy"],
    ["Which washing programme should I use to save energy?", "Choose the shortest suitable programme and temperature that meets fabric and hygiene needs, then compare the manual or measured consumption for your specific machine.", "washing programme,eco cycle,temperature"],
    ["Why does a washing-machine motor not draw constant power?", "The motor changes direction and speed and may pause during a cycle, while pumps, valves and heaters operate at different times.", "washing motor,cycling,pump,heater", "washing-machine-cost"],
    ["How much does water heating affect washing-machine consumption?", "The effect depends on whether the machine heats water, inlet temperature, selected programme and target temperature; rated machine watts alone may not capture this variation.", "washing water heating,inlet temperature,programme", "washing-machine-cost"],
    ["Can a faster spin reduce electric drying time?", "More water removal can shorten mechanical drying for suitable fabrics, but compare the combined washer and dryer energy rather than assuming one setting always wins.", "spin,dryer,combined energy"],
    ["What maintenance helps a washing machine operate properly?", "Keep filters, inlet screens, drain paths and seals clean according to the manual, level the machine and investigate unusual noise, leakage or cycle delays.", "washing maintenance,filter,drain,seal"],
    ["How do I estimate washing-machine energy per cycle?", "Multiply the representative input watts by cycle hours and divide by one thousand, or use measured kWh when power varies substantially during the programme.", "energy per cycle,washing watts,cycle hours", "washing-machine-cost"]
  ],
  "standby": [
    ["How much standby power can a television use?", "Standby draw varies by model, network features, quick-start settings and connected accessories, so use product information or a suitable meter rather than a universal value.", "television standby,quick start,phantom load", "standby-power-cost"],
    ["Why does a Wi-Fi router use electricity continuously?", "A router remains active to maintain the network even without visible traffic, making its total energy depend on input power and the hours it stays connected.", "router electricity,always on,network", "standby-power-cost"],
    ["Do set-top boxes use electricity when the television is off?", "Many boxes remain powered for updates, recording or quick startup, so television status alone does not confirm that the box is off.", "set top box,standby,television", "standby-power-cost"],
    ["Does a charger use electricity when no device is connected?", "Some chargers draw a small idle load and others draw very little, with condition and design affecting the result; measure only with suitable equipment.", "charger standby,idle power,adapter", "standby-power-cost", ELECTRICAL_SAFETY],
    ["How can I reduce computer standby consumption?", "Use appropriate sleep or shutdown settings, review wake features and connected displays, and avoid disabling updates or security functions without understanding the consequence.", "computer sleep,shutdown,standby"],
    ["Do smart speakers and smart displays count as standby loads?", "They remain powered to listen for commands, maintain connectivity or show information, so their continuous input belongs in an always-on energy total.", "smart speaker,smart display,always on", "standby-power-cost"],
    ["What is a phantom load?", "A phantom load is electricity drawn while a device appears inactive or is waiting in standby, often by controls, displays, adapters or network features.", "phantom load,vampire power,standby", "standby-power-cost"],
    ["Should I switch every appliance off at the wall?", "Disconnect suitable idle devices when convenient, but preserve equipment that needs continuous power for safety, refrigeration, networking, recording or manufacturer-required operation.", "switch off wall,unplug,standby safety", "standby-power-cost", ELECTRICAL_SAFETY]
  ],
  "inverters": [
    ["What is the difference between inverter VA and watts?", "Watts describe real power used by loads, while volt-amperes reflect apparent power and power factor, both of which influence inverter sizing.", "inverter VA,watts,power factor", "inverter-va"],
    ["Why does power factor matter when sizing an inverter?", "A lower power factor can require more apparent-power capacity for the same real watts, so ignoring it may undersize the inverter.", "power factor,apparent power,inverter sizing", "inverter-va"],
    ["What are inverter conversion losses?", "The inverter consumes some energy while converting battery DC to appliance AC, and efficiency can change with load, design and operating conditions.", "inverter loss,conversion efficiency,DC AC", "battery-backup"],
    ["Why must motor starting surge be considered?", "Motors and compressors can briefly demand more current at startup than during steady operation, so continuous watts alone may not describe the required surge rating.", "motor surge,compressor start,inverter", "inverter-va", INSTALLER_SAFETY],
    ["What is the difference between continuous and surge inverter ratings?", "Continuous rating applies to sustained load, while surge rating covers a limited short-duration demand under manufacturer-defined conditions.", "continuous rating,surge rating,inverter", "inverter-va"],
    ["Which household loads should be connected to backup power?", "Prioritise essential loads and list their simultaneous watts, runtime needs and starting behaviour rather than trying to operate every circuit automatically.", "essential load,backup circuit,inverter", "inverter-va", INSTALLER_SAFETY],
    ["How can I estimate inverter backup runtime?", "Start with usable battery energy after depth-of-discharge and efficiency assumptions, then divide by the connected load while allowing for ageing and variable power.", "backup runtime,usable energy,load", "battery-backup"],
    ["Does inverter efficiency stay constant at every load?", "Efficiency can vary at very low, moderate and high loads, and standby consumption also matters when the system remains on for long periods.", "inverter efficiency,load,standby"],
    ["How do I choose an inverter size for future appliances?", "Size for verified present loads plus reasonable headroom, but avoid speculative oversizing that increases cost or operating loss without a defined need.", "inverter size,headroom,future load", "inverter-va", INSTALLER_SAFETY],
    ["What happens when an inverter is overloaded?", "Protection may trip, voltage may fall or equipment may overheat, depending on design; repeated overloads require load reduction and professional assessment.", "inverter overload,trip,overheat", "inverter-va", ELECTRICAL_SAFETY],
    ["Why are earthing and circuit protection important for backup systems?", "Backup sources change how circuits are energised during an outage, making correct isolation, earthing and protective devices essential for people and equipment.", "inverter earthing,protection,isolation", "inverter-va", INSTALLER_SAFETY],
    ["Can I install a home inverter without an electrician?", "Battery, cable, fuse, changeover, earthing and circuit-selection errors can create serious hazards, so installation should be designed and checked professionally.", "inverter installation,electrician,cable,fuse", "inverter-va", INSTALLER_SAFETY]
  ],
  "batteries": [
    ["What do battery amp-hours and voltage tell me?", "Multiplying nominal voltage by amp-hours gives a nominal watt-hour figure, but usable energy is lower after operational limits and conversion losses.", "battery amp hours,voltage,watt hours", "battery-capacity"],
    ["What is the difference between nominal and usable battery energy?", "Nominal energy describes the rated store, while usable energy reflects allowed depth of discharge, efficiency, condition and system limits.", "nominal energy,usable battery,depth of discharge", "battery-backup"],
    ["Why does depth of discharge matter?", "Depth of discharge represents how much stored capacity is used before recharge, influencing available runtime and often affecting battery life according to the chemistry and design.", "depth of discharge,DoD,battery life", "battery-capacity"],
    ["Where do battery efficiency losses occur?", "Charging, internal resistance, self-consumption and inverter conversion can all reduce energy returned to appliances compared with energy put into the system.", "battery efficiency,charging loss,inverter loss", "battery-backup"],
    ["How do lead-acid and lithium batteries differ?", "They differ in usable depth, charging needs, weight, maintenance, protection and ageing, so compare complete compatible systems rather than chemistry labels alone.", "lead acid,lithium,battery chemistry", "battery-capacity", INSTALLER_SAFETY],
    ["Why does battery backup time decline with age?", "Capacity and internal performance change through use, time, temperature and charging history, reducing the energy available under the same load.", "battery ageing,capacity loss,backup time", "battery-backup"],
    ["How does temperature affect a home battery?", "Temperature can influence capacity, charging, life and safety, so keep batteries within manufacturer-specified conditions and away from uncontrolled heat sources.", "battery temperature,capacity,safety", "battery-backup", INSTALLER_SAFETY],
    ["Why do some home batteries need ventilation?", "Certain chemistries and charging conditions can release gas or heat, making manufacturer-specified ventilation and clearances essential.", "battery ventilation,gas,heat", "battery-capacity", INSTALLER_SAFETY],
    ["What routine battery maintenance is appropriate?", "Follow the manufacturer schedule for inspection, cleanliness, terminals and any permitted electrolyte checks; do not improvise work on live or damaged batteries.", "battery maintenance,terminal,inspection", "battery-backup", ELECTRICAL_SAFETY],
    ["Where should a home backup battery be installed?", "Use a stable, protected and accessible location with required ventilation, clearances and environmental limits, away from ignition sources, living hazards and water.", "battery placement,clearance,ventilation", "battery-capacity", INSTALLER_SAFETY]
  ],
  "solar": [
    ["How is rooftop solar system size related to monthly consumption?", "Convert monthly kWh to a daily target and compare it with local sun-hours and system-performance assumptions, while recognising that generation and consumption occur at different times.", "solar size,monthly units,daily energy", "solar-system-size"],
    ["What are peak sun hours?", "Peak sun hours express daily solar resource as equivalent hours at a standard irradiance, not the literal number of daylight hours.", "peak sun hours,solar resource,daylight", "solar-generation"],
    ["What does solar performance ratio represent?", "Performance ratio combines real-world losses such as temperature, wiring, inverter behaviour and mismatch into a planning factor entered by the user.", "performance ratio,solar loss,planning", "solar-generation"],
    ["How does shading affect rooftop solar generation?", "Shade timing, location and array electrical design can reduce output beyond the shaded area alone, so a site-specific shade assessment is important.", "solar shading,roof,output", "solar-generation"],
    ["Which roof orientation is best for solar panels?", "Suitable orientation depends on location, roof shape, shading, tilt and when energy is valuable, so avoid applying one universal direction without assessment.", "solar orientation,tilt,roof"],
    ["Do solar panels generate electricity on cloudy days?", "Panels can still generate under diffuse light, but output changes with cloud thickness, weather and system conditions and is normally below clear-sky potential.", "cloudy solar,diffuse light,generation", "solar-generation"],
    ["How much roof area does a solar system need?", "Area depends on panel dimensions, capacity, spacing, access paths, setbacks, shade and roof obstacles, not capacity alone.", "solar roof area,panels,setback", "rooftop-solar-area"],
    ["Does a roof need a structural check before solar installation?", "The roof must safely support equipment and installation loads while managing wind and waterproofing, requiring assessment by appropriately qualified professionals.", "solar structure,roof load,waterproofing", "rooftop-solar-area", INSTALLER_SAFETY],
    ["How should a solar inverter be sized?", "Array voltage, current, capacity, orientation, clipping strategy, grid requirements and manufacturer limits all matter; a simple panel-kW match is insufficient.", "solar inverter sizing,array voltage,clipping", "solar-system-size", INSTALLER_SAFETY],
    ["Can rooftop solar work without a battery?", "Grid-connected solar commonly operates without batteries and sends available power to household loads or the grid according to system design and local rules.", "solar without battery,grid connected,self consumption"],
    ["Will ordinary rooftop solar provide power during an outage?", "Many grid-connected systems shut down during outages for safety unless designed with approved backup equipment, isolation and a compatible energy source.", "solar outage,anti islanding,backup", "solar-inverter-generator", INSTALLER_SAFETY],
    ["What should I verify about net metering?", "Eligibility, application steps, settlement and technical requirements can change by location and utility, so use current official information before making a financial assumption.", "net metering,utility,official rules"],
    ["Why should solar subsidy information be verified before calculation?", "Program eligibility, rates, caps, approved equipment and deadlines may change, so enter only values confirmed from a current official source.", "solar subsidy,eligibility,official source", "solar-subsidy"],
    ["What maintenance does a rooftop solar system need?", "Inspect performance trends and arrange safe cleaning and electrical checks appropriate to dust, access, weather and manufacturer guidance; roof work carries fall and electrical risks.", "solar maintenance,cleaning,performance", "solar-generation", INSTALLER_SAFETY],
    ["What are the limitations of simple solar payback?", "Simple payback omits or simplifies financing, maintenance, degradation, replacements, changing tariffs and the timing of self-consumption, so it is a screening estimate.", "solar payback,financing,degradation", "solar-payback"]
  ],
  "ev-charging": [
    ["Why is energy drawn from the wall higher than energy added to an EV battery?", "Charging electronics, cables, battery conditioning and other systems introduce losses, so wall energy exceeds stored battery energy under many conditions.", "EV charging loss,wall energy,battery", "ev-charging-cost"],
    ["What is the difference between EV charging power and charging energy?", "Power in kilowatts describes the charging rate, while energy in kilowatt-hours describes the accumulated amount delivered over time.", "EV kW,kWh,charging power", "ev-charging-cost"],
    ["How can I estimate home EV charging time?", "Divide required wall energy by the effective charging power as a starting point, then allow for vehicle limits, tapering, temperature and interruptions.", "EV charging time,charger power,wall energy"],
    ["Does an EV charger need a dedicated circuit?", "Charging is a sustained electrical load, and the circuit, outlet, cable and protection must be assessed for the equipment and installation.", "EV dedicated circuit,charger,wiring", "ev-charging-cost", INSTALLER_SAFETY],
    ["Why is earthing important for home EV charging?", "Correct earthing and protective devices help manage electrical faults in equipment used around a vehicle and sometimes outdoors.", "EV earthing,protection,electrical safety", "ev-charging-cost", INSTALLER_SAFETY],
    ["Which tariff should I use for an EV charging-cost estimate?", "Use the tariff that actually applies to charging at the relevant time, including verified time-based rates or fixed components where appropriate.", "EV tariff,time of use,charging cost", "ev-charging-cost"],
    ["Can charging at a different time reduce cost?", "Only when your verified tariff changes by time or charging schedule affects other billed limits; do not assume off-peak savings without checking the bill and utility rules.", "EV schedule,off peak,time tariff", "ev-charging-cost"],
    ["What electrical inspection is needed before installing an EV charger?", "A qualified professional should check supply capacity, distribution board, cable route, earthing, protection, location and equipment compatibility before installation.", "EV inspection,supply capacity,distribution board", "ev-charging-cost", INSTALLER_SAFETY]
  ],
  "renters": [
    ["What portable energy-saving changes can a renter make?", "Focus on efficient plug-in appliances, suitable LED lamps, removable curtains or seals, power settings and measured operating habits that do not alter building systems.", "renter energy saving,portable,apartment"],
    ["Which energy improvements usually need landlord approval?", "Fixed wiring, high-power circuits, AC mounting, pumps, geysers, solar equipment and changes to windows or structure commonly require written permission and professional work.", "landlord approval,wiring,apartment", undefined, INSTALLER_SAFETY],
    ["How can I understand a shared electricity meter?", "Ask how readings, common-area loads and charges are allocated, record your own submeter where authorised and avoid treating a shared bill as precise appliance evidence.", "shared meter,common area,tenant bill"],
    ["How can apartment ventilation reduce cooling needs?", "Use safe cross ventilation when outdoor conditions are favourable, control direct sun and avoid blocking required building ventilation or fire-safety paths.", "apartment ventilation,cross breeze,cooling"],
    ["Should a renter buy a more efficient appliance?", "Compare expected length of use, verified performance, capacity, purchase and moving constraints with measured consumption of the existing appliance.", "renter appliance,efficiency,replacement"],
    ["Can I measure my own consumption in a rented home?", "Suitable plug-in meters can monitor compatible appliances, while whole-circuit or submeter work requires permission and qualified installation.", "tenant energy meter,smart plug,submeter", "appliance-cost", ELECTRICAL_SAFETY],
    ["How should renters report suspected electrical waste or faults?", "Document symptoms such as heat, noise, repeated tripping or unexplained readings and report them promptly without opening fixed wiring or shared equipment.", "renter electrical fault,report,high bill", undefined, ELECTRICAL_SAFETY]
  ],
  "seasonal": [
    ["How can I prepare my home for lower summer cooling demand?", "Service cooling equipment, clean filters, control direct sun, check door and window gaps and plan ventilation before the hottest period begins.", "summer cooling,filter,shade,ventilation"],
    ["Why can winter water-heating energy increase?", "Colder inlet water needs a larger temperature rise and households may use more hot water, increasing energy even when the heater itself has not changed.", "winter water heating,inlet temperature,geyser", "geyser-cost"],
    ["How does monsoon humidity affect cooling appliances?", "High humidity changes comfort, evaporative-cooler effectiveness and AC moisture removal, so the same temperature and runtime may feel different.", "monsoon humidity,air cooler,AC"],
    ["What appliance maintenance should be done seasonally?", "Before heavy use, inspect filters, fans, pumps, seals, outdoor units and drainage according to manufacturer guidance and arrange service for faults.", "seasonal maintenance,filter,pump,seal"],
    ["How do changing daylight hours affect lighting use?", "Longer or shorter natural-light periods shift switching hours, so update lighting schedules rather than using the same annual assumption.", "daylight hours,lighting schedule,season", "lighting-cost"],
    ["Why is dust cleaning important before cooling season?", "Dust on filters, pads, blades and heat-transfer surfaces can reduce airflow or performance, but cleaning methods must suit the equipment.", "dust cleaning,cooling season,airflow"],
    ["What should I switch off before a long holiday?", "Disconnect suitable nonessential loads, leave safety, security, refrigeration and network equipment as needed, and follow manufacturer shutdown guidance.", "holiday shutdown,unplug,standby", "standby-power-cost", ELECTRICAL_SAFETY],
    ["How can I compare electricity use between seasons fairly?", "Compare kWh per day and note weather, occupancy and appliance schedules, because different billing-period lengths and tariffs can distort the final amount.", "seasonal comparison,kWh per day,bill", "electricity-bill"]
  ],
  "safety": [
    ["Can old wiring increase electricity use?", "Damaged or poor connections can create heat and voltage problems, but age alone does not quantify waste; inspection is needed when symptoms or unexplained consumption appear.", "old wiring,energy loss,inspection", undefined, ELECTRICAL_SAFETY],
    ["What are signs of a loose electrical connection?", "Flickering, buzzing, heat, discolouration, burning smell or intermittent operation can indicate danger; isolate use when safe and seek urgent professional help.", "loose connection,heat,buzzing,burning smell", undefined, ELECTRICAL_SAFETY],
    ["Why are overloaded sockets dangerous?", "Exceeding the rating of outlets, plugs or circuits can overheat connections and damage protection or equipment, especially with high-power appliances.", "overloaded socket,overheat,high power", undefined, ELECTRICAL_SAFETY],
    ["How should extension boards be used safely?", "Use a certified board within its rating for appropriate loads, keep it dry and visible, and never daisy-chain boards or use damaged cables.", "extension board,power strip,rating", undefined, ELECTRICAL_SAFETY],
    ["Why is electrical earthing important?", "Earthing provides part of the fault-protection path and works with protective devices; it must be designed, tested and maintained rather than assumed from a socket shape.", "earthing,fault protection,safety", undefined, ELECTRICAL_SAFETY],
    ["Which appliances may need dedicated circuits?", "High-power or sustained loads such as some heaters, cooktops, pumps, ACs and EV chargers may require dedicated wiring and protection based on their ratings.", "dedicated circuit,high power,protection", undefined, INSTALLER_SAFETY],
    ["When should I call a qualified electrician?", "Seek help for shocks, heat, burning smell, repeated tripping, water exposure, damaged wiring, major new loads or any work inside fixed electrical systems.", "call electrician,shock,tripping,wiring", undefined, ELECTRICAL_SAFETY],
    ["Can unexplained consumption indicate an electrical fault?", "It can also reflect changed runtime, billing or meter issues, so compare records first and arrange safe inspection when the increase persists or warning signs appear.", "unexplained consumption,electrical fault,high bill", "electricity-bill", ELECTRICAL_SAFETY]
  ],
  "ghar-tools": [
    ["Why are Ghar Energy Tools results estimates rather than guarantees?", "The calculators use the values and simplified assumptions entered by the visitor, while real equipment cycles and household conditions vary.", "calculator estimate,assumptions,limitations"],
    ["Why do the calculators ask for my own tariff and wattage?", "Tariffs and appliance ratings vary, so user-entered values are more transparent and current than a hidden universal price or consumption claim.", "user tariff,wattage,input", "appliance-cost"],
    ["How do Ghar Energy Tools calculators work offline?", "After the PWA has cached the relevant pages, calculations run locally in the browser without a calculation API, subject to normal browser storage and cache behaviour.", "offline,PWA,calculator,cache"],
    ["Are my calculator inputs uploaded or stored?", "Calculator arithmetic runs in the browser and the site does not require an account or calculation database; browser and hosting infrastructure may still handle ordinary web requests.", "privacy,calculator input,local browser"],
    ["How do I choose the right Ghar Energy Tools calculator?", "Start with the equipment-specific tool when available because it models relevant factors such as count, duty cycle or cycles; otherwise use the general appliance calculator.", "choose calculator,appliance tool,directory", "appliance-cost"]
  ]
};

const answerClosers = [
  "For a useful household check, record the equipment setting, actual runtime and any meter reading over several normal days. Use the nameplate or manufacturer documentation and your own recent bill when converting energy into cost. Conditions, maintenance, controls and local tariff design can change the result, so treat the estimate as a planning aid rather than a guaranteed saving.",
  "A practical comparison should use your household's real schedule, the product's documented input and a recent bill rather than a universal consumption or price. Check more than one normal day when the load cycles. Equipment condition, weather, controls and user behaviour can change the outcome, so confirm important decisions with measured evidence and appropriate professional advice.",
  "Start by writing down the value you can verify, such as input watts, accumulated kWh, operating time or a control setting. Compare like-for-like periods and keep fixed bill charges separate from energy use where relevant. Actual performance varies with installation, maintenance, climate and household habits, which is why the result should guide investigation rather than promise a saving.",
  "Use the appliance manual, nameplate and your own observations as the primary inputs, then compare the estimate with a suitable meter or several electricity bills when possible. Avoid assuming that one household's figure applies to another. Usage pattern, equipment design, local supply conditions and tariff structure can all alter energy and cost, and safety should take priority over experimentation."
] as const;

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const faqRegistry: FaqDefinition[] = faqCategories.flatMap(
  (category, categoryIndex) =>
    faqSeeds[category.slug].map((seed, index) => ({
      slug: `${category.slug}-${slugify(seed[0])}`,
      question: seed[0],
      answer: `${seed[1]} ${answerClosers[index % answerClosers.length]}`,
      category: category.slug,
      keywords: seed[2].split(","),
      sortOrder: categoryIndex * 100 + index,
      relatedCalculatorSlugs: seed[3] ? [seed[3]] : undefined,
      safetyNotice: seed[4],
      sourceNote:
        "Review time-sensitive details against current manufacturer, utility or official guidance."
    }))
);

export const faqCategoryMap = new Map(
  faqCategories.map((category) => [category.slug, category])
);

export const calculatorTitleBySlug = new Map(
  calculatorRegistry.map((calculator) => [calculator.slug, calculator.shortTitle])
);

export function filterFaqs(
  faqs: readonly FaqDefinition[],
  query: string,
  category: FaqCategorySlug | "all"
) {
  const normalisedQuery = query.trim().toLowerCase();
  return faqs.filter((faq) => {
    const categoryLabel = faqCategoryMap.get(faq.category)?.label ?? "";
    const matchesCategory = category === "all" || faq.category === category;
    const matchesQuery =
      !normalisedQuery ||
      [faq.question, faq.answer, categoryLabel, ...faq.keywords]
        .join(" ")
        .toLowerCase()
        .includes(normalisedQuery);
    return matchesCategory && matchesQuery;
  });
}

export function buildFaqStructuredData(faqs: readonly FaqDefinition[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };
}
