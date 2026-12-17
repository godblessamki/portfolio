/**
 * Portfolio content. Source of truth: github.com/godblessamki/godblessamki (README.md).
 * Every project uses the same fields, so a new one only needs a new entry here
 * and a matching illustration in projectArt.js.
 */

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'backend', label: 'Backend' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'ml', label: 'Machine learning' },
];

export const PROJECTS = [
  {
    id: 'ordering-system',
    title: 'OrderingSystemMenza',
    category: 'backend',
    year: '2026',
    context: 'Team semester project at UTB',
    summary:
      'Clean-architecture backend for a university canteen ordering system, orchestrated with .NET Aspire.',
    highlights: [
      'Minimal API endpoints for meals, daily menus and orders',
      'Strict DTO isolation: database entities never leave the API',
      'Integration tests and one-command startup through .NET Aspire',
    ],
    tech: ['.NET 10', 'Minimal APIs', 'EF Core', 'PostgreSQL', 'Docker'],
    url: 'https://github.com/godblessamki/OrderingSystemMenza',
  },
  {
    id: 'irontrack',
    title: 'IronTrack',
    category: 'mobile',
    year: '2026',
    context: 'Personal project',
    summary:
      'Fast, local-first iOS workout tracker that shows what you lifted last time while you log the next set.',
    highlights: [
      'Best weight and reps from the previous session appear during each exercise',
      'Custom routine builder with ordered exercises, in kg or lbs',
      'All data stays on the device with SwiftData, so it works offline',
    ],
    tech: ['Swift', 'SwiftUI', 'SwiftData', 'MVVM', 'iOS'],
    url: 'https://github.com/godblessamki/Workout-Tracker',
  },
  {
    id: 'skyscan',
    title: 'SkyScan',
    category: 'mobile',
    year: '2026',
    context: 'Personal project',
    summary:
      'Real-time tracker for the aircraft above you, with interactive desktop and Home Screen widgets for macOS and iOS.',
    highlights: [
      'Works out which planes are overhead from elevation angle and ground distance',
      'Widgets refresh in place with a scan button, without opening the app',
      'Radar and flight list views fed by the OpenSky Network API',
    ],
    tech: ['Swift', 'WidgetKit', 'APIs', 'macOS', 'iOS'],
    url: 'https://github.com/godblessamki/SkyScan',
  },
  {
    id: 'air-drawing',
    title: 'Air Drawing & Gesture Recognition',
    category: 'ml',
    year: '2026',
    context: 'Personal project',
    summary:
      'Webcam app for drawing in the air with your index finger, plus a full pipeline for recognizing custom hand signs.',
    highlights: [
      'Real-time hand tracking with MediaPipe and strokes that fade out',
      'Scripts to collect labelled gestures and train a Random Forest classifier',
      'Switches between drawing and live recognition with one key',
    ],
    tech: ['Python', 'MediaPipe', 'OpenCV', 'Scikit-Learn', 'ML'],
    url: 'https://github.com/godblessamki/Hand-Sign-Recognition-Tool',
  },
];

export const SKILLS = [
  {
    label: 'Backend & cloud',
    items: ['C#', '.NET 10', 'ASP.NET Core', 'EF Core', '.NET Aspire'],
  },
  {
    label: 'Mobile & client',
    items: ['Swift', 'SwiftUI', 'SwiftData', 'WidgetKit'],
  },
  {
    label: 'Databases & DevOps',
    items: ['PostgreSQL', 'Docker', 'Linux', 'Git'],
  },
  {
    label: 'ML & other languages',
    items: ['Python', 'Scikit-Learn', 'C', 'SQL'],
  },
];

export const EDUCATION = [
  {
    school: 'Tomas Bata University in Zlín',
    programme: 'Bachelor of Science in Software Engineering',
    note: 'Ongoing',
  },
  {
    school: "St. Mary's University, Texas",
    programme: 'Cybersecurity, Machine Learning & AI, Software Engineering',
    note: 'International coursework',
  },
  {
    school: 'Střední škola Kostka',
    programme: 'Information Technology & Systems',
    note: 'Secondary school',
  },
];
