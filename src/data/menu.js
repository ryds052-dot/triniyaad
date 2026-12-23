const group = (id, label, description, items, { tone, photos }) => ({ id, label, description, items, tone, photos });

/* Menu mirrors the painted board outside the Dubwise courtyard. Nothing else. */
export const menuGroups = [
  group(
    'doubles',
    'Doubles',
    'Chickpeas, served with tamarind chutney and cucumbers over two fried flatbreads.',
    [
      { id: 'dbl-vegan', name: 'Doubles', price: 500, tags: ['vegan'], description: 'Chickpeas, chutney, cucumber.', options: true },
      { id: 'dbl-goat', name: 'Curry Goat', price: 1500, tags: [], description: 'Curried goat.', options: true },
      { id: 'dbl-chicken', name: 'Curry Chicken', price: 1000, tags: [], description: 'Curry or stew chicken.', options: true },
      { id: 'dbl-jerk', name: 'Jerk Chicken', price: 1200, tags: [], description: 'Jerk chicken, pineapple chutney.', options: true },
    ],
    {
      tone: 'gold',
      photos: [
        { name: 'doubles', alt: 'Doubles seen from above: golden bara, curried channa, cucumber and pepper sauce' },
      ],
    }
  ),
  group(
    'buss-up-shut',
    'Buss Up Shut',
    'Silky roti with mixed vegetables, pumpkin talkari, curried chickpeas and house chutney.',
    [
      { id: 'bus-vegan', name: 'Veggie', price: 1500, tags: ['vegan'], description: 'Vegetables, pumpkin talkari, chickpeas.', options: true },
      { id: 'bus-chicken', name: 'Chicken', price: 2000, tags: [], description: 'Curry or stew chicken, silky roti.', options: true },
      { id: 'bus-goat', name: 'Goat', price: 2500, tags: [], description: 'Curried goat, silky roti.', options: true },
    ],
    {
      tone: 'ink',
      photos: [
        { name: 'buss-up-shut', alt: 'Torn, flaky buss up shut roti with curry, channa and pumpkin' },
      ],
    }
  ),
  group(
    'bake',
    'Bake',
    'Fluffy bake, fresh salad and our signature house sauces.',
    [
      { id: 'bake-shark', name: "Bake & 'Shark'", price: 1200, tags: ['fish'], description: 'Fried shark, bake, salad, house sauce.', options: true },
      { id: 'bake-shrimp', name: 'Bake & Shrimp', price: 1500, tags: ['shellfish'], description: 'Fried shrimp, bake, salad, house sauce.', options: true },
    ],
    {
      tone: 'red',
      photos: [
        { name: 'bake-shark', alt: 'Bake and shark: fried bake stacked with shark, lettuce and house sauces' },
      ],
    }
  ),
  group(
    'snacks',
    'Snacks & soup',
    'Small plates and soup.',
    [
      { id: 'corn-soup', name: 'Corn Soup', photo: 'corn-soup', price: 500, tags: ['vegan'], description: 'Corn and vegetables.', options: true },
      { id: 'aloo-pies', name: 'Aloo Pie', photo: 'aloo-pie', price: 500, tags: ['vegan'], description: 'Chickpeas, potato, tamarind.', options: true },
      { id: 'saheena', name: 'Saheena', price: 500, tags: ['vegan'], description: 'Callaloo fritter, tamarind.', options: true },
    ],
    {
      tone: 'green',
      photos: [
        { name: 'corn-soup', alt: 'A cup of thick yellow corn soup topped with herbs' },
        { name: 'aloo-pie', alt: 'Aloo pies split open and filled with cucumber and channa' },
      ],
    }
  ),
];

export const peppers = ['No Pepper', 'Slight Pepper', 'Medium Pepper', 'Heavy Pepper'];
export const sauces = ['Shado Beni', 'Tamarind', 'White Garlic'];

// "Goat" is clear under its heading on the board but not in the tray or the WhatsApp
// message, so doubles and roti carry their full name there.
const suffix = { doubles: 'Doubles', 'buss-up-shut': 'Buss Up Shut' };
const fullName = (group, item) => (suffix[group.id] && item.name !== suffix[group.id] ? `${item.name} ${suffix[group.id]}` : item.name);

export const dishById = Object.fromEntries(
  menuGroups.flatMap((g) => g.items.map((item) => [item.id, { ...item, name: fullName(g, item), group: g.id }]))
);

export const money = (value) => `$${value.toLocaleString('en-US')}`;
