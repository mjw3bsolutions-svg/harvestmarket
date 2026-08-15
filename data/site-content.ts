export const site = {
  name: "Harvest Market",
  tagline: "Meat · Produce · Deli · Smoothies",
  pitch: "Titusville’s neighborhood butcher, produce market, deli, and smoothie bar.",
  description:
    "Harvest Market is a community market in Titusville, Florida offering hand-cut beef, pork, and poultry, fresh produce, made-to-order deli sandwiches, grab-and-go salads, house-made sausages, meat packages, and a smoothie bar.",
  phoneDisplay: "(321) 365-5734",
  phoneTel: "+13213655734",
  email: "shopharvestmarket@yahoo.com",
  address: {
    street: "1306 South Street",
    city: "Titusville",
    state: "FL",
    zip: "32780",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Harvest+Market&query_place_id=ChIJF2PTY7pN54gRKaFs9CMI5es",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Harvest+Market&destination_place_id=ChIJF2PTY7pN54gRKaFs9CMI5es",
  // The keyless embed ignores `place_id:` queries and falls back to a world map,
  // so name + full address is used to place the pin.
  mapsEmbed:
    "https://www.google.com/maps?q=Harvest+Market,+1306+South+St,+Titusville,+FL+32780&z=16&output=embed",
  facebookUrl: "https://www.facebook.com/HarvestMarketTitusville",
  website: "https://www.shopharvestmarket.com",
  rating: {
    value: 4.9,
    countLabel: "117",
    note: "Based on Google reviews.",
  },
  reviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Harvest+Market&query_place_id=ChIJF2PTY7pN54gRKaFs9CMI5es",
} as const;

export const hours = [
  { day: "Monday", open: null, close: null, label: "Closed" },
  { day: "Tuesday", open: "10:00", close: "19:00", label: "10am – 7pm" },
  { day: "Wednesday", open: "10:00", close: "19:00", label: "10am – 7pm" },
  { day: "Thursday", open: "10:00", close: "19:00", label: "10am – 7pm" },
  { day: "Friday", open: "10:00", close: "19:00", label: "10am – 7pm" },
  { day: "Saturday", open: "10:00", close: "19:00", label: "10am – 7pm" },
  { day: "Sunday", open: "10:00", close: "15:00", label: "10am – 3pm" },
] as const;

export const navLinks = [
  { href: "/#specialties", label: "Specialties" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#visit", label: "Visit" },
  { href: "/employee-application", label: "Apply" },
] as const;

export const owners = {
  names: "Reuben & LaShawn Wooten",
  image: "/images/market-1.jpg",
  imageAlt:
    "Harvest Market owners holding oversized Titusville Area Chamber of Commerce scissors at the store entrance",
  captionTitle: "Locally owned, Titusville proud",
  caption:
    "Ribbon cutting with the Titusville Area Chamber of Commerce at 1306 South Street. The same owners are still behind the counter.",
  badge: "Community owned",
} as const;

export const proofPoints = [
  {
    title: "4.9★ local favorite",
    detail: "Customers keep coming back for quality cuts and friendly service.",
  },
  {
    title: "Hand-cut daily",
    detail: "Custom cuts, house-made sausage, and meat packages tailored to your budget.",
  },
  {
    title: "One-stop meal stop",
    detail: "Butcher, produce, deli, grocery staples, and smoothies under one roof.",
  },
] as const;

export const departments = [
  {
    id: "butcher",
    name: "Harvest Butchers",
    eyebrow: "Custom cuts & packages",
    description:
      "Fresh beef, pork, and poultry cut daily. Ask for ribeyes, sirloin pork chops, stuffed chops, bison burgers, marrow, and house-ground pork sausage made by our team.",
    highlights: [
      "Select & choice beef cuts",
      "House-made sausages",
      "Meat packages & special orders",
      "Prime cuts available by request",
    ],
    image: "/images/meat.jpg",
    imageAlt: "Fresh meat case at Harvest Market",
  },
  {
    id: "produce",
    name: "Harvest Produce",
    eyebrow: "Indoor farmers-market style",
    description:
      "Air-conditioned produce section with fruits, vegetables, and herbs for everyday cooking—plus beer and wine selections nearby.",
    highlights: [
      "Tomatoes, potatoes, okra & more",
      "Bananas, apples & berries",
      "Fresh garlic & sweet potatoes locals love",
      "Beer & wine in the produce area",
    ],
    image: "/images/produce.jpg",
    imageAlt: "Fresh produce display at Harvest Market",
  },
  {
    id: "deli",
    name: "Harvest Deli",
    eyebrow: "Sandwiches, salads & grab-and-go",
    description:
      "Build it your way with pan-roasted turkey, roast beef, capicola, bologna, cheeses, freshly baked breads, and crisp toppings. Fresh deli salads daily.",
    highlights: [
      "Made-to-order subs",
      "Daily deli salads",
      "Grab-and-go when time is tight",
      "Friendly counter help",
    ],
    image: "/images/deli.jpg",
    imageAlt: "Deli counter sandwiches and salads",
  },
  {
    id: "smoothie",
    name: "Smoothie Bar",
    eyebrow: "Fresh blends & parfaits",
    description:
      "In a hurry or need a cool pick-me-up? Our produce team whips up fresh smoothies and fruit parfaits while you shop.",
    highlights: [
      "Made-to-order smoothies",
      "Fruit parfaits",
      "Perfect with a quick deli stop",
      "Same friendly market crew",
    ],
    image: "/images/smoothie-bar.png",
    imageAlt: "Harvest Market smoothie bar counter with menu board",
  },
  {
    id: "grocery",
    name: "Harvest Grocery",
    eyebrow: "Tonight, you be the chef",
    description:
      "Pantry staples, coastal-meets-island flavors, rice dishes, canned goods, and the sides you need to get dinner on the table.",
    highlights: [
      "Dry & canned goods",
      "Meal-night essentials",
      "Ask our butchers for dinner ideas",
      "Complete your meat & produce haul",
    ],
    image: "/images/market-2.jpg",
    imageAlt: "Grocery aisle with canned goods and frozen cases at Harvest Market",
  },
] as const;

export const whyHarvest = [
  {
    title: "Closer than the big trip",
    detail:
      "Neighbors on Nextdoor look for a non-chain meat and produce market closer than a Freshfields run. Harvest is right on South Street in Titusville.",
  },
  {
    title: "Real butcher advice",
    detail:
      "Owners and staff are known by name for courteous, knowledgeable service—custom cuts, cooking tips, and packages that fit your budget.",
  },
  {
    title: "Lunch to dinner covered",
    detail:
      "Grab a sub, salad, or smoothie midday, then stock the fridge for grill night, spaghetti night, or a special occasion.",
  },
] as const;

export const gallery = [
  {
    src: "/images/gallery-steaks.png",
    alt: "Thick-cut marbled steaks arranged on a tray at Harvest Market",
    label: "Hand-cut steaks",
  },
  {
    src: "/images/gallery-sausage.png",
    alt: "Fresh house-made sausages on butcher paper at Harvest Market",
    label: "House-made sausage",
  },
  {
    src: "/images/gallery-pinwheels.png",
    alt: "Beef pinwheels stuffed with spinach, cheese, and peppers",
    label: "Stuffed pinwheels",
  },
  {
    src: "/images/gallery-ground-beef.png",
    alt: "Trays of freshly ground meat prepared at Harvest Market",
    label: "Ground fresh",
  },
  {
    src: "/images/gallery-cube-steak.png",
    alt: "Fresh cube steaks packed in trays at Harvest Market",
    label: "Cube steaks",
  },
  {
    src: "/images/gallery-strip-steaks.png",
    alt: "A row of fresh strip steaks cut at Harvest Market",
    label: "Strip steaks",
  },
  {
    src: "/images/gallery-tomatoes.png",
    alt: "Bins of ripe tomatoes and tomatoes on the vine at Harvest Market",
    label: "Fresh tomatoes",
  },
  {
    src: "/images/gallery-oranges.png",
    alt: "Oranges arranged in a produce crate at Harvest Market",
    label: "Fresh oranges",
  },
  {
    src: "/images/gallery-mangoes.png",
    alt: "Ripe mangoes displayed in a produce bin at Harvest Market",
    label: "Mangoes",
  },
  {
    src: "/images/gallery-pineapples.png",
    alt: "Whole pineapples packed in a wooden produce crate",
    label: "Pineapples",
  },
  {
    src: "/images/gallery-corn.png",
    alt: "Fresh sweet corn in the husk at Harvest Market",
    label: "Sweet corn",
  },
  {
    src: "/images/gallery-preserves.png",
    alt: "Harvest Market branded jars of old fashioned pears and vanilla peaches",
    label: "House preserves",
  },
  {
    src: "/images/gallery-marinated-steak.png",
    alt: "Seasoned steak pieces marinating in a prepared tray",
    label: "Marinated steak",
  },
  {
    src: "/images/gallery-pinwheel-slices.png",
    alt: "Freshly sliced beef pinwheels with spinach, cheese, and peppers",
    label: "Fresh pinwheels",
  },
  {
    src: "/images/gallery-tomahawk-steaks.png",
    alt: "Two thick marbled tomahawk steaks prepared at Harvest Market",
    label: "Tomahawk steaks",
  },
  {
    src: "/images/gallery-bacon-jalapenos.png",
    alt: "Seasoned bacon-wrapped jalapeños prepared at Harvest Market",
    label: "Bacon-wrapped jalapeños",
  },
  {
    src: "/images/gallery-apples.png",
    alt: "Fresh red apples displayed in a produce bin",
    label: "Fresh apples",
  },
  {
    src: "/images/gallery-prep.png",
    alt: "Harvest Market team member preparing stuffed cuts behind the counter",
    label: "Prepared in house",
  },
  {
    src: "/images/gallery-butcher.png",
    alt: "Harvest Market butcher holding a freshly prepared cut behind the meat counter",
    label: "Your local butcher",
  },
  {
    src: "/images/gallery-owners.png",
    alt: "Harvest Market owners standing together at the butcher counter",
    label: "Locally owned",
  },
  {
    src: "/images/gallery-smoothie.png",
    alt: "A freshly blended fruit smoothie served at Harvest Market",
    label: "Fresh smoothies",
  },
] as const;

export const reviews = [
  {
    quote:
      "This place has the biggest selection of meat I've been to in awhile. Very clean market and I love they have meat packages. I got home and threw a couple steaks from there on the grill and they were great.",
    author: "Ian Atwill",
    source: "Google",
  },
  {
    quote:
      "Ruben and LaShawn have their stuff together. What an absolute gem. Fresh made stuffed pork chops, fresh made sausages, great steaks—best butcher shop in town!",
    author: "Joshua Connor",
    source: "Google",
  },
  {
    quote:
      "Great fresh beef, ground beef, pork, and chicken. This is the only place I purchase all my meat products. Rubin & Steve are courteous, knowledgeable, and professional!",
    author: "G M Fite",
    source: "Google",
  },
] as const;

export const heroesGrill = {
  name: "Heroes Grill",
  address: "1300 South Street — next door",
  detail:
    "Same ownership family, Navy veteran story, and an easy add-on when you’re already shopping Harvest. Locals recommend stopping next door for a cooked meal after you grab fresh cuts.",
  image: "/images/heroes-grill.png",
  imageAlt: "The Heroes Grill storefront next door to Harvest Market",
} as const;

export const commitment =
  "The owners and employees of Harvest Market are committed to providing fresh, wholesome foods. We believe every family deserves better access to sustainable eating habits right here in our community.";
