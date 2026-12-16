export const IMG = {
  hall: "/images/hall.jpg",
  conveyor: "/images/conveyor.jpg",
  mill: "/images/mill.jpg",
  cnc: "/images/cnc.jpg",
  automation: "/images/automation.jpg",
  cockpit: "/images/cockpit.jpg",
  cockpitTwo: "/images/cockpitTwo.jpg",
  turbine: "/images/turbine.jpg",
  radar: "/images/radar.jpg",
  radarMast: "/images/automation.jpg",
  copperBlue: "/images/copperBlue.jpg",
  copperRed: "/images/copperRed.jpg",
  copperBright: "/images/copperBright.jpg",
  braid: "/images/braid.jpg",
  steelBraid: "/images/sleeves.jpg",
  rfCoax: "/images/rfCoax.jpg",
  thermocouple: "/images/thermocouple.jpg",
  sleeves: "/images/sleeves.jpg",
  sectorNaval: "/images/sector-naval.jpg",
  sectorRailway: "/images/sector-railway.jpg",
  sectorNuclear: "/images/sector-nuclear.jpg",
  sectorRadio: "/images/sector-radio.jpg",
  sectorSubstation: "/images/sector-substation.jpg",
};

export const NAV = [
  { label: "Company", href: "#story" },
  { label: "Product Range", href: "#range" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Testing", href: "#quality" },
  { label: "Applications", href: "#applications" },
  { label: "Enquiry", href: "#enquiry" },
];

export const EXPLORE = [
  {
    id: "range",
    kicker: "What We Offer",
    title: "Hookup & Equipment Wire",
    copy: "JSS-51034 · MIL-W-16878 · BS 3G 210",
    image: IMG.copperRed,
    span: "col-span-6 md:col-span-4 md:col-start-2 lg:col-span-3 lg:col-start-2",
    ratio: "aspect-[4/3]",
    offset: "md:mt-0",
  },
  {
    id: "capabilities",
    kicker: "Build & Materials",
    title: "Copper, Silver & PTFE",
    copy: "Multicore, sleeves, tapes & R&D",
    image: IMG.copperBlue,
    span: "col-span-6 md:col-span-4 md:col-start-7 lg:col-span-3 lg:col-start-8",
    ratio: "aspect-[4/3]",
    offset: "md:-mt-10",
  },
  {
    id: "quality",
    kicker: "Quality & Lab",
    title: "100% Lab Tested",
    copy: "Dedicated lab · Test reports on record",
    image: IMG.automation,
    span: "col-span-6 md:col-span-4 md:col-start-5 lg:col-span-3 lg:col-start-5",
    ratio: "aspect-[16/11]",
    offset: "md:-mt-6",
  },
  {
    id: "applications",
    kicker: "Key Applications",
    title: "12 Industrial Sectors",
    copy: "Defence, nuclear, aerospace, rail →",
    image: IMG.cockpit,
    span: "col-span-6 md:col-span-4 md:col-start-3 lg:col-span-3 lg:col-start-9",
    ratio: "aspect-[4/3]",
    offset: "md:mt-2",
  },
];

/** Horizontal scroll range — each panel carries its own construction spec. */
export const RANGE = [
  {
    name: "Hookup & Equipment Wires",
    code: "MIL-W-16878 · JSS-51034",
    family: "Single conductor · PTFE insulated",
    blurb:
      "Premium PTFE (Teflon*) insulated hookup and equipment wires meeting JSS-51034, MIL-W-16878 and BS3G210. Heat resistant, chemically inert and flame retardant (−200 °C to +260 °C).",
    image: IMG.copperRed,
    specs: [
      ["Conductor", "Copper · Silver plated"],
      ["Standards", "JSS-51034 · MIL-W-16878 · BS3G210"],
      ["Operating Temp", "−200 °C to +260 °C"],
      ["Insulation", "Halogen-free PTFE"],
    ],
  },
  {
    name: "Multicore & Multipair Cables",
    code: "BUILT TO DRAWING",
    family: "Multi-element · screened",
    blurb:
      "PTFE insulated multicore and multipair electrical cables twisted, taped and screened into a single compact jacket — engineered for limited space and high current applications.",
    image: IMG.copperBlue,
    specs: [
      ["Elements", "Multicore · multipair"],
      ["Screen", "Tinned / Silver braid"],
      ["Insulation", "PTFE"],
      ["Use", "Limited space · high current"],
    ],
  },
  {
    name: "Sheathed Cables",
    code: "HEAVY DUTY",
    family: "Protected multicore",
    blurb:
      "PTFE insulated and sheathed cables offering superior chemical inertness, fire resistance and mechanical protection for marine, naval and industrial environments.",
    image: IMG.conveyor,
    specs: [
      ["Sheath", "Halogen-free · flame retardant"],
      ["Chemical", "Inert to oils & solvents"],
      ["Fire Rating", "Fire resistant"],
      ["Testing", "100% Lab tested"],
    ],
  },
  {
    name: "Thermocouple & RTD Cables",
    code: "SENSOR & CONTROL",
    family: "Compensating & RTD",
    blurb:
      "PTFE insulated thermocouple and RTD cables for temperature sensors, transducers, flow meters and process control equipment.",
    image: IMG.thermocouple,
    specs: [
      ["Types", "Thermocouple · RTD"],
      ["Temperature", "−200 °C to +260 °C"],
      ["Use", "Sensors · transducers · flow meters"],
      ["Testing", "100% Lab tested"],
    ],
  },
  {
    name: "High Temperature Cables",
    code: "UP TO 1500 °C",
    family: "Extreme temperature",
    blurb:
      "Fire-proof wiring and high temperature cables rated up to 1500 °C for furnaces, ovens, steel plants, cement plants and industrial heaters.",
    image: IMG.mill,
    specs: [
      ["Rating", "Up to 1500 °C"],
      ["Insulation", "PTFE"],
      ["Conductor", "Copper"],
      ["Use", "Furnace · Steel · Cement"],
    ],
  },
  {
    name: "High Voltage (Corona Resistant) Cables",
    code: "HIGH VOLTAGE",
    family: "Corona resistant",
    blurb:
      "PTFE insulated high voltage cables engineered to resist corona discharge in power-stations, UPS, transformers, radar and defence electronics.",
    image: IMG.turbine,
    specs: [
      ["Dielectric", "Corona-resistant PTFE"],
      ["Voltage", "High-voltage rated"],
      ["Testing", "100% Lab tested"],
      ["Applications", "Radar · UPS · Power"],
    ],
  },
  {
    name: "RF Coaxial Cable",
    code: "HIGH FREQUENCY",
    family: "PTFE dielectric",
    blurb:
      "PTFE insulated RF coaxial cable for radio, microwave, radar, satellite and missile communication systems.",
    image: IMG.rfCoax,
    specs: [
      ["Insulation", "PTFE"],
      ["Impedance", "50 Ω · 75 Ω"],
      ["Shield", "Silver-plated Cu braid"],
      ["Use", "Radio · Microwave · Radar"],
    ],
  },
  {
    name: "PTFE Electrical Sleeves & Tapes",
    code: "TUBES · TAPES",
    family: "Insulating sleeves & tapes",
    blurb:
      "PTFE (Teflon*) electrical sleeves (tubes) and tapes for busbar, connector and wire-harness insulation, plus custom designs built by our R&D Labs.",
    image: IMG.sleeves,
    specs: [
      ["Forms", "Sleeves (tubes) · Tapes"],
      ["Temperature", "−200 °C to +260 °C"],
      ["Properties", "Halogen-free · chemically inert"],
      ["Build", "Standard & custom R&D"],
    ],
  },
];

export const STATS = [
  { value: 30, suffix: "+ yrs", label: "Promoter engineering experience" },
  { value: 1500, suffix: " °C", label: "High temperature cables" },
  { value: 100, suffix: " %", label: "Production lab tested" },
  { value: 260, suffix: " °C", label: "Continuous PTFE rating (−200 to +260 °C)" },
];

export const PROCESS = [
  {
    stage: "Raw Material",
    items: [
      ["Superior grade copper", "Procured from reliable, renowned brands for high conductivity"],
      ["Virgin PTFE resin", "Premium Teflon* grade resin for chemical inertness & shelf life"],
      ["Silver & nickel plating", "High-frequency skin performance and oxidation resistance"],
      ["Strict incoming QC", "Verified material certificates before any run begins"],
    ],
  },
  {
    stage: "Insulation",
    items: [
      ["PTFE insulation & sheath", "Halogen-free insulation and sheath, flame retardant"],
      ["PTFE sleeves & tapes", "Electrical sleeves (tubes) and tapes for harness insulation"],
      ["Heat & chemical resistance", "Fire resistant, chemically inert (−200 °C to +260 °C)"],
      ["Wall control", "Gauged along the full run, not spot-checked"],
    ],
  },
  {
    stage: "R&D & Build",
    items: [
      ["Custom R&D engineering", "Experienced engineers & technicians designing to client spec"],
      ["30+ years promoter expertise", "Specialized in defence, marine, aerospace & high-temp cables"],
      ["Cost-effective innovation", "Developing efficient alternatives to conventional market cables"],
      ["Trained team", "Qualified personnel for all operations"],
    ],
  },
  {
    stage: "Lab Testing",
    items: [
      ["100% production tested", "Tested in our specially designed in-house laboratory"],
      ["Archived test reports", "Test report prepared and kept on record for every batch"],
      ["Standards compliance", "Meets JSS-51034, MIL-W-16878 & BS3G210"],
      ["Export packing", "Seaworthy cartons with full documentation included"],
    ],
  },
];

export const APPROVALS = [
  ["JSS-51034", "Indian Defence Services Specification"],
  ["MIL-W-16878", "US Military Specification"],
  ["BS 3G 210", "British Aerospace & Equipment Wire Standard"],
  ["100% Lab Tested", "Specially designed lab · Test reports archived"],
  ["Halogen-Free", "Heat, chemical & fire resistant (−200 °C to +260 °C)"],
  ["Custom R&D", "Built to client drawing by our R&D Labs"],
];

export const SECTORS = [
  ["Defense Electronics & Radar", "Radar applications, satellites and missiles", "CATALOGUE", IMG.radar],
  ["Defence, Marine & Aerospace OEMs", "Naval vessels, aircrafts and avionics looms", "CATALOGUE", IMG.sectorNaval],
  ["Railway Signaling & Lighting", "Trackside signalling, coach lighting and control", "CATALOGUE", IMG.sectorRailway],
  ["High Precision Electrical Equipments", "Tight-tolerance instrumentation and control panels", "CATALOGUE", IMG.automation],
  ["Limited Space & High Current", "Compact routing with high thermal & current capacity", "CATALOGUE", IMG.copperBlue],
  ["Nuclear Power Systems", "Reactor control equipments and safety instrumentation", "CATALOGUE", IMG.sectorNuclear],
  ["Radio & Microwave Communication", "Low-loss RF coaxial and high-frequency feeds", "CATALOGUE", IMG.sectorRadio],
  ["Excavators, Lifts & Performance Auto", "Heavy machinery, traction and high-performance vehicles", "CATALOGUE", IMG.cnc],
  ["Industrial Heaters & High Temp", "Thermal elements and extreme heat zones", "CATALOGUE", IMG.mill],
  ["Sensors, Transducers & Flow Meters", "Temperature sensors, RTD and thermocouple leads", "CATALOGUE", IMG.thermocouple],
  ["Power-Stations, UPS & Transformers", "Power supply instruments, inverters and switchgear", "CATALOGUE", IMG.sectorSubstation],
  ["Furnace, Oven, Steel & Cement Plants", "Fire-proof wiring and wire harnesses up to 1500 °C", "CATALOGUE", IMG.cockpitTwo],
];

export const GALLERY = [
  { src: IMG.hall, caption: "The extrusion hall", span: "md:col-span-6 md:row-span-2" },
  { src: IMG.copperBright, caption: "Conductor, stripped", span: "md:col-span-3" },
  { src: IMG.cockpitTwo, caption: "Avionics bay looms", span: "md:col-span-3" },
  { src: IMG.conveyor, caption: "Lay-up line", span: "md:col-span-3" },
  { src: IMG.braid, caption: "Braid, 0.10 mm", span: "md:col-span-3" },
  { src: IMG.radar, caption: "Radar mast, at sea", span: "md:col-span-6" },
  { src: IMG.cnc, caption: "Tool room", span: "md:col-span-6" },
];

export const NOTES = [
  { date: "12 Feb", tag: "Materials", title: "Why PTFE holds up where PVC gives up", read: "6 min" },
  { date: "28 Jan", tag: "Standards", title: "MIL-W-16878 type letters, decoded", read: "4 min" },
  { date: "09 Jan", tag: "Conductor", title: "Silver vs nickel plating: a practical guide", read: "5 min" },
  { date: "21 Dec", tag: "Testing", title: "What 100% HIPOT actually protects you from", read: "8 min" },
];

export const VOICES = [
  {
    quote:
      "We sent them a burnt sample from a failed harness with no drawing. Three weeks later we had a first article that passed on the bench.",
    author: "Programme lead",
    role: "Tier-1 aerospace supplier",
  },
  {
    quote:
      "Every reel arrives with its test sheet. On a naval refit, that paperwork is worth as much as the cable itself.",
    author: "Electrical superintendent",
    role: "Marine retrofit, west coast",
  },
  {
    quote:
      "Small lots, odd cores, non-standard colours — the big houses turn these down. PTFE Electronics just builds them.",
    author: "Procurement head",
    role: "Railway signalling contractor",
  },
];
