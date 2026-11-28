export type CareerRole = "Firmware Developer" | "PCB Designer";

export type CareerSection = {
  title: string;
  items: string[];
};

export type Career = {
  slug: "firmware-developer" | "pcb-designer";
  category: "FIRMWARE" | "HARDWARE";
  title: CareerRole;
  summary: string;
  skills: string[];
  supportingLine: string;
  department: string;
  employment: "Full-time";
  workArrangements: "Remote / Hybrid / On-site";
  deadline: "15 December 2026";
  level: "Entry level";
  experience: "Fresh graduates or approximately 1 year of relevant experience";
  education: "Bachelor’s degree in Electrical Engineering";
  about: string[];
  responsibilities: string[];
  experienceNote: string[];
  requiredSkills: string[];
  additionalSections: CareerSection[];
};

export const CAREERS: Career[] = [
  {
    slug: "firmware-developer",
    category: "FIRMWARE",
    title: "Firmware Developer",
    summary: "Build embedded firmware and bring new hardware to life.",
    skills: ["C / C++", "Python", "ESP32 / STM32", "Hardware debugging"],
    supportingLine: "ESP-IDF • STM32CubeIDE • PlatformIO • Git",
    department: "Firmware and Embedded Systems",
    employment: "Full-time",
    workArrangements: "Remote / Hybrid / On-site",
    deadline: "15 December 2026",
    level: "Entry level",
    experience:
      "Fresh graduates or approximately 1 year of relevant experience",
    education: "Bachelor’s degree in Electrical Engineering",
    about: [
      "We are looking for an entry-level Firmware Developer with a strong practical grip on C++, C and Python and hands-on experience with both Espressif ESP devices such as ESP32 and STM32 microcontrollers.",
      "You must be able to develop complete, end-to-end firmware for finished products, from requirements and architecture through implementation, hardware integration, testing, validation and release.",
      "You will also bring up new PCBs, debug hardware interactions and build GUIs that let teams configure, test and monitor hardware.",
    ],
    responsibilities: [
      "Develop, test and maintain modular C/C++ firmware for ESP and STM32 platforms.",
      "Write Python tools for testing, automation, diagnostics and data analysis.",
      "Bring up new PCBs by checking power, clocks, reset, boot behaviour and peripheral operation with the hardware team.",
      "Implement drivers and interfaces such as UART, SPI, I²C and CAN; integrate sensors and connectivity as required.",
      "Debug hardware and firmware using JTAG/SWD, logs, oscilloscopes and logic analyzers. Reproduce faults and document the cause, fix and verification.",
      "Independently design and build graphical user interfaces for hardware configuration, control, live data display and diagnostics using an appropriate framework such as PySide/PyQt or a web UI.",
      "Connect GUIs to hardware through the relevant serial, USB or network protocol. Handle connection failures and present useful status and error messages.",
      "Hand over GUI source code, setup and build instructions, interface or API definitions, sample commands, test results and known limitations to application developers or the gateway team.",
      "Use Git, review code and maintain firmware and test documentation.",
      "Communicate progress, explain technical problems clearly and coordinate hardware, application and gateway integration.",
    ],
    experienceNote: [
      "Fresh graduates remain eligible.",
      "Required hands-on experience may come from university projects, personal projects, internships or employment; one year of paid work is not a compulsory minimum.",
    ],
    requiredSkills: [
      "Strong command of C++, C and Python with demonstrable project work.",
      "Hands-on experience with both ESP devices such as ESP32 and STM32 microcontrollers.",
      "Strong practical command of ESP-IDF, STM32CubeIDE, PlatformIO and Git, including project configuration, builds, flashing, debugging and version control.",
      "Understanding of interrupts, timers, memory, peripherals, bare-metal development and RTOS fundamentals.",
      "Ability to read schematics and datasheets, bring up PCBs and distinguish hardware faults from firmware defects.",
      "Strong debugging skills using breakpoints, logs, programming tools and appropriate bench instruments.",
      "Ability to independently create a working GUI that interacts with hardware and document it for handover to application developers or the gateway team.",
      "Strong communication skills, clear technical documentation and effective coordination across teams.",
    ],
    additionalSections: [
      {
        title: "Helpful additional knowledge",
        items: [
          "Nordic nRF devices, Raspberry Pi and NVIDIA Jetson experience is optional and a plus.",
          "Embedded Linux: command-line tools, cross-compilation, services, hardware interfaces, deployment and troubleshooting.",
          "ML/AI on embedded or edge devices: preparing sensor data, integrating trained models, running inference and understanding memory, latency and compute limits.",
          "Bootloaders, OTA updates, automated testing, continuous integration and secure device communication.",
          "Good spoken English for technical, customer or team meetings is a plus. Strong communication skills are required.",
        ],
      },
      {
        title: "Application materials",
        items: [
          "Provide your CV and a portfolio link or PDF.",
          "ESP and STM32 projects.",
          "C/C++ or Python code.",
          "A hardware GUI example, where available.",
          "A video, screenshots or repository demonstrating the GUI and hardware interaction.",
          "Explain your contribution, tools used, debugging approach and results.",
          "Academic and personal projects are welcome. Share only material you are permitted to disclose.",
        ],
      },
    ],
  },
  {
    slug: "pcb-designer",
    category: "HARDWARE",
    title: "PCB Designer",
    summary:
      "Design circuit boards, validate prototypes and prepare tested hardware for the firmware team.",
    skills: ["Schematic design", "PCB layout", "Board bring-up", "Firmware flashing"],
    supportingLine: "Multilayer boards • Manufacturing files • Hardware validation",
    department: "Hardware Engineering",
    employment: "Full-time",
    workArrangements: "Remote / Hybrid / On-site",
    deadline: "15 December 2026",
    level: "Entry level",
    experience:
      "Fresh graduates or approximately 1 year of relevant experience",
    education: "Bachelor’s degree in Electrical Engineering",
    about: [
      "We are looking for an entry-level PCB Designer who can develop schematics and PCB layouts and support the complete prototype cycle.",
      "When fabricated and assembled boards arrive, you should be able to inspect them, perform basic bring-up, flash the firmware supplied by our firmware team and hand over a tested, documented board for firmware development.",
    ],
    responsibilities: [
      "Create schematics, component libraries and verified footprints in a PCB design tool.",
      "Design multilayer layouts with appropriate placement, routing, grounding, return paths and power distribution.",
      "Run electrical and design rule checks and address manufacturability and testability concerns.",
      "Prepare manufacturing deliverables including Gerbers, drill files, a bill of materials, pick-and-place data and assembly drawings.",
      "Inspect fabricated and assembled boards for visible defects, polarity, assembly errors and shorts before power-up.",
      "Use a current-limited supply and suitable test equipment to check power rails, current draw, clocks, reset and programming connections.",
      "Connect a suitable programmer or debugger and flash the correct supplied firmware image using the team’s documented procedure.",
      "Verify programming success and basic operation; record board revision, firmware version, test results and any unresolved faults.",
      "Hand over the tested PCB, pinout, programming instructions and bring-up notes to firmware developers; help them investigate hardware issues.",
    ],
    experienceNote: [
      "Fresh graduates remain eligible.",
      "Hands-on experience may come from university projects, personal projects, internships or employment.",
    ],
    requiredSkills: [
      "Ability to design schematics and PCB layouts in Altium Designer, EasyEDA, KiCad or an equivalent tool, with practical proficiency in at least one and readiness to work in the team’s selected tool.",
      "Ability to manage symbols, footprints, design rules, layer stack-ups and fabrication outputs.",
      "Sound analog, digital and mixed-signal foundations; ability to read datasheets and verify component choices and footprints.",
      "Understanding of fabrication and assembly, test points, EMC and signal integrity fundamentals.",
      "Strong hands-on debugging skills using a multimeter, oscilloscope and bench supply to isolate power, reset, clock, soldering and interface faults.",
      "Ability to bring up boards after fabrication and assembly, flash supplied firmware through the applicable interface and verify basic operation before handover.",
      "Clear documentation, systematic testing and effective communication with firmware developers and manufacturers.",
    ],
    additionalSections: [
      {
        title: "Helpful additional knowledge and portfolio",
        items: [
          "Helpful knowledge includes differential pairs, controlled impedance, power electronics and hardware rework.",
          "Provide a CV and a portfolio link or PDF with schematics, layouts, board photographs or project case studies.",
          "Academic projects are welcome.",
          "Explain your own work, any firmware flashing or bring-up performed, and the test results.",
          "Share only material you are permitted to disclose.",
        ],
      },
    ],
  },
];

