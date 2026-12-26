import type { PhotoKey } from '../../photos';

export type ClassType = 'Strength' | 'HIIT' | 'Yoga' | 'Cycle';
export type DayKey = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export type Instructor = {
  id: string;
  name: string;
  role: string;
  bio: string;
  focus: ClassType[];
  initials: string;
  accent: 'cobalt' | 'yellow' | 'paper' | 'ink';
  photo?: { id: PhotoKey; alt: string };
};

export type StudioClass = {
  id: string;
  day: DayKey;
  time: string;
  title: string;
  type: ClassType;
  instructorId: string;
  spots: number;
  duration: number;
  room: string;
  level: string;
  blurb: string;
};

export type PassOption = {
  id: string;
  name: string;
  price: number;
  cadence: string;
  description: string;
  features: string[];
  featured: boolean;
};

export const DAYS: { key: DayKey; label: string; long: string }[] = [
  { key: 'Mon', label: 'Mon', long: 'Monday' },
  { key: 'Tue', label: 'Tue', long: 'Tuesday' },
  { key: 'Wed', label: 'Wed', long: 'Wednesday' },
  { key: 'Thu', label: 'Thu', long: 'Thursday' },
  { key: 'Fri', label: 'Fri', long: 'Friday' },
  { key: 'Sat', label: 'Sat', long: 'Saturday' },
  { key: 'Sun', label: 'Sun', long: 'Sunday' },
];

export const CLASS_TYPES: ClassType[] = ['Strength', 'HIIT', 'Yoga', 'Cycle'];

export const INSTRUCTORS: Instructor[] = [
  {
    id: 'maya',
    name: 'Maya Chen',
    role: 'Strength lead',
    bio: 'Builds calm, technical strength sessions with clear progressions and room to add load.',
    focus: ['Strength'],
    initials: 'MC',
    accent: 'cobalt',
    photo: {
      id: 'tempo/instructor-1',
      alt: 'Maya Chen smiling in sportswear on sunlit concrete steps',
    },
  },
  {
    id: 'andre',
    name: 'Andre Silva',
    role: 'Conditioning coach',
    bio: 'Short, sharp intervals with simple cues and a soft spot for a well-timed countdown.',
    focus: ['HIIT'],
    initials: 'AS',
    accent: 'yellow',
    photo: {
      id: 'tempo/instructor-2',
      alt: 'Andre Silva lifting dumbbells in a bright gym',
    },
  },
  {
    id: 'sofia',
    name: 'Sofia Berg',
    role: 'Yoga and mobility',
    bio: 'Breath-led flows that balance heavy training days and long hours at a desk.',
    focus: ['Yoga'],
    initials: 'SB',
    accent: 'paper',
    photo: {
      id: 'tempo/instructor-3',
      alt: 'Sofia Berg drinking water in a sunny green field',
    },
  },
  {
    id: 'jonas',
    name: 'Jonas Weber',
    role: 'Cycle captain',
    bio: 'Beat-matched rides with climbs, sprints and zero jargon on the bike.',
    focus: ['Cycle'],
    initials: 'JW',
    accent: 'ink',
  },
];

export const INSTRUCTOR_BY_ID: Record<string, Instructor> = Object.fromEntries(
  INSTRUCTORS.map((instructor) => [instructor.id, instructor])
);

export const CLASSES: StudioClass[] = [
  {
    id: 'mon-strength',
    day: 'Mon',
    time: '06:30',
    title: 'Sunrise Strength',
    type: 'Strength',
    instructorId: 'maya',
    spots: 6,
    duration: 45,
    room: 'Platform A',
    level: 'All levels',
    blurb: 'Start the week with barbell basics, hinge patterns and a steady finisher.',
  },
  {
    id: 'mon-hiit',
    day: 'Mon',
    time: '12:15',
    title: 'Lunch Rush HIIT',
    type: 'HIIT',
    instructorId: 'andre',
    spots: 8,
    duration: 30,
    room: 'Studio 2',
    level: 'Intermediate',
    blurb: 'Thirty minutes of intervals built for a midday reset.',
  },
  {
    id: 'mon-yoga',
    day: 'Mon',
    time: '17:45',
    title: 'Power Yoga Flow',
    type: 'Yoga',
    instructorId: 'sofia',
    spots: 10,
    duration: 60,
    room: 'Loft',
    level: 'All levels',
    blurb: 'A strong, breath-led flow linking standing sequences and core work.',
  },
  {
    id: 'mon-cycle',
    day: 'Mon',
    time: '19:00',
    title: 'Night Ride 40',
    type: 'Cycle',
    instructorId: 'jonas',
    spots: 5,
    duration: 40,
    room: 'Cycle Room',
    level: 'All levels',
    blurb: 'A beat-matched ride with two climbs and a fast final sprint.',
  },
  {
    id: 'tue-strength',
    day: 'Tue',
    time: '07:00',
    title: 'Barbell Basics',
    type: 'Strength',
    instructorId: 'maya',
    spots: 7,
    duration: 45,
    room: 'Platform A',
    level: 'Beginner',
    blurb: 'Squat, press and row with time to drill technique.',
  },
  {
    id: 'tue-hiit',
    day: 'Tue',
    time: '12:10',
    title: 'Tabata 30',
    type: 'HIIT',
    instructorId: 'andre',
    spots: 9,
    duration: 30,
    room: 'Studio 2',
    level: 'Advanced',
    blurb: 'Eight rounds of twenty seconds on, ten seconds off.',
  },
  {
    id: 'tue-yoga',
    day: 'Tue',
    time: '18:00',
    title: 'Mobility Reset',
    type: 'Yoga',
    instructorId: 'sofia',
    spots: 12,
    duration: 45,
    room: 'Loft',
    level: 'All levels',
    blurb: 'Hips, hamstrings and shoulders, untied slowly.',
  },
  {
    id: 'tue-cycle',
    day: 'Tue',
    time: '19:15',
    title: 'Sprint Intervals',
    type: 'Cycle',
    instructorId: 'jonas',
    spots: 6,
    duration: 45,
    room: 'Cycle Room',
    level: 'Intermediate',
    blurb: 'Short sprints into easy spins, repeated until the playlist ends.',
  },
  {
    id: 'wed-strength',
    day: 'Wed',
    time: '06:30',
    title: 'Kettlebell Circuit',
    type: 'Strength',
    instructorId: 'maya',
    spots: 8,
    duration: 45,
    room: 'Platform A',
    level: 'Intermediate',
    blurb: 'Swings, carries and single-leg work in three tidy rounds.',
  },
  {
    id: 'wed-hiit',
    day: 'Wed',
    time: '12:15',
    title: 'Core Blast HIIT',
    type: 'HIIT',
    instructorId: 'andre',
    spots: 5,
    duration: 30,
    room: 'Studio 2',
    level: 'Intermediate',
    blurb: 'Fast intervals with a core focus and plenty of options.',
  },
  {
    id: 'wed-yoga',
    day: 'Wed',
    time: '17:45',
    title: 'Sunset Flow',
    type: 'Yoga',
    instructorId: 'sofia',
    spots: 4,
    duration: 60,
    room: 'Loft',
    level: 'All levels',
    blurb: 'Longer holds and slow transitions as the light drops.',
  },
  {
    id: 'wed-cycle',
    day: 'Wed',
    time: '19:00',
    title: 'Climb Ride',
    type: 'Cycle',
    instructorId: 'jonas',
    spots: 9,
    duration: 40,
    room: 'Cycle Room',
    level: 'All levels',
    blurb: 'Three seated climbs with heavy resistance and steady cadence.',
  },
  {
    id: 'thu-strength',
    day: 'Thu',
    time: '07:00',
    title: 'Deadlift Lab',
    type: 'Strength',
    instructorId: 'maya',
    spots: 6,
    duration: 45,
    room: 'Platform A',
    level: 'Intermediate',
    blurb: 'Hinge mechanics, warm-up sets and focused pulls.',
  },
  {
    id: 'thu-hiit',
    day: 'Thu',
    time: '12:10',
    title: 'Express HIIT',
    type: 'HIIT',
    instructorId: 'andre',
    spots: 10,
    duration: 25,
    room: 'Studio 2',
    level: 'All levels',
    blurb: 'Twenty-five minutes, three circuits, no filler.',
  },
  {
    id: 'thu-yoga',
    day: 'Thu',
    time: '18:00',
    title: 'Deep Stretch Yoga',
    type: 'Yoga',
    instructorId: 'sofia',
    spots: 11,
    duration: 60,
    room: 'Loft',
    level: 'All levels',
    blurb: 'Floor-based stretches supported by props and breath.',
  },
  {
    id: 'thu-cycle',
    day: 'Thu',
    time: '19:15',
    title: 'Rhythm Ride',
    type: 'Cycle',
    instructorId: 'jonas',
    spots: 7,
    duration: 45,
    room: 'Cycle Room',
    level: 'All levels',
    blurb: 'A beat-driven ride with a mix of jumps and climbs.',
  },
  {
    id: 'fri-strength',
    day: 'Fri',
    time: '06:30',
    title: 'Full Body Strength',
    type: 'Strength',
    instructorId: 'maya',
    spots: 3,
    duration: 45,
    room: 'Platform A',
    level: 'All levels',
    blurb: 'A little push, a little pull, a little carry to close the work week.',
  },
  {
    id: 'fri-hiit',
    day: 'Fri',
    time: '12:15',
    title: 'Friday Burner',
    type: 'HIIT',
    instructorId: 'andre',
    spots: 6,
    duration: 30,
    room: 'Studio 2',
    level: 'Advanced',
    blurb: 'A fast finish to the week with a partner-style finisher.',
  },
  {
    id: 'fri-yoga',
    day: 'Fri',
    time: '17:30',
    title: 'Unwind Yoga',
    type: 'Yoga',
    instructorId: 'sofia',
    spots: 9,
    duration: 45,
    room: 'Loft',
    level: 'All levels',
    blurb: 'Slow movements and longer exhales to close the week.',
  },
  {
    id: 'fri-cycle',
    day: 'Fri',
    time: '18:45',
    title: 'Friday Night Ride',
    type: 'Cycle',
    instructorId: 'jonas',
    spots: 2,
    duration: 40,
    room: 'Cycle Room',
    level: 'All levels',
    blurb: 'Lights low, music up, one last sprint before the weekend.',
  },
  {
    id: 'sat-strength',
    day: 'Sat',
    time: '08:00',
    title: 'Weekend Warrior',
    type: 'Strength',
    instructorId: 'maya',
    spots: 8,
    duration: 60,
    room: 'Platform A',
    level: 'All levels',
    blurb: 'A longer session mixing strength stations and a team finisher.',
  },
  {
    id: 'sat-hiit',
    day: 'Sat',
    time: '09:15',
    title: 'Partner HIIT',
    type: 'HIIT',
    instructorId: 'andre',
    spots: 10,
    duration: 45,
    room: 'Studio 2',
    level: 'Intermediate',
    blurb: 'Pair up for intervals, or take the solo version of every round.',
  },
  {
    id: 'sat-yoga',
    day: 'Sat',
    time: '10:30',
    title: 'Slow Flow Yoga',
    type: 'Yoga',
    instructorId: 'sofia',
    spots: 14,
    duration: 60,
    room: 'Loft',
    level: 'All levels',
    blurb: 'A roomy flow with time to land each pose.',
  },
  {
    id: 'sun-strength',
    day: 'Sun',
    time: '09:00',
    title: 'Sunday Strength',
    type: 'Strength',
    instructorId: 'maya',
    spots: 7,
    duration: 50,
    room: 'Platform A',
    level: 'All levels',
    blurb: 'Lower-body strength with an easy warm-up and plenty of rest.',
  },
  {
    id: 'sun-cycle',
    day: 'Sun',
    time: '10:15',
    title: 'Recovery Ride',
    type: 'Cycle',
    instructorId: 'jonas',
    spots: 9,
    duration: 35,
    room: 'Cycle Room',
    level: 'Easy',
    blurb: 'Light resistance, higher cadence and a gentle playlist.',
  },
  {
    id: 'sun-yoga',
    day: 'Sun',
    time: '11:30',
    title: 'Restorative Yoga',
    type: 'Yoga',
    instructorId: 'sofia',
    spots: 12,
    duration: 60,
    room: 'Loft',
    level: 'All levels',
    blurb: 'Supported rest poses to reset before the week starts.',
  },
];

export const NEXT_CLASS_ID = 'mon-strength';

export const PASSES: PassOption[] = [
  {
    id: 'drop-in',
    name: 'Drop-in',
    price: 24,
    cadence: 'per class',
    description: 'One session, no commitment.',
    features: ['Any class on the weekly timetable', 'Book a single spot', 'Mat and towel included'],
    featured: false,
  },
  {
    id: 'five-pack',
    name: '5-Class Pack',
    price: 105,
    cadence: 'one-time',
    description: 'Five sessions to use over eight weeks.',
    features: ['Save $3 per class', 'Use across all class types', 'Valid for eight weeks'],
    featured: false,
  },
  {
    id: 'unlimited',
    name: 'Unlimited',
    price: 159,
    cadence: 'per month',
    description: 'Every class, every week, no counting.',
    features: ['Unlimited weekly classes', 'Priority booking window', 'Two guest passes each month'],
    featured: true,
  },
];

export function getInstructor(id: string): Instructor {
  return INSTRUCTOR_BY_ID[id];
}

export function getClassById(id: string): StudioClass | undefined {
  return CLASSES.find((item) => item.id === id);
}
