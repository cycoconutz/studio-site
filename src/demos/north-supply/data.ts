export type Category = 'Packs' | 'Shelter' | 'Cooking' | 'Apparel' | 'Lighting';

export type ProductArtKey =
  | 'pack'
  | 'daypack'
  | 'tent'
  | 'tarp'
  | 'quilt'
  | 'stove'
  | 'kettle'
  | 'mugs'
  | 'anorak'
  | 'boots'
  | 'lantern'
  | 'headlamp';

export type ProductOption = {
  label: string;
  values: string[];
};

export type Product = {
  id: string;
  name: string;
  category: Category;
  price: number;
  rating: number;
  reviews: number;
  options: ProductOption;
  blurb: string;
  specs: string[];
  art: ProductArtKey;
  tone: 'forest' | 'sand' | 'rust' | 'moss';
  tag?: string;
};

export const categories: Category[] = ['Packs', 'Shelter', 'Cooking', 'Apparel', 'Lighting'];

export const products: Product[] = [
  {
    id: 'ridgeline-45',
    name: 'Ridgeline 45L Pack',
    category: 'Packs',
    price: 189,
    rating: 4.8,
    reviews: 124,
    options: { label: 'Colour', values: ['Forest', 'Charcoal', 'Rust'] },
    blurb:
      'A load hauler for three-day traverses, with a floating lid, hip belt pockets and a roll top that swallows a wet tent.',
    specs: ['420D recycled ripstop', '1.35 kg', '50 cm torso'],
    art: 'pack',
    tone: 'forest',
    tag: 'Best seller',
  },
  {
    id: 'daybreak-20',
    name: 'Daybreak 20L Daypack',
    category: 'Packs',
    price: 112,
    rating: 4.6,
    reviews: 86,
    options: { label: 'Colour', values: ['Moss', 'Ink', 'Sand'] },
    blurb:
      'A trim summit pack that folds flat into its own lid and rides close on the climb, then opens wide for the descent.',
    specs: ['20L capacity', '0.48 kg', 'Packs into lid'],
    art: 'daypack',
    tone: 'sand',
  },
  {
    id: 'tallow-ridge-2p',
    name: 'Tallow Ridge 2P Tent',
    category: 'Shelter',
    price: 349,
    rating: 4.9,
    reviews: 58,
    options: { label: 'Colour', values: ['Fern', 'Sandstone'] },
    blurb:
      'A three-season tunnel tent with a steep brow for rain, two doors and enough porch to cook under when the weather turns.',
    specs: ['2 person', '2.1 kg packed', '3000 mm floor'],
    art: 'tent',
    tone: 'moss',
    tag: 'Best seller',
  },
  {
    id: 'driftwood-tarp',
    name: 'Driftwood Tarp 3x3',
    category: 'Shelter',
    price: 129,
    rating: 4.5,
    reviews: 41,
    options: { label: 'Colour', values: ['Olive', 'Clay'] },
    blurb:
      'A square silnylon tarp for hammocks, bivies and lean-tos, with sixteen reinforced tie-outs and a stuff sack that fits in a bottle pocket.',
    specs: ['3 x 3 m', '0.62 kg', '16 tie-out points'],
    art: 'tarp',
    tone: 'forest',
  },
  {
    id: 'frostline-quilt',
    name: 'Frostline Down Quilt 20F',
    category: 'Shelter',
    price: 229,
    rating: 4.7,
    reviews: 63,
    options: { label: 'Size', values: ['Regular', 'Long'] },
    blurb:
      'A draft-collared down quilt that sheds weight from your pack without giving up warmth on frosty shoulder-season nights.',
    specs: ['20F comfort rating', '650 fill down', '780 g'],
    art: 'quilt',
    tone: 'rust',
  },
  {
    id: 'ember-stove',
    name: 'Ember Twin Camp Stove',
    category: 'Cooking',
    price: 84,
    rating: 4.7,
    reviews: 97,
    options: { label: 'Finish', values: ['Iron', 'Sand'] },
    blurb:
      'Two steady burners and a folding windscreen, sized for real meals after long days instead of another packet of noodles.',
    specs: ['2 burners', '840 g', 'Folding windscreen'],
    art: 'stove',
    tone: 'sand',
  },
  {
    id: 'trail-kettle',
    name: 'Trail Kettle 0.9L',
    category: 'Cooking',
    price: 46,
    rating: 4.6,
    reviews: 72,
    options: { label: 'Finish', values: ['Forest', 'Steel'] },
    blurb:
      'A hard-anodised kettle with a broad base for fast boils, a balanced pour handle and a lid that stays put in a pack.',
    specs: ['0.9 L', '210 g', 'Hard-anodised aluminium'],
    art: 'kettle',
    tone: 'moss',
  },
  {
    id: 'enamel-mugs',
    name: 'Enamel Mug Pair',
    category: 'Cooking',
    price: 28,
    rating: 4.4,
    reviews: 155,
    options: { label: 'Colour', values: ['Bone', 'Rust'] },
    blurb:
      'Two chip-resistant enamel mugs, one for coffee and one for the soup you wisely brought along for the summit.',
    specs: ['Set of 2', '350 ml each', 'Rolled steel rim'],
    art: 'mugs',
    tone: 'forest',
  },
  {
    id: 'alder-anorak',
    name: 'Alder Waxed Anorak',
    category: 'Apparel',
    price: 214,
    rating: 4.8,
    reviews: 49,
    options: { label: 'Size', values: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
    blurb:
      'A pullover shell in waxed cotton canvas, cut roomy for layering and finished with a storm flap and a deep marsupial pocket.',
    specs: ['Waxed cotton canvas', 'Unlined', 'Reproofable'],
    art: 'anorak',
    tone: 'rust',
    tag: 'New for autumn',
  },
  {
    id: 'basin-boots',
    name: 'Basin Leather Boots',
    category: 'Apparel',
    price: 198,
    rating: 4.9,
    reviews: 112,
    options: { label: 'Size', values: ['UK 5', 'UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11', 'UK 12'] },
    blurb:
      'Resolable nubuck boots with a padded ankle, a gusseted tongue and a lugged rubber sole that grips wet rock and root.',
    specs: ['Full-grain nubuck', 'Resolable', 'Lugged rubber sole'],
    art: 'boots',
    tone: 'sand',
    tag: 'Best seller',
  },
  {
    id: 'firefly-lantern',
    name: 'Firefly Lantern',
    category: 'Lighting',
    price: 64,
    rating: 4.7,
    reviews: 133,
    options: { label: 'Colour', values: ['Brass', 'Forest'] },
    blurb:
      'A warm dimmable camp lantern with a 60-hour low mode and a hanging bail that doubles as a stand on the table.',
    specs: ['300 lumens', '60 hour low mode', 'USB-C rechargeable'],
    art: 'lantern',
    tone: 'forest',
  },
  {
    id: 'nightwatch-headlamp',
    name: 'Nightwatch Headlamp',
    category: 'Lighting',
    price: 42,
    rating: 4.5,
    reviews: 88,
    options: { label: 'Colour', values: ['Ink', 'Orange'] },
    blurb:
      'A 300-lumen rechargeable headlamp with a red night mode and a balanced rear battery pack that stays put on the move.',
    specs: ['300 lumens', 'Red night mode', 'Balanced rear cell'],
    art: 'headlamp',
    tone: 'moss',
  },
];

export function formatPrice(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
}
