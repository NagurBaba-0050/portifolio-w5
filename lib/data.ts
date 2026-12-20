/**
 * Single source of truth for every piece of portfolio content.
 * Edit this file to update text, links, projects and images — no component changes needed.
 */

export const person = {
  name: 'Elluru Nagur Baba',
  initials: 'NB',
  role: 'B.Tech ECE Student',
  university: 'Presidency University, Bengaluru',
  years: '2023 – 2027',
  tagline: 'Where circuits, signals and code meet.',
  summary:
    'Analytical ECE student with a blend of electronics fundamentals, signal processing and programming. Quick learner, passionate about embedded systems, IoT and robotics, with working knowledge of MATLAB.',
  volunteer:
    'Volunteers as an on-duty Student Coordinator in the Placement Department, coordinating students and guiding them to HR panels during recruitment drives.',
  location: 'Bengaluru, India',
  email: 'ellurungr@gmail.com',
  phone: '+91-9441671704',
  github: 'https://github.com/NagurBaba-0050',
  githubUser: 'NagurBaba-0050',
  linkedin: 'https://www.linkedin.com/in/nagur-baba-5015672a1',
  resume: '/portifolio-w5/resume/Elluru-Nagur-Baba-CV.pdf',
  photo: '/portifolio-w5/images/profile.jpg',
  status: 'Open to internships',
  roles: ['ECE Student', 'Embedded Systems Enthusiast', 'IoT & Robotics Builder', 'MATLAB Learner'],
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const

export const stats = [
  { value: '3', label: 'Projects built' },
  { value: "B.Tech ECE '27", label: 'Presidency University' },
  { value: '4', label: 'Languages spoken' },
  { value: 'MATLAB', label: 'Onramp certified' },
]

export type SkillGroup = {
  title: string
  icon: 'code' | 'wrench' | 'cpu' | 'waves' | 'users'
  /** level 1–5 renders as signal-strength bars; omit for chip-only groups */
  items: { name: string; level?: number }[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Programming',
    icon: 'code',
    items: [
      { name: 'Java', level: 4 },
      { name: 'Python', level: 4 },
      { name: 'C (basics)', level: 3 },
      { name: 'Embedded C (Arduino)', level: 4 },
    ],
  },
  {
    title: 'Tools & IDEs',
    icon: 'wrench',
    items: [
      { name: 'VS Code', level: 4 },
      { name: 'MATLAB', level: 3 },
      { name: 'Cadence (basics)', level: 2 },
      { name: 'Keil µVision', level: 3 },
      { name: 'Arduino IDE', level: 5 },
    ],
  },
  {
    title: 'Hardware',
    icon: 'cpu',
    items: [
      { name: 'Arduino Uno', level: 5 },
      { name: 'Raspberry Pi', level: 3 },
      { name: 'Sensors (DHT, soil, LDR, MQ)', level: 4 },
      { name: 'DC Motors', level: 4 },
      { name: 'LCD (I2C)', level: 4 },
    ],
  },
  {
    title: 'Core ECE',
    icon: 'waves',
    items: [
      { name: 'Electronics fundamentals', level: 4 },
      { name: 'Signal processing', level: 3 },
    ],
  },
  {
    title: 'Soft skills',
    icon: 'users',
    items: [
      { name: 'Communication' },
      { name: 'Innovative thinking' },
      { name: 'Adaptability' },
      { name: 'Problem solving' },
      { name: 'Time management' },
      { name: 'Analytical thinking' },
    ],
  },
]

export type Project = {
  id: 'greenhouse' | 'robot' | 'dc-motor'
  title: string
  board: string
  course?: string
  meta: string
  team?: string
  summary: string
  overview: string[]
  highlights: { title: string; items: string[] }[]
  tags: string[]
  cover: string
  circuits?: { src: string; alt: string; caption: string }[]
  challenges?: string[]
  results?: string[]
  gallery: { src: string; alt: string }[]
  videoUrl?: string
  process?: { title: string; detail: string }[]
  diagram: { inputs: string[]; core: string; outputs: string[] }
}

export const projects: Project[] = [
  {
    id: 'greenhouse',
    title: 'Greenhouse Monitoring System',
    board: 'Arduino Uno',
    course: 'Innovative Projects using Arduino (ECE2010)',
    meta: 'Presidency University · June 2024 · Guide: Neeraj, Asst. Prof. (Mech)',
    team: 'IPA-142 · 6 members',
    summary:
      'Low-cost real-time monitoring of temperature, humidity, soil moisture, light, gas and smoke — with relay-driven fan and water pump.',
    overview: [
      'A low-cost, user-friendly greenhouse monitoring system built on an Arduino Uno. Sensors measure temperature and humidity (DHT11), soil moisture, light intensity (LDR) and gas / smoke levels (MQ series). Readings are processed by the Arduino and shown on an LCD and the serial monitor in real time.',
      'Control logic uses preset thresholds: if temperature rises, a fan switches on through a relay; if soil moisture drops, a water pump irrigates automatically. The design can be extended with a WiFi module for remote monitoring, alerts and data logging.',
      'Team IPA-142: Vaibhavi V, Rakshitha H N, Kavana R, Yashmitha P, Harshith Kumar C and Elluru Nagur Baba.',
    ],
    highlights: [
      {
        title: 'Objectives',
        items: [
          'Low-cost automated monitoring of growing conditions',
          'Timely insights so growers can intervene early',
          'A practical learning tool for hobbyists, farmers and educators',
        ],
      },
      {
        title: 'Benefits',
        items: [
          'Stable environment for better crop yield',
          'Reduced water waste via soil-moisture-based irrigation',
          'Energy efficient: fan and pump run only when needed',
          'Modular and scalable',
        ],
      },
      {
        title: 'Hardware used',
        items: [
          'Arduino Uno + breadboard and jumper wires',
          'DHT11 temperature & humidity sensor',
          'Soil moisture sensor, LDR light sensor',
          'MQ gas and smoke sensors',
          '16x2 LCD display, relay modules',
          'DC fan, submersible water pump, 9V batteries',
        ],
      },
    ],
    tags: ['Arduino Uno', 'Embedded C', 'DHT11', 'Soil Moisture Sensor', 'LDR', 'MQ Gas Sensors', 'LCD', 'Relay Module'],
    cover: '/portifolio-w5/images/projects/greenhouse-prototype.jpg',
    process: [
      { title: 'Phase 1 · Research', detail: 'Project estimation, research on required components and design, source code study.' },
      { title: 'Phase 2 · Build', detail: 'Assembled the Arduino with all sensors and actuators, customised and executed the code, configured the network.' },
      { title: 'Phase 3 · Finish', detail: 'Cleared obstacles, tested the setup repeatedly and presented the final prototype at the Innovation Expo.' },
    ],
    diagram: {
      inputs: ['DHT11 temp / humidity', 'Soil moisture', 'LDR light', 'MQ gas sensors'],
      core: 'Arduino Uno',
      outputs: ['I2C LCD display', 'Relay → Fan', 'Relay → Water pump', 'WiFi / GSM (expandable)'],
    },
    circuits: [
      {
        src: '/portifolio-w5/images/projects/gas-circuit-esp8266.jpg',
        alt: 'ESP8266 WiFi IoT board wired to MQ135, MQ2, MQ3 and MQ4 gas sensors, a pressure sensor and a temperature and humidity sensor',
        caption: 'ESP8266 WiFi IoT board · MQ135, MQ2, MQ3, MQ4 + pressure + temp/humidity',
      },
      {
        src: '/portifolio-w5/images/projects/gas-circuit-arduino.png',
        alt: 'Arduino Uno wired to MQ5, MQ6, MQ7, MQ8 and MQ9 gas sensors with an I2C LCD display',
        caption: 'Arduino Uno · MQ5–MQ9 gas sensors + I2C LCD',
      },
    ],
    challenges: [
      'Sensor drift and calibration over time',
      'Choosing the right sensor for each parameter',
      'Stable power supply in harsh, humid conditions',
      'Electrical noise affecting analog readings',
      'Complex code and wiring across many modules',
      'Time management within the course schedule',
    ],
    results: [
      'Reliable real-time readings on the LCD and serial monitor',
      'Sample run: Temperature 31 °C, Humidity 77–81 %, Gas 57–74, Smoke 37–56, Light 70–107, Soil moisture 10–12',
      'Fan and pump activate only when thresholds are crossed, improving energy efficiency',
      'Modular setup ready for automated lighting, analytics and remote monitoring',
    ],
    gallery: [
      { src: '/portifolio-w5/images/projects/greenhouse-prototype.jpg', alt: 'Final greenhouse prototype: Arduino Uno, sensors, relays, fan, water pump and LCD on a board' },
      { src: '/portifolio-w5/images/projects/greenhouse-build.jpg', alt: 'Greenhouse system during wiring: Arduino Uno, breadboard, MQ sensors, soil moisture probe, DHT11 and relay' },
      { src: '/portifolio-w5/images/projects/greenhouse-serial-1.jpg', alt: 'Arduino serial monitor showing gas, smoke, light, soil moisture, humidity 77% and temperature 31°C readings' },
      { src: '/portifolio-w5/images/projects/greenhouse-serial-2.jpg', alt: 'Arduino serial monitor showing a second run with humidity 81% and temperature 31°C' },
    ],
  },
  {
    id: 'robot',
    title: 'Smart Glass Cleaning Robot',
    board: 'Raspberry Pi',
    course: 'Innovative Projects using Raspberry Pi (ECE2011)',
    meta: 'Presidency University · Nov 2024 · Guide: Mr. Md Zia Ur Rahman, Asst. Prof. (CSE)',
    team: 'IPR-50 · 6 members',
    summary:
      'A Raspberry Pi-controlled robot that navigates glass, cleans it and avoids obstacles — built for windows, facades and solar panels.',
    overview: [
      'Problem: manual window cleaning on high-rise buildings is dangerous, inefficient and costly, especially for large buildings.',
      'Solution: a Raspberry Pi-controlled robot that navigates glass surfaces, cleans them and avoids obstacles. It uses motors for navigation, suction/magnetic adhesion for vertical glass, a water spray and microfiber pads — improving safety, reducing cost and increasing efficiency.',
      'Team IPR-50: Rakesh Patil, Nagi Reddy Gari Mythri, Harshith Kumar C, David Raju R, Pasupuleti Hyma and Elluru Nagur Baba.',
    ],
    highlights: [
      {
        title: 'Innovation',
        items: [
          'Autonomous navigation and path planning',
          'Optimised cleaning paths',
          'Safety features: emergency stop and fall detection',
          'Remote monitoring and control with real-time status',
          'Customisable to different window sizes',
          'Lower labour cost',
        ],
      },
      { title: 'Applications', items: ['Windows', 'Building facades', 'Solar panels'] },
    ],
    tags: ['Raspberry Pi', 'Python', 'Robotics', 'DC Motors', 'Obstacle Avoidance', 'Automation'],
    cover: '/portifolio-w5/images/robot-1.png',
    diagram: {
      inputs: ['Obstacle sensors', 'Fall / edge detection', 'Remote control'],
      core: 'Raspberry Pi',
      outputs: ['Motor driver → DC motors', 'Suction / adhesion', 'Water spray', 'Status telemetry'],
    },
    process: [
      { title: 'Concept & Design', detail: '3D model of the robot (weight distribution, motor placement) and electrical plan for power and motor control.' },
      { title: 'Component Selection', detail: 'Raspberry Pi model, locomotion and cleaning motors, wiper / water-spray mechanism and a reliable battery.' },
      { title: 'Assembly & Wiring', detail: 'Built the chassis, mounted the Pi, motors and cleaning mechanism, and wired everything to the design.' },
      { title: 'Software', detail: 'Raspberry Pi OS with Python for motor control, cleaning control, path planning and obstacle avoidance.' },
      { title: 'Testing & Calibration', detail: 'Motor tuning, obstacle-avoidance tests and cleaning performance evaluation.' },
      { title: 'Refinement & Optimisation', detail: 'Iterative hardware/software improvements, code optimisation and a remote control & monitoring UI.' },
    ],
    gallery: [{ src: '/portifolio-w5/images/robot-1.png', alt: 'Glass cleaning robot prototype attached to a glass pane' }],
    videoUrl: '',
  },
  {
    id: 'dc-motor',
    title: 'DC Motor Speed Controller',
    board: 'Arduino Uno',
    meta: 'Personal project',
    summary: 'Control of DC motor speed levels using Arduino Uno, PWM and speed sensors.',
    overview: [
      'Controls DC motor speed levels using an Arduino Uno, a DC motor and speed sensors. Pulse-width modulation sets the average voltage delivered to the motor while the speed sensor provides feedback on the actual RPM.',
    ],
    highlights: [
      {
        title: 'How it works',
        items: [
          'PWM duty cycle sets the effective motor voltage',
          'Speed sensor measures actual rotation',
          'Discrete speed levels selectable from code',
        ],
      },
    ],
    tags: ['Arduino Uno', 'Embedded C', 'PWM', 'DC Motor', 'Speed Sensor'],
    cover: '/portifolio-w5/images/dc-motor-1.png',
    diagram: {
      inputs: ['Speed sensor (RPM)', 'Speed level select'],
      core: 'Arduino Uno',
      outputs: ['PWM → Motor driver', 'DC motor', 'Serial monitor'],
    },
    gallery: [{ src: '/portifolio-w5/images/dc-motor-1.png', alt: 'Arduino Uno with motor driver, DC motor and speed sensor' }],
  },
]

export const experience = [
  {
    role: 'Student Coordinator, Placement Department',
    org: 'Presidency University',
    period: 'Oct 2025 – Present',
    points: ['On-duty student coordinator during placement drives', 'Coordinating students and guiding them to HR panels'],
  },
]

export const education = [
  {
    school: 'Presidency University',
    degree: 'B.Tech Electronics & Communication Engineering',
    period: '2023 – 2027',
    location: 'Bengaluru',
  },
  {
    school: 'Narayana Junior College',
    degree: '12th Standard',
    period: '2021 – 2023',
    location: 'Khaja Nagar, Anantapur',
  },
]

export const certifications = [{ title: 'MATLAB Onramp', issuer: 'MathWorks', detail: 'Self-paced introduction to MATLAB' }]

/** proficiency out of 5 */
export const languages = [
  { name: 'Telugu', level: 'Native', score: 5 },
  { name: 'English', level: 'Professional working', score: 4 },
  { name: 'Hindi', level: 'Conversational', score: 3 },
  { name: 'Kannada', level: 'Conversational', score: 3 },
]

export const interests = ['Badminton', 'Music']
