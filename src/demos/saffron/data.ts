export type CategoryId = 'small-plates' | 'wood-fired' | 'desserts';

export type Dish = {
  name: string;
  description: string;
  price: number;
};

export type MenuCategory = {
  id: CategoryId;
  label: string;
  note: string;
  dishes: Dish[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: 'small-plates',
    label: 'Small plates',
    note: 'Shared at the table, the way the kitchen likes it.',
    dishes: [
      {
        name: 'Charred leeks, hazelnut romesco',
        description: 'Blackened over the coals, dressed with sherry vinegar and toasted hazelnut.',
        price: 16,
      },
      {
        name: 'Ember beetroot, whipped goat curd',
        description: 'Whole beets baked in salt, sliced warm with dill oil and rye crumb.',
        price: 15,
      },
      {
        name: 'Wood oven flatbread, smoked butter',
        description: 'Blistered dough with cultured butter, sea salt and a little burned honey.',
        price: 12,
      },
      {
        name: 'Oyster mushroom skewers',
        description: 'Grilled over oak embers, finished with lemon, thyme and cracked pepper.',
        price: 17,
      },
      {
        name: 'Fennel and orange salad',
        description: 'Shaved fennel, blood orange, black olives and a saffron vinaigrette.',
        price: 13,
      },
    ],
  },
  {
    id: 'wood-fired',
    label: 'Wood-fired',
    note: 'Everything from the hearth, cooked over oak and almond wood.',
    dishes: [
      {
        name: 'Ember lamb shoulder, mint gremolata',
        description: 'Slow roasted for five hours, rested, then finished over the fire for two.',
        price: 36,
      },
      {
        name: 'Whole sea bream, salsa verde',
        description: 'Baked in the oven with bay leaves, capers and a bright parsley sauce.',
        price: 32,
      },
      {
        name: 'Hearth mushroom and barley risotto',
        description: 'Chewy pearl barley, roasted maitake, aged sheep cheese and thyme.',
        price: 26,
      },
      {
        name: 'Saffron chicken, preserved lemon',
        description: 'Half chicken from the oven, golden and crisp, with herb yoghurt.',
        price: 29,
      },
      {
        name: 'Charred hispi cabbage, tahini',
        description: 'A whole wedge cooked until sweet, with sesame, chilli oil and breadcrumbs.',
        price: 22,
      },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    note: 'Small, warm things to finish, plus a little something cold.',
    dishes: [
      {
        name: 'Saffron honey custard',
        description: 'Baked slowly in the embers, served warm with a thin orange biscuit.',
        price: 11,
      },
      {
        name: 'Burnt honey ice cream',
        description: 'Three scoops churned in house, with olive oil crumble and sea salt.',
        price: 10,
      },
      {
        name: 'Fig and almond tart',
        description: 'Blistered in the wood oven, with mascarpone and rosemary syrup.',
        price: 12,
      },
      {
        name: 'Dark chocolate and smoked salt',
        description: 'Soft ganache, olive oil, sourdough tuile and a dusting of smoked salt.',
        price: 13,
      },
    ],
  },
];

export const hours = [
  { days: 'Tuesday to Thursday', time: '5:30pm to 10:00pm' },
  { days: 'Friday and Saturday', time: '5:00pm to 11:00pm' },
  { days: 'Sunday', time: '5:00pm to 9:00pm' },
  { days: 'Monday', time: 'Closed for rest and bread baking' },
];

export const timeSlots = ['17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'];

export const partySizes = [1, 2, 3, 4, 5, 6, 7, 8];

export const galleryDishes = [
  {
    name: 'Wood-fired pizza',
    detail: 'Blistered crust, dark olives, a glass of red',
    photo: 'saffron/gallery-pizza' as const,
    alt: 'Overhead sliced pizza on dark slate with a wine glass and scattered olives',
  },
  {
    name: 'Spaghetti bolognese',
    detail: 'Slow ragu, shaved parmesan, dark table',
    photo: 'saffron/gallery-pasta' as const,
    alt: 'Bowl of spaghetti bolognese topped with parmesan on a dark table',
  },
  {
    name: 'Charred peppers and skewers',
    detail: 'Grilled vegetables, oak smoke, flaked salt',
    photo: 'saffron/gallery-grill' as const,
    alt: 'Charred pepper and vegetable skewers on dark stone',
  },
  {
    name: 'Chocolate cake',
    detail: 'Layered dark chocolate, gold spoon, white plate',
    photo: 'saffron/gallery-dessert' as const,
    alt: 'Slice of layered chocolate cake on a white plate with a gold spoon',
  },
  {
    name: 'Lemon twist martini',
    detail: 'Cold, bright, served before the fire',
    photo: 'saffron/gallery-cocktail' as const,
    alt: 'Martini glass with a lemon twist on dark wood',
  },
  {
    name: 'The dining room',
    detail: 'Wood panelling, pendant lights, seats at the bar',
    photo: 'saffron/gallery-interior' as const,
    alt: 'Warm wood-panelled restaurant interior with a bar and pendant lights',
  },
];
