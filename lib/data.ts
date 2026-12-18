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
  resume: '/resume.pdf',
  photo: '/images/profile.jpg',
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
    meta: 'Presidency University · 2024',
    team: 'IPA-142',
    summary:
      'Low-cost real-time monitoring of temperature, humidity, soil moisture, light and gas — with relay-driven fans and pumps.',
    overview: [
      'A low-cost, user-friendly system that monitors temperature, humidity and soil moisture, plus light and gas levels, inside a greenhouse. Readings are processed by an Arduino Uno and shown on an I2C LCD in real time.',
      'Threshold-based logic drives fans and water pumps through relays, and the design is expandable with WiFi/GSM alerts and remote monitoring.',
    ],
    highlights: [
      {
        title: 'Benefits',
        items: [
          'Stable environment for better crop yield',
          'Reduced water waste via soil-moisture-based irrigation',
          'Scalable and low cost',
        ],
      },
    ],
    tags: ['Arduino Uno', 'Embedded C', 'DHT11', 'Soil Moisture Sensor', 'LDR', 'MQ Gas Sensors', 'I2C LCD', 'Relay Module'],
    cover: '/images/greenhouse-1.png',
    diagram: {
      inputs: ['DHT11 temp / humidity', 'Soil moisture', 'LDR light', 'MQ gas sensors'],
      core: 'Arduino Uno',
      outputs: ['I2C LCD display', 'Relay → Fan', 'Relay → Water pump', 'WiFi / GSM (expandable)'],
    },
    circuits: [
      {
        src: '/images/circuit-iot-board.png',
        alt: 'WiFi IoT board wired to MQ135, MQ2, MQ3 and MQ4 gas sensors, a pressure sensor and a temperature and humidity sensor',
        caption: 'WiFi IoT board · MQ135, MQ2, MQ3, MQ4 + pressure + temp/humidity',
      },
      {
        src: '/images/circuit-arduino-lcd.png',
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
      'Reliable, real-time readings displayed on the LCD',
      'Fans and pumps activate only when needed, improving energy efficiency',
      'Modular, scalable setup ready for WiFi/GSM expansion',
    ],
    gallery: [{ src: '/images/greenhouse-1.png', alt: 'Greenhouse prototype with seedlings, sensors and LCD display' }],
  },
  {
    id: 'robot',
    title: 'Smart Glass Cleaning Robot',
    board: 'Raspberry Pi',
    course: 'Innovative Projects using Raspberry Pi (ECE2011)',
    meta: 'Presidency University · 2024',
    team: 'IPR-50',
    summary:
      'A Raspberry Pi-controlled robot that navigates glass, cleans it and avoids obstacles — built for windows, facades and solar panels.',
    overview: [
      'Problem: manual window cleaning on high-rise buildings is dangerous, costly and inefficient.',
      'Solution: a Raspberry Pi-controlled robot that navigates glass surfaces, cleans them and avoids obstacles. It uses motors for navigation, suction/magnetic adhesion for vertical glass, a water spray and microfiber pads.',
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
    cover: '/images/robot-1.png',
    diagram: {
      inputs: ['Obstacle sensors', 'Fall / edge detection', 'Remote control'],
      core: 'Raspberry Pi',
      outputs: ['Motor driver → DC motors', 'Suction / adhesion', 'Water spray', 'Status telemetry'],
    },
    process: [
      { title: 'Concept & Design', detail: 'Defined the problem, sketched chassis and adhesion approach.' },
      { title: 'Component Selection', detail: 'Chose Raspberry Pi, DC motors, drivers, sensors and pads.' },
      { title: 'Assembly & Wiring', detail: 'Built the chassis and wired motors, sensors and power.' },
      { title: 'Software', detail: 'Python for motor control, navigation and obstacle avoidance.' },
      { title: 'Testing & Calibration', detail: 'Tuned motor speeds, sensor thresholds and spray timing.' },
      { title: 'Refinement & Optimisation', detail: 'Optimised cleaning paths and added safety checks.' },
    ],
    gallery: [{ src: '/images/robot-1.png', alt: 'Glass cleaning robot prototype attached to a glass pane' }],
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
    cover: '/images/dc-motor-1.png',
    diagram: {
      inputs: ['Speed sensor (RPM)', 'Speed level select'],
      core: 'Arduino Uno',
      outputs: ['PWM → Motor driver', 'DC motor', 'Serial monitor'],
    },
    gallery: [{ src: '/images/dc-motor-1.png', alt: 'Arduino Uno with motor driver, DC motor and speed sensor' }],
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
