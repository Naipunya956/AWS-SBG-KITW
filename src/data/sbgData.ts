import awsFundamentalsPhoto from '../assets/images/aws-fundamentals.jpg';
import buildWithKiroPhoto from '../assets/images/build-with-kiro.jpg';
import awsSimulearnPhoto from '../assets/images/aws-simulearn.jpeg';

export interface EventStat {
  label: string;
  value: string;
}

export interface EventPhoto {
  src: string;
  caption: string;
  alt: string;
  width: number;
  height: number;
  /** Tailwind object-position class to keep faces and key subjects centered in cover crops */
  objectPositionClass?: string;
}

export interface CompletedEvent {
  id: 'aws-fundamentals' | 'build-with-kiro' | 'aws-simulearn-week';
  stageNumber: string;
  stageLocationName: string;
  title: string;
  shortTagline: string;
  summary: string;
  overview: string[];
  accentColor: string;
  dateInfo: string | null;
  venue: string;
  status: 'Completed Event';
  stats: EventStat[];
  highlights: string[];
  photos: EventPhoto[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  isLead?: boolean;
  accentColor: string;
  initials: string;
  spriteHue: string;
  focusArea: string;
  photoSrc?: string;
}

export const CLUB_INFO = {
  name: 'AWS Student Builder Group',
  shortName: 'AWS SBG',
  tagline: 'LEARN. BUILD. CONNECT.',
  college: 'Kakatiya Institute of Technology and Science for Women',
  collegeShort: 'KITW',
  locationTrail: [
    'INDIA',
    'TELANGANA',
    'NIZAMABAD',
    'KAKATIYA INSTITUTE OF TECHNOLOGY AND SCIENCE FOR WOMEN',
  ] as const,
  purpose:
    'AWS Student Builder Group is a student community focused on learning cloud technology, exploring AWS services, building practical skills, collaborating on ideas and creating opportunities for students to grow together.',
  contactEmail: 'awsclubkitw@gmail.com',
  // Official external community joining link (Discord invitation)
  officialJoinUrl: 'https://discord.gg/5jMzEgZtW' as string | null,
  socialLinks: [
    { label: 'Discord', url: 'https://discord.gg/5jMzEgZtW' as string | null },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/company/aws-student-builder-group-%E2%80%93-kitw/' as string | null,
    },
    { label: 'AWS Community', url: 'https://community.aws' as string | null },
  ],
};

export const ABOUT_MODULES = [
  {
    id: 'cloud-tech',
    title: 'Learn Cloud Technology',
    detail:
      'Build clear foundational understanding of cloud computing models, architecture, and core AWS services.',
    accent: '#9D71F9',
  },
  {
    id: 'practical-skills',
    title: 'Build Practical Skills',
    detail:
      'Move beyond theory through guided workshops, interactive scenarios, and collaborative student builds.',
    accent: '#22A3C4',
  },
  {
    id: 'collaborate',
    title: 'Collaborate on Ideas',
    detail:
      'Work alongside peers at KITW to turn curiosity and technical concepts into real community initiatives.',
    accent: '#FD982D',
  },
  {
    id: 'grow-together',
    title: 'Grow Together',
    detail:
      'Create an inclusive campus space where beginners and experienced student builders support one another.',
    accent: '#5CBFA8',
  },
] as const;

export interface UpcomingEvent {
  id: string;
  status: 'UPCOMING';
  title: string;
  date: string;
  venue: string;
  organisedBy: string;
  entryPass: string;
  dressCode: string;
  description: string;
}

export const UPCOMING_EVENT: UpcomingEvent = {
  id: 'cloud-carnival',
  status: 'UPCOMING',
  title: 'Cloud Carnival',
  date: '29 December 2026',
  venue: 'IT Towers, Nizamabad',
  organisedBy: 'AWS Student Builder Group, KITW',
  entryPass: '₹89',
  dressCode: 'Black & White',
  description:
    "A year-end get-together with games, challenges, music, food, networking and a little tech. A chance to meet people, have fun and explore what's happening in the world of technology.",
};

export const COMPLETED_EVENTS: CompletedEvent[] = [
  {
    id: 'aws-fundamentals',
    stageNumber: 'EVENT 01',
    stageLocationName: 'Cloud Citadel Hall',
    title: 'AWS FUNDAMENTALS',
    shortTagline: 'An introductory AWS learning activity.',
    summary: 'An introductory AWS learning activity.',
    overview: [
      'AWS Fundamentals welcomed students at Kakatiya Institute of Technology and Science for Women into the world of cloud computing.',
      'Designed as an approachable first step, the session introduced core AWS building blocks and helped students connect cloud concepts with real-world engineering.',
    ],
    accentColor: '#FD982D',
    dateInfo: '25 July 2026',
    venue: 'Kakatiya Institute of Technology and Science for Women (KITW), Nizamabad',
    status: 'Completed Event',
    stats: [
      { label: 'Date', value: '25 July 2026' },
      { label: 'Attendees', value: '60' },
    ],
    highlights: [
      '60 attendees on 25 July 2026 at KITW',
      'Introduced core AWS concepts and cloud computing fundamentals',
      'Welcomed first-time cloud learners across campus',
    ],
    photos: [
      {
        src: awsFundamentalsPhoto,
        caption: 'AWS Fundamentals session at KITW campus, Nizamabad.',
        alt: 'Students attending the AWS Fundamentals introductory session with laptops and a projected presentation inside a classroom at KITW, Nizamabad.',
        width: 1536,
        height: 2048,
        objectPositionClass: 'object-[50%_64%]',
      },
    ],
  },
  {
    id: 'build-with-kiro',
    stageNumber: 'EVENT 02',
    stageLocationName: 'Kiro Forge Arena',
    title: 'BUILD WITH KIRO',
    shortTagline: 'A hands-on building activity using Kiro.',
    summary: 'A hands-on building activity using Kiro.',
    overview: [
      'Held on 7 September 2026, Build with Kiro brought 80 student participants together for a hands-on building activity using Kiro.',
      'Participants explored Kiro workflows and turned ideas into practical projects alongside fellow student builders.',
    ],
    accentColor: '#9D71F9',
    dateInfo: '7 September 2026',
    venue: 'IT Towers, Nizamabad',
    status: 'Completed Event',
    stats: [
      { label: 'Date', value: '7 September 2026' },
      { label: 'Participants', value: '80' },
    ],
    highlights: [
      '80 participants on 7 September 2026',
      'Hands-on building activity using Kiro',
      'Focused on practical project exploration at KITW',
    ],
    photos: [
      {
        src: buildWithKiroPhoto,
        caption: 'Build with Kiro hands-on workshop at IT Towers, Nizamabad.',
        alt: 'Participants working on laptops across rows of desks during the Build with Kiro hands-on workshop at IT Towers, Nizamabad, with a speaker presenting at the AWS Student Builder Group podium.',
        // Raw file is 4032x3024 with EXIF orientation 6; browsers display it as 3024x4032 portrait.
        width: 3024,
        height: 4032,
        objectPositionClass: 'object-[50%_76%]',
      },
    ],
  },
  {
    id: 'aws-simulearn-week',
    stageNumber: 'EVENT 03',
    stageLocationName: 'SimuLearn Dome',
    title: 'AWS SIMULEARN WEEK',
    shortTagline: 'A completed AWS SimuLearn learning activity.',
    summary: 'A completed AWS SimuLearn learning activity.',
    overview: [
      'Held from 30 September – 6 October 2026, AWS SimuLearn Week provided a structured learning activity for 40 participants to engage with AWS concepts.',
      'Through guided exploration, students strengthened their practical understanding of AWS workflows and cloud problem solving.',
    ],
    accentColor: '#5CBFA8',
    dateInfo: '30 September – 6 October 2026',
    venue: 'IT Towers, Nizamabad',
    status: 'Completed Event',
    stats: [
      { label: 'Dates', value: '30 September – 6 October 2026' },
      { label: 'Participants', value: '40' },
    ],
    highlights: [
      '40 participants from 30 September – 6 October 2026',
      'Completed AWS SimuLearn learning activity',
      'Strengthened practical understanding of AWS concepts at KITW',
    ],
    photos: [
      {
        src: awsSimulearnPhoto,
        caption: 'Participants and organizers during AWS SimuLearn Week at IT Towers, Nizamabad.',
        alt: 'Group photograph of smiling students and AWS Student Builder Group organizers in purple shirts holding AWS cubes during AWS SimuLearn Week at IT Towers, Nizamabad.',
        width: 1600,
        height: 1200,
        objectPositionClass: 'object-[50%_80%]',
      },
    ],
  },
];

export const CORE_TEAM: TeamMember[] = [
  {
    id: 'sahasrika-gowrishetty',
    name: 'Sahasrika Gowrishetty',
    role: 'Team Lead',
    isLead: true,
    accentColor: '#FD982D',
    initials: 'SG',
    spriteHue: '#54218C',
    focusArea: 'Leading AWS Student Builder Group at KITW and guiding overall community direction.',
  },
  {
    id: 'aliya-manal',
    name: 'Aliya Manal',
    role: 'Technical Lead',
    accentColor: '#4E86F9',
    initials: 'AM',
    spriteHue: '#4E86F9',
    focusArea: 'Guiding technical workshops, cloud concepts, and hands-on builder learning.',
  },
  {
    id: 'meghana-dandu',
    name: 'Meghana Dandu',
    role: 'Director of Programs',
    accentColor: '#9D71F9',
    initials: 'MD',
    spriteHue: '#9D71F9',
    focusArea: 'Structuring learning initiatives, session tracks, and community activities.',
  },
  {
    id: 'anusha-chandur',
    name: 'Anusha Chandur',
    role: 'Logistics Lead',
    accentColor: '#22A3C4',
    initials: 'AC',
    spriteHue: '#22A3C4',
    focusArea: 'Coordinating campus spaces, event flow, and on-ground execution.',
  },
  {
    id: 'sathvika-srinivas',
    name: 'Sathvika Srinivas',
    role: 'Community & Outreach Lead',
    accentColor: '#5CBFA8',
    initials: 'SS',
    spriteHue: '#5CBFA8',
    focusArea: 'Connecting with students across campus and growing welcoming participation.',
  },
  {
    id: 'naipunya-addula',
    name: 'Naipunya Addula',
    role: 'Content & Operations Lead',
    accentColor: '#FC578B',
    initials: 'NA',
    spriteHue: '#FC578B',
    focusArea: 'Managing community communications, documentation, and operational coordination.',
  },
];
