export interface Department {
  readonly id: string;
  readonly name: string;
  readonly shortSummary: string;
  readonly editorialDescription: string;
  readonly aisleHighlights: readonly string[];
  readonly image: {
    readonly src: string;
    readonly alt: string;
    readonly width: number;
    readonly height: number;
  };
}

export const DEPARTMENTS: readonly Department[] = [
  {
    id: 'produce',
    name: 'Produce',
    shortSummary: 'Vibrant seasonal fruits, crisp vegetables, and daily kitchen greens.',
    editorialDescription:
      'Placed right at the welcome of our stores, the Produce aisle brings colour and freshness to daily cooking with seasonal vegetables, orchard fruits, and fresh herbs arranged for unhurried selection.',
    aisleHighlights: [
      'Everyday vegetables and leafy greens',
      'Seasonal fruits and kitchen herbs',
      'Open, clearly laid-out baskets',
    ],
    image: {
      src: '/images/dept-produce.jpg',
      alt: 'Woven basket brimming with fresh red and green bell peppers and chillies',
      width: 1280,
      height: 854,
    },
  },
  {
    id: 'rice-and-pulses',
    name: 'Rice and pulses',
    shortSummary: 'Daily grain staples, aromatic rice varieties, and whole or split lentils.',
    editorialDescription:
      'Thoughtfully grouped for South Indian and everyday family kitchens, our Rice and pulses shelves gather fragrant grains, milled flours, and nourishing dals in a calm, easy-to-browse aisle.',
    aisleHighlights: [
      'Everyday and festive rice varieties',
      'Whole and split lentils and grams',
      'Clear shelf signage by grain type',
    ],
    image: {
      src: '/images/dept-rice-pulses.jpg',
      alt: 'Close-up of long-grain white rice blended with whole and split black lentils',
      width: 1280,
      height: 960,
    },
  },
  {
    id: 'dairy',
    name: 'Dairy',
    shortSummary: 'Chilled milk, fresh curd, butter, paneer, and morning breakfast essentials.',
    editorialDescription:
      'Maintained in clean, well-lit chilled cabinets, the Dairy section keeps everyday milk, creamy curd, paneer, ghee, and butter within easy reach for breakfast tables and afternoon tea.',
    aisleHighlights: [
      'Chilled milk and fresh curd',
      'Paneer, butter, and cultured ghee',
      'Clean, temperature-checked display cases',
    ],
    image: {
      src: '/images/dept-dairy.jpg',
      alt: 'Freshly set white curd served in a traditional terracotta clay bowl',
      width: 1280,
      height: 1707,
    },
  },
  {
    id: 'cooking-essentials',
    name: 'Cooking essentials',
    shortSummary: 'Everyday cooking oils, whole spices, ground masalas, and tempering staples.',
    editorialDescription:
      'From warming whole spices and aromatic tempering seeds to cooking oils, tamarind, and sea salt, Cooking essentials brings together the foundational flavours that anchor home meals.',
    aisleHighlights: [
      'Cooking oils and everyday condiments',
      'Whole spices, seeds, and dry chillies',
      'Pantry staples for daily tempering',
    ],
    image: {
      src: '/images/dept-cooking-essentials.jpg',
      alt: 'Fresh aromatic cooking ingredients including ginger, garlic, red chillies, lime, sea salt, and spice pastes on green leaves',
      width: 1280,
      height: 852,
    },
  },
  {
    id: 'snacks',
    name: 'Snacks',
    shortSummary: 'Crisp savoury bites, traditional tea-time nibbles, and family favourites.',
    editorialDescription:
      'Our Snacks aisle celebrates afternoon tea moments and festive gatherings with golden savoury twists, roasted nibbles, and family pantry treats displayed neatly for quick browsing.',
    aisleHighlights: [
      'Traditional crisp savoury snacks',
      'Tea-time biscuits and roasted bites',
      'Family-friendly aisle organisation',
    ],
    image: {
      src: '/images/dept-snacks.jpg',
      alt: 'Golden spirals of traditional crisp savoury murukku snacks',
      width: 1280,
      height: 720,
    },
  },
  {
    id: 'home-care',
    name: 'Home care',
    shortSummary: 'Everyday laundry care, dishwashing staples, and calm household upkeep.',
    editorialDescription:
      'Dedicated to keeping kitchens and living spaces fresh, the Home care aisle brings together gentle laundry care, surface cleaners, bath soaps, and household paper and cloth essentials.',
    aisleHighlights: [
      'Laundry and fabric care essentials',
      'Kitchen and surface cleaning staples',
      'Household paper and bath care',
    ],
    image: {
      src: '/images/dept-home-care.jpg',
      alt: 'Neatly folded crisp white cotton household towels',
      width: 978,
      height: 1024,
    },
  },
] as const;
