export interface ExperiencePillar {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export interface KitchenStory {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly story: string;
  readonly connectedDepartments: readonly string[];
  readonly image: {
    readonly src: string;
    readonly alt: string;
    readonly width: number;
    readonly height: number;
  };
}

export const EXPERIENCE_HERO = {
  eyebrow: 'In-Store Experience',
  heading: 'Calm aisles, welcoming service, and everyday kitchen inspiration.',
  lead: 'Visiting Ashritha Supermarket is designed to feel unhurried, neighbourly, and intuitive from the produce entrance to the home care aisle.',
  note: 'Quality and freshness pillars below use placeholder brand copy pending verification by Ashritha Supermarket.',
  image: {
    src: '/images/experience-aisle.jpg',
    alt: 'Bright, neatly stocked neighbourhood supermarket aisle with clean shelving and clear sightlines',
    width: 1280,
    height: 941,
  },
} as const;

export const EXPERIENCE_PILLARS: readonly ExperiencePillar[] = [
  {
    id: 'clear-layout',
    title: 'Clear, Uncluttered Store Layout',
    description:
      'Wide walkways, warm lighting, and logical grouping across our six core departments help regular and first-time visitors navigate comfortably.',
  },
  {
    id: 'quality-care',
    title: 'Attentive Shelf & Produce Care',
    description:
      'Placeholder brand standard: departments are tended with regular rotation and tidy presentation so everyday essentials look inviting.',
  },
  {
    id: 'customer-first',
    title: 'Neighbourhood Warmth & Assistance',
    description:
      'Stores are shaped around friendly in-person hospitality, making it straightforward to ask for aisle guidance when planning household shopping.',
  },
  {
    id: 'everyday-rhythm',
    title: 'Curated for Daily Kitchen Rhythms',
    description:
      'From morning dairy and breakfast grains to evening snacks and home upkeep, sections connect naturally with everyday routines.',
  },
] as const;

export const KITCHEN_STORIES: readonly KitchenStory[] = [
  {
    id: 'tomato-pappu',
    title: 'Tomato Pappu',
    subtitle: 'Comforting everyday lentil curry',
    story:
      'A familiar bowl of warm dal simmered with ripe red tomatoes, gentle turmeric, and fragrant coriander brings together three neighbouring aisles in our store — crisp Produce, nourishing Rice and pulses, and aromatic Cooking essentials for the final sizzle of tempering.',
    connectedDepartments: ['Produce', 'Rice and pulses', 'Cooking essentials'],
    image: {
      src: '/images/story-tomato-pappu.jpg',
      alt: 'Warm bowl of golden lentil dal finished with fresh green coriander leaves',
      width: 1280,
      height: 960,
    },
  },
  {
    id: 'lemon-rice',
    title: 'Lemon Rice',
    subtitle: 'Bright, fragrant lunchbox classic',
    story:
      'Fluffy steamed rice folded with bright citrus, crisp mustard tempering, curry leaves, and roasted crunch feels timeless across generations. Our Rice and pulses aisle pairs naturally with fresh citrus from Produce and fragrant spices from Cooking essentials.',
    connectedDepartments: ['Rice and pulses', 'Produce', 'Cooking essentials'],
    image: {
      src: '/images/story-lemon-rice.jpg',
      alt: 'Bright yellow South Indian lemon rice garnished with mustard seeds, curry leaves, red chilli, and fresh lime slices',
      width: 1280,
      height: 720,
    },
  },
  {
    id: 'vegetable-upma',
    title: 'Vegetable Upma',
    subtitle: 'Wholesome morning kitchen favourite',
    story:
      'A soothing morning pan of roasted rava tossed with tender carrots, greens, and warm tempering celebrates simple home cooking. Everything behind the dish lives comfortably between our Produce displays, Dairy counter, and Cooking essentials shelves.',
    connectedDepartments: ['Produce', 'Cooking essentials', 'Dairy'],
    image: {
      src: '/images/story-vegetable-upma.jpg',
      alt: 'White bowl of warm South Indian vegetable upma flecked with diced carrots, mustard seeds, and curry leaves',
      width: 1280,
      height: 851,
    },
  },
] as const;
