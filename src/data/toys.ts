export type ToyCategory = 'all' | 'building' | 'wooden' | 'puzzles' | 'gifts';
export type AgeBracket = 'all' | '1-2' | '2-4' | '4-6' | '6-8' | '8-12';
export type PlaySkill =
  | 'all'
  | 'Fine Motor'
  | 'Spatial Logic'
  | 'Imaginative Play'
  | 'Focus & Patience';

export interface ToyReview {
  id: string;
  author: string;
  city: string;
  role: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ToyProduct {
  id: string;
  name: string;
  category: Exclude<ToyCategory, 'all'>;
  categoryLabel: string;
  ageBrackets: Exclude<AgeBracket, 'all'>[];
  ageLabel: string;
  skills: Exclude<PlaySkill, 'all'>[];
  outcomeLine: string;
  price: number;
  availability: 'In Stock' | 'Made in 2–3 Days' | 'Limited Batch';
  dispatchEta: string;
  image: string;
  sceneKey?: 'blocks' | 'rocket' | 'train' | 'bot';
  rating: number;
  reviewCount: number;
  desc: string;
  benefits: string[];
  whatsInBox: string[];
  materials: string;
  dimensions: string;
  safety: string;
  care: string;
  reviews: ToyReview[];
}

export const FREE_SHIPPING_THRESHOLD = 1499;
export const STANDARD_SHIPPING_FEE = 99;
export const GIFT_WRAP_FEE = 79;
export const WHATSAPP_NUMBER = '919319407451';
export const SUPPORT_EMAIL = 'hello@concepthouse.in';
export const INSTAGRAM_HANDLE = '@concepthouse.in';

export const TOYS: ToyProduct[] = [
  {
    id: 'colorstack-blocks',
    name: 'ColorStack House Blocks',
    category: 'building',
    categoryLabel: 'Building & STEM',
    ageBrackets: ['1-2', '2-4'],
    ageLabel: '1–4 yrs',
    skills: ['Spatial Logic', 'Fine Motor'],
    outcomeLine: 'Builds balance, symmetry, and early architectural geometry.',
    price: 799,
    availability: 'In Stock',
    dispatchEta: 'Ships in 24 hrs',
    image: '/assets/aistudio/colorstack-blocks_218cc1d4.jpg',
    sceneKey: 'blocks',
    rating: 4.9,
    reviewCount: 42,
    desc: 'Handcrafted beechwood blocks in matte primary red, blue, and yellow, crowned with our signature red gabled roof piece and natural wood arches.',
    benefits: [
      'Strengthens pincer grasp, wrist stability, and hand-eye coordination',
      'Introduces early geometry, arches, balance, and color sorting',
      'Encourages open-ended architectural storytelling without screens'
    ],
    whatsInBox: [
      '36 hand-sanded solid beechwood blocks (cubes, pillars, arches, roof)',
      '1 organic unbleached cotton drawstring storage pouch',
      'Play Guide card with 6 progressive building challenges'
    ],
    materials: 'Seasoned Indian Beechwood · Water-based EN-71 matte pigments',
    dimensions: '24 cm × 18 cm × 7 cm (largest block 6 cm)',
    safety: 'EN-71 & IS 9873 compliant non-toxic paints · Hand-chamfered 3 mm rounded corners · Safe for mouthing toddlers (18m+)',
    care: 'Wipe gently with a slightly damp cloth and air dry. Do not soak in water.',
    reviews: [
      {
        id: 'r-cs-1',
        author: 'Meera Nair',
        city: 'Bengaluru',
        role: 'Parent of 2.5-year-old',
        rating: 5,
        comment: 'The wood feels substantial and silky smooth—no sharp edges anywhere. My son stacks the arches every morning before breakfast.',
        date: 'Nov 2026'
      },
      {
        id: 'r-cs-2',
        author: 'Rohan Kapoor',
        city: 'Gurugram',
        role: 'Montessori Educator',
        rating: 5,
        comment: 'True matte primary colors without plastic glare. We keep two sets in our toddler sensory corner.',
        date: 'Oct 2026'
      }
    ]
  },
  {
    id: 'skydart-rocket',
    name: 'SkyDart Wonder Rocket',
    category: 'building',
    categoryLabel: 'Building & STEM',
    ageBrackets: ['4-6', '6-8'],
    ageLabel: '4–8 yrs',
    skills: ['Imaginative Play', 'Fine Motor'],
    outcomeLine: 'Sparks space storytelling, tactile assembly, and STEM curiosity.',
    price: 1199,
    availability: 'Made in 2–3 Days',
    dispatchEta: 'Crafted to order · 2–3 days',
    image: '/assets/aistudio/skydart-rocket_2f62dfd7.jpg',
    sceneKey: 'rocket',
    rating: 4.8,
    reviewCount: 29,
    desc: 'Lathe-turned solid hardwood rocket featuring a removable crimson nose cone, recessed cobalt porthole, and balanced golden stabilizer fins.',
    benefits: [
      'Inspires imaginative space exploration and narrative vocabulary',
      'Tactile dowel-fit nose assembly refines finger precision',
      'Weighted low center of gravity lets it stand proudly as room decor'
    ],
    whatsInBox: [
      '1 turned hardwood rocket body with 3 integrated stabilizer fins',
      '1 detachable red nose cone with smooth wooden dowel',
      'Illustrated Space Mission Story Card'
    ],
    materials: 'Turned Indian Hardwood · Beeswax & child-safe water-based finishes',
    dimensions: '22 cm tall × 11 cm fin span',
    safety: 'EN-71 certified finishes · Zero metal screws or loose small parts · Splinter-free hand polish',
    care: 'Buff occasionally with dry cotton cloth; natural beeswax keeps the grain warm.',
    reviews: [
      {
        id: 'r-sd-1',
        author: 'Ananya Deshmukh',
        city: 'Pune',
        role: 'Parent of 5-year-old',
        rating: 5,
        comment: 'Looks like an heirloom piece on the shelf and survives rocket launches on the rug daily.',
        date: 'Nov 2026'
      }
    ]
  },
  {
    id: 'track-express',
    name: 'Choo-Choo Track Express',
    category: 'wooden',
    categoryLabel: 'Wooden Classics',
    ageBrackets: ['2-4', '4-6'],
    ageLabel: '2–6 yrs',
    skills: ['Imaginative Play', 'Spatial Logic'],
    outcomeLine: 'Develops rhythm, bilateral coordination, and track sequencing.',
    price: 1349,
    availability: 'In Stock',
    dispatchEta: 'Ships in 24 hrs',
    image: '/assets/aistudio/track-express_37c07883.jpg',
    sceneKey: 'train',
    rating: 4.9,
    reviewCount: 51,
    desc: 'Artisan beechwood locomotive and linked yellow cargo carriage rolling on smooth interlocking puzzle-cut wooden track curves.',
    benefits: [
      'Builds bilateral coordination as children push and steer along loops',
      'Teaches sequence planning and spatial puzzle-fitting with track pieces',
      'Encourages cooperative sibling and parent-child floor play'
    ],
    whatsInBox: [
      '1 painted hardwood locomotive + 1 detachable cargo carriage',
      '14 puzzle-jointed beechwood curved & straight track segments',
      '1 cotton carry bag'
    ],
    materials: 'Solid Beechwood · Reinforced hardwood wheel axles',
    dimensions: '62 cm × 44 cm assembled track loop (16 pieces)',
    safety: 'Firmly anchored axle pins (pull-tested) · EN-71 non-toxic matte paint',
    care: 'Keep tracks dry; wipe wheels cleanly if rolled across outdoor patios.',
    reviews: [
      {
        id: 'r-te-1',
        author: 'Vikramaditya Joshi',
        city: 'Mumbai',
        role: 'Parent of 3-year-old',
        rating: 5,
        comment: 'The puzzle joints click together smoothly even for small 3-year-old hands. Easily replaced plastic trains in our home.',
        date: 'Dec 2026'
      }
    ]
  },
  {
    id: 'snowglobe-puzzle',
    name: 'Winter Snowflake Logic Cube',
    category: 'puzzles',
    categoryLabel: 'Puzzles & Logic',
    ageBrackets: ['4-6', '6-8'],
    ageLabel: '4–8 yrs',
    skills: ['Spatial Logic', 'Focus & Patience'],
    outcomeLine: 'Sharpens geometric symmetry, memory, and calm visual focus.',
    price: 649,
    availability: 'Limited Batch',
    dispatchEta: 'Ships in 24 hrs',
    image: '/assets/aistudio/snowglobe-puzzle_257217d7.jpg',
    rating: 4.9,
    reviewCount: 34,
    desc: 'Precision-cut hardwood mosaic tray with icy-blue, birch, crimson, and mustard diamond tiles that form glowing geometric star symmetries.',
    benefits: [
      'Sharpens visual pattern recognition, rotation, and tessellation logic',
      'Creates calm, screen-free evening focus for kids and parents together',
      'Allows dozens of original geometric star patterns beyond the base solution'
    ],
    whatsInBox: [
      '1 solid mitered hardwood puzzle tray',
      '42 precision-beveled geometric mosaic tiles',
      '8-pattern Symmetry Inspiration Booklet'
    ],
    materials: 'Seasoned Birch & Beechwood · Satin water-resistant seal',
    dimensions: '19 cm × 19 cm × 2.5 cm',
    safety: 'Smooth beveled tile edges · Water-based EN-71 pigments · Ages 4+',
    care: 'Store tiles flat inside the framed tray away from direct moisture.',
    reviews: [
      {
        id: 'r-sg-1',
        author: 'Priya Menon',
        city: 'Chennai',
        role: 'Parent of 6-year-old',
        rating: 5,
        comment: 'Both my 6-year-old and my father spend evenings inventing new snowflake patterns on this board!',
        date: 'Nov 2026'
      }
    ]
  },
  {
    id: 'maze-lab',
    name: 'Curious Mind Marble Maze',
    category: 'puzzles',
    categoryLabel: 'Puzzles & Logic',
    ageBrackets: ['6-8', '8-12'],
    ageLabel: '6–12 yrs',
    skills: ['Focus & Patience', 'Spatial Logic'],
    outcomeLine: 'Trains steady wrist control, gravity estimation, and deep focus.',
    price: 949,
    availability: 'Made in 2–3 Days',
    dispatchEta: 'Crafted to order · 2–3 days',
    image: '/assets/aistudio/maze-lab_707ceb14.jpg',
    sceneKey: 'bot',
    rating: 4.8,
    reviewCount: 27,
    desc: 'CNC-carved and hand-finished beechwood tabletop labyrinth bridged by primary red, blue, and yellow wooden arches and dual glass marbles.',
    benefits: [
      'Refines steady two-hand wrist micro-control and patience',
      'Demonstrates gravity, momentum, and angle physics naturally',
      'Ideal screen-free solo challenge or timed family tournament'
    ],
    whatsInBox: [
      '1 carved solid beechwood labyrinth board',
      '3 removable painted wooden bridge arches',
      '4 classic glass marbles in a linen pouch'
    ],
    materials: 'Solid Beechwood frame · Hand-painted wooden bridges · Glass marbles',
    dimensions: '28 cm × 24 cm × 5 cm',
    safety: 'Recommended for ages 6+ (contains standard marbles; supervise younger siblings)',
    care: 'Wipe carved channels with a soft dry brush or cloth.',
    reviews: [
      {
        id: 'r-ml-1',
        author: 'Siddharth Verma',
        city: 'New Delhi',
        role: 'Parent of 9-year-old',
        rating: 5,
        comment: 'Carved from a single thick piece of beechwood—looks gorgeous on our coffee table and keeps my son off the tablet.',
        date: 'Oct 2026'
      }
    ]
  },
  {
    id: 'santa-workshop-box',
    name: 'Christmas Wonder Gift Box',
    category: 'gifts',
    categoryLabel: 'Gift Sets',
    ageBrackets: ['1-2', '2-4'],
    ageLabel: '1–4 yrs',
    skills: ['Imaginative Play', 'Fine Motor'],
    outcomeLine: 'All-in-one keepsake crate for stacking, sorting, and pull-along play.',
    price: 1599,
    availability: 'Limited Batch',
    dispatchEta: 'Ships in 24 hrs · Gift Ready',
    image: '/assets/aistudio/santa-workshop-box_318c625b.jpg',
    rating: 5.0,
    reviewCount: 36,
    desc: 'Dovetail-jointed hardwood keepsake crate filled with primary wooden sorting blocks, a miniature pull-along sleigh, and woven festive ribbon.',
    benefits: [
      'Combines shape sorting, tower building, and active pull-along movement',
      'Heirloom dovetail wooden crate doubles as permanent room storage',
      'Gift-ready presentation ideal for birthdays, baby showers, and winter holidays'
    ],
    whatsInBox: [
      '1 dovetail-jointed hardwood keepsake crate',
      '1 handcrafted pull-along sleigh with natural cotton cord',
      '20 assorted primary beechwood cubes, cylinders & triangles',
      'Woven crimson-and-gold gift ribbon'
    ],
    materials: 'Pinewood Dovetail Crate · Beechwood Blocks · Unbleached Cotton Cord',
    dimensions: '26 cm × 20 cm × 12 cm',
    safety: 'EN-71 non-toxic finishes · Smooth hand-sanded corners · Toddler safe (18m+)',
    care: 'Store toys inside the keepsake crate; wipe with a dry or damp cloth.',
    reviews: [
      {
        id: 'r-sw-1',
        author: 'Nandini Kulkarni',
        city: 'Hyderabad',
        role: 'Gift Buyer',
        rating: 5,
        comment: 'Sent this to my nephew for his second birthday—the dovetail wooden crate alone wowed the entire family.',
        date: 'Dec 2026'
      }
    ]
  }
];

export const CRAFT_STEPS = [
  {
    step: '01',
    title: 'Seasoned Indian Beechwood',
    detail: 'We source kiln-dried, splinter-resistant beechwood and sustainably harvested timber so every piece carries comforting natural weight.'
  },
  {
    step: '02',
    title: 'Hand-Sanded Rounded Edges',
    detail: 'Every corner is chamfered and hand-sanded across three grit stages until it feels silky-smooth in a toddler’s palm.'
  },
  {
    step: '03',
    title: 'Water-Based EN-71 Pigments',
    detail: 'Matte primary crimson, cobalt, and ochre finishes meet EN-71 & IS 9873 toy safety standards—free from lead, phthalates, and harsh varnishes.'
  },
  {
    step: '04',
    title: 'Small-Batch Workshop Inspection',
    detail: 'Before packing in New Delhi, every wheel axle, puzzle joint, and painted surface passes a manual drop, fit, and finish check.'
  }
];

export const PARENT_REVIEWS: ToyReview[] = [
  {
    id: 'pr-1',
    author: 'Meera Nair',
    city: 'Bengaluru',
    role: 'Mother of a 2.5-year-old · ColorStack House Blocks',
    rating: 5,
    comment: 'We switched from noisy battery toys to CONCEPT HOUSE six months ago. Our son now builds towers for 30 minutes straight every morning.',
    date: 'Nov 2026'
  },
  {
    id: 'pr-2',
    author: 'Rohan Kapoor',
    city: 'Gurugram',
    role: 'Montessori School Director · Classroom Bulk Order',
    rating: 5,
    comment: 'The dovetail joints, true matte primary colors, and zero chemical odor stand out immediately. Parents ask us where these toys come from.',
    date: 'Oct 2026'
  },
  {
    id: 'pr-3',
    author: 'Priya Menon',
    city: 'Chennai',
    role: 'Mother of a 6-year-old · Winter Snowflake Logic Cube',
    rating: 5,
    comment: 'Screen time dropped naturally after dinner because the puzzle tray sits right on our dining table inviting everyone to solve it.',
    date: 'Nov 2026'
  }
];
