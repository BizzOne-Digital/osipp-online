// SEO landing pages (city, category, FAQ, delivery areas). Rendered by pages/public/LandingPage.js.
// Facts used here match what is already live on the site: delivery from $4.99 (+ processing and
// handling at checkout), about 1 hour, 19+ ID, 905-462-2160, Mississauga / Oakville / Milton.
// Neighbourhood lists are working lists — the SEO team must confirm them with the client.

const ID_LINE = '19+ valid government photo ID required at delivery.';

const CITY_LINKS = [
  { to: '/alcohol-delivery-mississauga', label: 'Alcohol Delivery Mississauga' },
  { to: '/alcohol-delivery-oakville', label: 'Alcohol Delivery Oakville' },
  { to: '/alcohol-delivery-milton', label: 'Alcohol Delivery Milton' },
];
const CATEGORY_LINKS = [
  { to: '/beer-delivery', label: 'Beer delivery' },
  { to: '/wine-delivery', label: 'Wine delivery' },
  { to: '/liquor-delivery', label: 'Liquor and spirits delivery' },
];

const STEP_CHOOSE = 'Choose your beer, wine, spirits or convenience items online, or call, text or WhatsApp us your order.';
const STEP_PAY = 'Pay online at checkout, or arrange cash, card or Interac with our team.';
const STEP_ID = 'Your driver arrives in about 1 hour. Show valid 19+ government photo ID at the door and you are done.';
const howItWorks = { h2: 'How it works', list: [STEP_CHOOSE, STEP_PAY, STEP_ID] };

const commonFaqs = (city) => [
  { q: 'Do you offer alcohol delivery near me?', a: `Yes. OSIPP Delivery brings beer, wine and liquor to homes and businesses across ${city}, as well as the rest of Mississauga, Oakville and Milton.` },
  { q: 'Which areas do you deliver to?', a: 'We deliver across Mississauga, Oakville and Milton. See our Delivery Areas page for the neighbourhoods we serve.' },
  { q: `How fast is alcohol delivery in ${city}?`, a: `Most orders in ${city} arrive in about 1 hour, depending on your address, traffic and the time of day.` },
  { q: 'How much is the delivery fee?', a: 'Delivery starts at $4.99. Processing and handling charges are shown at checkout before you pay. New customers can use code OSIPPFREE for free delivery on their first order.' },
  { q: 'Do I need ID for alcohol delivery?', a: 'Yes. The person receiving the order must be 19 or older and show valid government photo ID. Orders are not left at the door.' },
  { q: 'What are your delivery hours?', a: 'We deliver Monday to Thursday 9:30 AM to 8:30 PM, Friday and Saturday 9:30 AM to 9:30 PM, and Sunday 9:30 AM to 7:30 PM. You can also call or text 905-462-2160 to check before you order.' },
  { q: 'Can I order beer, wine and groceries in one order?', a: 'Yes. You can combine beer, wine, spirits and convenience items in a single order. Senior grocery and pharmacy pickups are booked through our Grocery page.' },
];

const deliverCards = [
  { to: '/beer-delivery', label: 'Beer', text: 'Cases, tall cans, imports and craft beer.' },
  { to: '/wine-delivery', label: 'Wine', text: 'Red, white, rosé and sparkling wine.' },
  { to: '/liquor-delivery', label: 'Liquor', text: 'Whisky, vodka, rum, tequila and gin.' },
  { to: '/products?cat=Convenience', label: 'Convenience', text: 'Snacks, mixers, ice and everyday items.' },
  { to: '/grocery', label: 'Senior grocery', text: 'Grocery and pharmacy pickup for seniors.' },
];

function cityPage({ slug, city, intro, neighbourhoods, local, faqs, popular, steps, support, extraFaqs = [] }) {
  const others = CITY_LINKS.filter(l => l.to !== `/${slug}`);
  return {
    path: `/${slug}`,
    title: `Alcohol Delivery in ${city} | OSIPP Delivery`,
    description: city === 'Mississauga'
      ? 'Alcohol delivery near me in Mississauga: beer, wine and liquor at your door in about 1 hour. Delivery from $4.99, 19+ ID required. Order online now.'
      : city === 'Oakville'
        ? 'Alcohol delivery near me in Oakville: beer, wine and spirits at your door in about 1 hour. Delivery from $4.99, 19+ ID required. Call, text or WhatsApp.'
        : 'Alcohol delivery near me in Milton: beer, wine and liquor at your door in about 1 hour. From $4.99 delivery, 19+ ID required. Order online or WhatsApp.',
    h1: `Alcohol Delivery in ${city}`,
    breadcrumb: `Alcohol Delivery ${city}`,
    service: { name: `Alcohol Delivery in ${city}`, serviceType: 'Alcohol delivery', areaServed: city },
    intro: intro + ' New customers: use code OSIPPFREE for free delivery on your first order.',
    sections: [
      { h2: `Alcohol delivery near me in ${city}`, p: [
        `Looking for alcohol delivery near you in ${city}? OSIPP Delivery brings beer, wine and liquor from local stores to your door.`,
        'Order online, or call, text or WhatsApp our local team, and we handle the rest.',
      ] },
      ...(support ? [support] : []),
      { h2: 'How fast is delivery?', p: [
        `We offer same day alcohol delivery in ${city}, with your order delivered to your door. Most orders arrive in about 1 hour.`,
        `The 1 hour time applies when you order during our delivery hours, your address is in our ${city} delivery area and the items are in stock at local stores. Large orders, bad weather and busy times can take longer, and we will tell you if your order will be late.`,
        'Delivery starts at $4.99, and every order is checked for 19+ ID at the door.',
      ] },
      { h2: `What we deliver in ${city}`, cards: deliverCards },
      steps ? { h2: 'How it works', list: steps } : howItWorks,
      { h2: `Neighbourhoods we serve in ${city}`, p: [`We deliver across ${city}, including:`], list: neighbourhoods,
        links: [{ to: '/delivery-areas', label: 'See all OSIPP delivery areas' }] },
      { h2: `Delivery hours and fees in ${city}`, table: {
        head: ['Item', 'Details'],
        rows: [
          ['Delivery fee', 'From $4.99 (processing and handling shown at checkout)'],
          ['Typical delivery time', 'About 1 hour for most orders'],
          ['ID check', '19+ government photo ID at the door'],
          ['Hours', 'Mon–Thu 9:30am–8:30pm, Fri–Sat 9:30am–9:30pm, Sun 9:30am–7:30pm'],
        ] } },
      { h2: 'Why order with OSIPP', p: local },
      { h2: `Popular orders in ${city}`, p: [popular], links: [
        { to: '/products?cat=Beer', label: 'Shop beer' },
        { to: '/products?cat=Wine', label: 'Shop wine' },
        { to: '/products?cat=Whisky', label: 'Shop whisky and spirits' },
        { to: '/products?sale=true', label: 'See current deals' },
      ] },
    ],
    faqs: faqs || [...extraFaqs, ...commonFaqs(city)],
    faqTitle: `FAQs about alcohol delivery in ${city}`,
    related: [...others, ...CATEGORY_LINKS, { to: '/grocery', label: 'Grocery delivery for seniors' }, { to: '/delivery-areas', label: 'Delivery areas' }, { to: '/faq', label: 'Alcohol delivery FAQ' }],
  };
}

function categoryPage({ slug, title, description, h1, breadcrumb, serviceType, intro, sections, faqs, shopLink, guide }) {
  return {
    path: `/${slug}`, title, description, h1, breadcrumb,
    service: { name: h1, serviceType, areaServed: ['Mississauga', 'Oakville', 'Milton'] },
    intro,
    sections: [
      ...sections,
      howItWorks,
      { h2: 'Where we deliver', p: ['We deliver across Mississauga, Oakville and Milton. Most orders arrive in about 1 hour, with delivery from $4.99.'], links: CITY_LINKS },
    ],
    faqs,
    faqTitle: 'Frequently asked questions',
    shopLink,
    related: [...CITY_LINKS, shopLink, guide, ...CATEGORY_LINKS.filter(l => l.to !== `/${slug}`)].filter(Boolean),
  };
}

const seoPages = {
  'parties-events': {
    path: '/parties-events',
    title: 'Party and Event Alcohol Delivery | OSIPP Delivery',
    description: 'Party and event alcohol delivery in Mississauga, Oakville and Milton. Beer, wine and liquor for parties, weddings and bulk orders. 19+ ID required.',
    h1: 'Party and Event Alcohol Delivery',
    breadcrumb: 'Parties and Events',
    service: { name: 'Party and Event Alcohol Delivery', serviceType: 'Alcohol delivery', areaServed: ['Mississauga', 'Oakville', 'Milton'] },
    intro: 'Hosting a party, family event or celebration? OSIPP Delivery brings beer, wine, spirits, mixers and ice to your door in Mississauga, Oakville and Milton, so you can focus on your guests. ' + ID_LINE,
    sections: [
      { h2: 'Party alcohol delivery in Mississauga', p: [
        'From birthday parties to game nights, order beer, wine, spirits and party supplies like ice, mixers and snacks in one order. Most orders arrive in about 1 hour during our delivery hours.',
      ] },
      { h2: 'Event alcohol delivery across the GTA', p: [
        'We deliver to homes, offices and event spaces across Mississauga, Oakville and Milton. For office parties and community events, tell us the date, time and address and we will plan the delivery with you.',
      ], links: [{ to: '/delivery-areas', label: 'See our delivery areas' }] },
      { h2: 'Wedding alcohol delivery', p: [
        'Planning a wedding or engagement party? Call, text or WhatsApp us with your guest count, drinks list and date, and our team will tell you what we can deliver and when.',
      ] },
      { h2: 'Bulk alcohol delivery in the GTA', p: [
        'Need several cases of beer or a large wine and spirits order? Contact us before your event so we can check stock at local stores and confirm the delivery time and cost with you.',
      ] },
      { h2: 'How to order for a party or event', list: [
        'Shop online for smaller orders, or call, text or WhatsApp 905-462-2160 for large and event orders.',
        'Tell us the date, time, address and what you need.',
        'We confirm the order, the delivery time and the total before delivery.',
        'Show valid 19+ government photo ID when the order arrives.',
      ] },
    ],
    faqs: [
      { q: 'Do you deliver alcohol for parties and events?', a: 'Yes. We deliver beer, wine, spirits, mixers and ice for parties and events across Mississauga, Oakville and Milton.' },
      { q: 'Can I place a large or bulk order?', a: 'Yes. For large orders, call, text or WhatsApp us ahead of time so we can confirm stock, timing and cost before your event.' },
      { q: 'Do you deliver for weddings?', a: 'Contact us with your date, guest count and drinks list, and our team will confirm what we can deliver for your wedding.' },
      { q: 'Do I need ID for event deliveries?', a: 'Yes. The person receiving the order must be 19 or older and show valid government photo ID. We do not leave alcohol unattended.' },
    ],
    faqTitle: 'Party and event delivery questions',
    related: [...CITY_LINKS, ...CATEGORY_LINKS, { to: '/bars-restaurants', label: 'Bars & restaurants' }, { to: '/faq', label: 'Alcohol delivery FAQ' }],
  },

  'alcohol-delivery-mississauga': cityPage({
    slug: 'alcohol-delivery-mississauga',
    city: 'Mississauga',
    intro: 'OSIPP Delivery offers alcohol delivery in Mississauga, bringing beer, wine, spirits and convenience items to homes, condos and offices across the city. Order online, call or WhatsApp us, and most orders arrive in about 1 hour. Delivery starts at $4.99, with processing and handling shown at checkout. We are a local Mississauga team, so you always reach a real person when you call or message. Whether it is a game night in Meadowvale, a dinner in Port Credit or a last-minute top-up near Square One, we bring it to your door. ' + ID_LINE,
    neighbourhoods: ['Port Credit', 'Streetsville', 'Meadowvale', 'Erin Mills', 'Square One / City Centre', 'Malton', 'Cooksville', 'Churchill Meadows'],
    local: [
      'We started in Mississauga, so this is our busiest delivery area. Our drivers know the condo buildings around City Centre, the residential streets in Erin Mills and Churchill Meadows, and the quickest routes to Port Credit and Streetsville.',
      'You can order from three store types in one order: beer, wine and spirits, plus convenience items like mixers, snacks and ice. Every order is checked at the door for 19+ ID, and we never leave alcohol unattended.',
    ],
    support: { h2: 'Liquor, beer and wine delivery in Mississauga', p: [
      'Along with mixed orders, we handle liquor delivery in Mississauga for whisky, vodka, rum, tequila and gin, beer delivery for cases, tall cans and craft beer, and wine delivery in Mississauga for red, white, rosé and sparkling wine.',
    ], links: CATEGORY_LINKS },
    extraFaqs: [{ q: 'Do you deliver liquor, beer and wine in Mississauga?', a: 'Yes. You can order liquor, beer and wine in one order anywhere in Mississauga, with delivery from $4.99. 19+ ID is required at the door.' }],
    popular: 'Mississauga customers most often order 24-packs of lager for game nights, red and white wine for dinners, Canadian whisky and vodka for parties, and mixers and ice to go with them.',
  }),
  'alcohol-delivery-oakville': cityPage({
    slug: 'alcohol-delivery-oakville',
    city: 'Oakville',
    intro: 'Need beer, wine or spirits in Oakville without the trip to the store? OSIPP Delivery offers alcohol delivery in Oakville and brings your order to your door in about 1 hour across Oakville, from Bronte Harbour to Joshua Creek. Delivery starts at $4.99, with processing and handling shown at checkout. Order online in a few taps, or call, text or WhatsApp our local team if you want help choosing a wine for dinner or a bottle for a gift. ' + ID_LINE,
    neighbourhoods: ['Bronte', 'Glen Abbey', 'Downtown Oakville', 'Joshua Creek', 'River Oaks', 'West Oak Trails', 'Uptown Core'],
    local: [
      'Oakville orders lean towards wine and premium spirits, so we keep a good range of reds, whites, sparkling wine and aged whisky. If you are hosting near the lake or sending a bottle to a friend in Glen Abbey, we can help you choose.',
      'Our drivers cover Oakville from the QEW corridor to the north end, and you can reach us by phone or WhatsApp at any point to check on your order. Every delivery includes a 19+ ID check at the door.',
    ],
    support: { h2: 'Liquor delivery in Oakville', p: [
      'Our liquor delivery in Oakville covers whisky, single malt, vodka, gin, rum and tequila, along with wine and beer. Order a single bottle or a mix for a dinner party, and we bring it to your door.',
    ], links: [{ to: '/liquor-delivery', label: 'Liquor and spirits delivery' }] },
    extraFaqs: [{ q: 'Do you offer liquor delivery in Oakville?', a: 'Yes. We deliver spirits such as whisky, vodka, gin, rum and tequila across Oakville, together with wine and beer if you need them. 19+ ID is required at the door.' }],
    steps: ['Whether you are in Bronte, Old Oakville or Glen Abbey, pick your order online or call, text or WhatsApp us.', STEP_ID],
    popular: 'In Oakville, popular orders include sparkling wine for celebrations, mixed cases of red and white wine, single malt and Canadian whisky, craft beer and premium tequila for weekend gatherings.',
  }),
  'alcohol-delivery-milton': cityPage({
    slug: 'alcohol-delivery-milton',
    city: 'Milton',
    intro: 'OSIPP Delivery offers alcohol delivery in Milton, with fast beer, wine and liquor delivery to your door. Milton is growing fast, and many neighbourhoods are a long drive from the nearest store, so we make it simple: order online or by phone, and most orders arrive in about 1 hour. Delivery starts at $4.99, with processing and handling shown at checkout. Talk to a real local team by phone or WhatsApp whenever you need help. ' + ID_LINE,
    neighbourhoods: ['Old Milton', 'Timberlea', 'Hawthorne Village', 'Willmott', 'Ford', 'Dempsey', 'Beaty'],
    local: [
      'Many Milton families live in newer subdivisions like Willmott, Ford and Hawthorne Village. A delivery saves the drive and the wait at the checkout, especially on busy weekends and for backyard barbecues.',
      'We bring beer, wine, spirits and convenience items together in one order, and our drivers check 19+ ID at every door. If you have a question before ordering, call or WhatsApp us and a local team member will answer.',
    ],
    steps: [STEP_CHOOSE, STEP_ID],
    support: { h2: 'Beer delivery in Milton', p: [
      'Beer delivery in Milton is one of our most popular services: 24 and 30-packs, tall cans, imports and Ontario craft beer, with ice and mixers in the same order.',
    ], links: [{ to: '/beer-delivery', label: 'Beer delivery' }] },
    extraFaqs: [{ q: 'Do you offer beer delivery in Milton?', a: 'Yes. We deliver beer across Milton, from single cases to larger party orders, with delivery from $4.99. 19+ ID is required at the door.' }],
    popular: 'Milton orders are often family and backyard favourites: 24-packs and 30-packs of beer, coolers and seltzers, boxed and bottled wine, plus rum and vodka with mixers and ice.',
  }),

  'beer-delivery': categoryPage({
    slug: 'beer-delivery',
    title: 'Beer Delivery Mississauga, Oakville & Milton | OSIPP',
    description: 'Cold beer delivered fast: cases, tall cans and craft beer to Mississauga, Oakville and Milton. From $4.99 delivery, 19+ ID required. Order online now.',
    h1: 'Beer Delivery in Mississauga, Oakville and Milton',
    breadcrumb: 'Beer Delivery',
    serviceType: 'Beer delivery',
    intro: 'Get beer delivered to your door in Mississauga, Oakville and Milton in about 1 hour. From 6-packs and tall cans to 24 and 30-packs, imports and Ontario craft beer, OSIPP Delivery brings your favourites straight to you. Delivery starts at $4.99. ' + ID_LINE,
    sections: [
      { h2: 'Beer we deliver', list: [
        'Canadian lagers and domestic favourites in 6, 12, 24 and 30-packs',
        'Imported beer from Mexico, Europe and beyond',
        'Ontario craft beer, IPAs, pale ales and stouts',
        'Tall cans, singles and party-size cases',
        'Light beer, non-alcoholic beer, ciders and seltzers',
      ] },
      { h2: 'Beer for every occasion', p: [
        'Planning a game night, barbecue or birthday? Order a mix of lagers and craft beer in one delivery, add ice, mixers and snacks from our convenience range, and skip the store line.',
        'Not sure what to pick? Read our beer guide for styles and food pairings, or message us on WhatsApp and our team will suggest something.',
      ] },
    ],
    faqs: [
      { q: 'How fast is beer delivery?', a: 'Most beer orders arrive in about 1 hour in Mississauga, Oakville and Milton, depending on your address and the time of day.' },
      { q: 'Can I order a 24-pack or 30-pack?', a: 'Yes. Case sizes depend on what is in stock; you can see current options on our Shop page.' },
      { q: 'Do you deliver craft beer?', a: 'Yes. We carry a range of Ontario craft beer and imports alongside domestic favourites.' },
      { q: 'Do I need ID for beer delivery?', a: 'Yes. The person receiving the order must be 19 or older and show valid government photo ID.' },
      { q: 'How much is beer delivery?', a: 'Delivery starts at $4.99. Processing and handling charges are shown at checkout.' },
    ],
    shopLink: { to: '/products?cat=Beer', label: 'Shop all beer' },
    guide: { to: '/learn/beer', label: 'Beer guide: styles and pairings' },
  }),
  'wine-delivery': categoryPage({
    slug: 'wine-delivery',
    title: 'Wine Delivery Mississauga & Oakville | OSIPP Delivery',
    description: 'Red, white, rosé and sparkling wine delivered in about 1 hour across Mississauga, Oakville and Milton. Perfect for dinners and gifts. 19+ ID required.',
    h1: 'Wine Delivery in Mississauga, Oakville and Milton',
    breadcrumb: 'Wine Delivery',
    serviceType: 'Wine delivery',
    intro: 'Order red, white, rosé and sparkling wine for delivery in Mississauga, Oakville and Milton. Whether you need a bottle for dinner tonight, a few for a party or a gift for a host, OSIPP Delivery brings it to your door in about 1 hour. Delivery starts at $4.99. ' + ID_LINE,
    sections: [
      { h2: 'Wine we deliver', list: [
        'Red wine: Cabernet Sauvignon, Merlot, Malbec, Pinot Noir and blends',
        'White wine: Chardonnay, Sauvignon Blanc, Pinot Grigio and Riesling',
        'Rosé and sparkling wine, including Prosecco and Champagne',
        'Ontario VQA wines and international favourites',
      ] },
      { h2: 'Wine for dinners and gifts', p: [
        'Hosting dinner? Pair a bold red with steak or a crisp white with fish or chicken. Celebrating? Sparkling wine is always a safe choice.',
        'For a gift, add a bottle to a flower or gift basket through our Gifts page, and we will deliver it together.',
      ], links: [{ to: '/gifts', label: 'Gift and flower delivery' }] },
    ],
    faqs: [
      { q: 'How fast is wine delivery?', a: 'Most wine orders arrive in about 1 hour across Mississauga, Oakville and Milton.' },
      { q: 'Do you deliver sparkling wine and Champagne?', a: 'Yes. Prosecco, sparkling wine and Champagne are available, depending on current stock.' },
      { q: 'Can I send wine as a gift?', a: 'Yes. The person receiving the wine must be 19 or older and show valid photo ID. You can also add wine to a gift order through our Gifts page.' },
      { q: 'Do I need ID for wine delivery?', a: 'Yes. Valid 19+ government photo ID is required at delivery.' },
      { q: 'How much is wine delivery?', a: 'Delivery starts at $4.99. Processing and handling charges are shown at checkout.' },
    ],
    shopLink: { to: '/products?cat=Wine', label: 'Shop all wine' },
    guide: { to: '/learn/alcohol-comparison', label: 'Beer, wine and spirits compared' },
  }),
  'liquor-delivery': categoryPage({
    slug: 'liquor-delivery',
    title: 'Liquor Delivery Mississauga | Whisky, Vodka, Rum | OSIPP',
    description: 'Whisky, vodka, rum, tequila and gin delivered to your door in Mississauga, Oakville and Milton. About 1 hour, from $4.99, 19+ ID at delivery.',
    h1: 'Liquor and Spirits Delivery',
    breadcrumb: 'Liquor Delivery',
    serviceType: 'Liquor delivery',
    intro: 'OSIPP Delivery brings whisky, vodka, rum, tequila, gin and liqueurs to your door in Mississauga, Oakville and Milton. Most orders arrive in about 1 hour, and delivery starts at $4.99. Add mixers, ice and snacks to the same order. ' + ID_LINE,
    sections: [
      { h2: 'Spirits we deliver', list: [
        'Whisky: Canadian whisky, Scotch, bourbon and Irish whiskey',
        'Vodka: classic and flavoured',
        'Rum: white, golden, dark and spiced',
        'Tequila and mezcal: blanco, reposado and añejo',
        'Gin, cognac, brandy and liqueurs',
      ] },
      { h2: 'Mixers and cocktail supplies', p: [
        'Planning cocktails? Add tonic, soda, juice, ice and snacks from our convenience range to the same delivery. Our cocktails guide has easy recipes for parties and quiet nights in.',
      ], links: [{ to: '/learn/cocktails', label: 'Easy cocktail recipes' }, { to: '/learn/vodka', label: 'Vodka guide' }, { to: '/learn/tequila', label: 'Tequila guide' }] },
    ],
    faqs: [
      { q: 'How fast is liquor delivery?', a: 'Most liquor orders arrive in about 1 hour across Mississauga, Oakville and Milton.' },
      { q: 'What spirits can I order?', a: 'Whisky, vodka, rum, tequila, gin, cognac and liqueurs, depending on current stock. See our Shop page for what is available now.' },
      { q: 'Can I add mixers and ice?', a: 'Yes. Convenience items like mixers, ice and snacks can be added to the same order.' },
      { q: 'Do I need ID for liquor delivery?', a: 'Yes. The person receiving the order must be 19 or older and show valid government photo ID.' },
      { q: 'How much is liquor delivery?', a: 'Delivery starts at $4.99. Processing and handling charges are shown at checkout.' },
    ],
    shopLink: { to: '/products?cat=Whisky', label: 'Shop whisky and spirits' },
    guide: { to: '/learn/canadian-whisky', label: 'Canadian whisky guide' },
  }),

  faq: {
    path: '/faq',
    title: 'Alcohol Delivery FAQ: ID, Hours & Fees | OSIPP',
    description: 'Answers about alcohol delivery in Ontario with OSIPP: ID rules, delivery hours, fees, areas, payment and what happens if no one 19+ is home.',
    h1: 'Alcohol Delivery Questions and Answers',
    breadcrumb: 'FAQ',
    intro: 'Everything you need to know before you order beer, wine, spirits or groceries from OSIPP Delivery in Mississauga, Oakville and Milton. Cannot find your answer? Call or text 905-462-2160, or message us on WhatsApp.',
    sections: [],
    faqTitle: 'Common questions',
    faqs: [
      { q: 'Do you offer alcohol delivery near me?', a: 'Yes. OSIPP Delivery brings beer, wine and liquor to your door across Mississauga, Oakville and Milton. Most orders arrive in about 1 hour.' },
      { q: 'Do I need ID for alcohol delivery in Ontario?', a: 'Yes. The person receiving an alcohol order must be 19 or older and show valid government photo ID, such as a driver\'s licence, passport or Ontario Photo Card.' },
      { q: 'What happens if no one 19+ is home?', a: 'We cannot leave alcohol at the door or with anyone under 19 or who appears intoxicated. If no one can show valid ID, the order is returned. Call us to rebook.' },
      { q: 'How fast is delivery?', a: 'Most orders arrive in about 1 hour, depending on your address, traffic and the time of day.' },
      { q: 'How much is the delivery fee?', a: 'Delivery starts at $4.99. Processing and handling charges are shown at checkout before you pay. Gift deliveries have their own fee, shown on the Gifts page.' },
      { q: 'What are your delivery hours?', a: 'We deliver Monday to Thursday 9:30 AM to 8:30 PM, Friday and Saturday 9:30 AM to 9:30 PM, and Sunday 9:30 AM to 7:30 PM. You can also call or text 905-462-2160.' },
      { q: 'Which areas do you deliver to?', a: 'We deliver across Mississauga, Oakville and Milton. See the Delivery Areas page for neighbourhoods.' },
      { q: 'How can I pay?', a: 'You can pay online at checkout. Ask our team by phone or WhatsApp about other payment options for your order.' },
      { q: 'Can I order beer, wine and groceries in one order?', a: 'Yes. Beer, wine, spirits and convenience items can go in one order. Senior grocery and pharmacy pickups are booked through our Grocery page.' },
    ],
    related: [...CITY_LINKS, ...CATEGORY_LINKS, { to: '/delivery-areas', label: 'Delivery areas' }, { to: '/contact', label: 'Contact OSIPP Delivery' }],
  },

  'delivery-areas': {
    path: '/delivery-areas',
    title: 'Delivery Areas: Mississauga, Oakville & Milton | OSIPP',
    description: 'See every neighbourhood OSIPP delivers to in Mississauga, Oakville and Milton, with delivery fees and typical delivery times. Check your address.',
    h1: 'Our Delivery Areas',
    breadcrumb: 'Delivery Areas',
    intro: 'OSIPP Delivery brings beer, wine, spirits, convenience items, groceries and gifts to Mississauga, Oakville and Milton. Most orders arrive in about 1 hour, and delivery starts at $4.99. Not sure if we reach your street? Call or text 905-462-2160 or message us on WhatsApp.',
    sections: [
      { h2: 'Mississauga', p: ['Port Credit, Streetsville, Meadowvale, Erin Mills, Square One / City Centre, Malton, Cooksville and Churchill Meadows.'], links: [{ to: '/alcohol-delivery-mississauga', label: 'Alcohol Delivery Mississauga' }] },
      { h2: 'Oakville', p: ['Bronte, Glen Abbey, Downtown Oakville, Joshua Creek, River Oaks, West Oak Trails and Uptown Core.'], links: [{ to: '/alcohol-delivery-oakville', label: 'Alcohol Delivery Oakville' }] },
      { h2: 'Milton', p: ['Old Milton, Timberlea, Hawthorne Village, Willmott, Ford, Dempsey and Beaty.'], links: [{ to: '/alcohol-delivery-milton', label: 'Alcohol Delivery Milton' }] },
      { h2: 'Delivery fees and times', table: {
        head: ['City', 'Delivery fee', 'Typical time'],
        rows: [
          ['Mississauga', 'From $4.99', 'About 1 hour'],
          ['Oakville', 'From $4.99', 'About 1 hour'],
          ['Milton', 'From $4.99', 'About 1 hour'],
        ] }, p: ['Processing and handling charges are shown at checkout. ' + ID_LINE] },
    ],
    faqs: [
      { q: 'Do you deliver outside Mississauga, Oakville and Milton?', a: 'Our regular service area is Mississauga, Oakville and Milton. Call or WhatsApp us to ask about nearby addresses.' },
      { q: 'Is the delivery fee the same in every city?', a: 'Delivery starts at $4.99 in all three cities. Processing and handling charges are shown at checkout.' },
      { q: 'How long does delivery take?', a: 'Most orders arrive in about 1 hour, depending on your address and the time of day.' },
      { q: 'Do you deliver groceries for seniors in all three cities?', a: 'Yes. Senior grocery and pharmacy pickup is available in Mississauga, Oakville and Milton through our Grocery page.' },
    ],
    faqTitle: 'Delivery area questions',
    related: [...CITY_LINKS, ...CATEGORY_LINKS, { to: '/grocery', label: 'Grocery delivery for seniors' }, { to: '/faq', label: 'Alcohol delivery FAQ' }],
  },
};

export const footerSeoLinks = [
  ...CITY_LINKS, ...CATEGORY_LINKS,
  { to: '/grocery', label: 'Grocery delivery for seniors' },
  { to: '/gifts', label: 'Gift delivery' },
  { to: '/parties-events', label: 'Party and event delivery' },
  { to: '/bars-restaurants', label: 'Bars & restaurants' },
  { to: '/faq', label: 'FAQ' },
  { to: '/delivery-areas', label: 'Delivery areas' },
];

export default seoPages;
