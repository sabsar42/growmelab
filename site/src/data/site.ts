// Single source for site-wide facts. Keep in sync with CLAUDE.md. Do not invent details here.
export const site = {
  name: 'Growmelab',
  url: 'https://growmelab.com',
  email: 'tazkir@growmelab.com',
  whatsappDisplay: '+44 7441 345397',
  whatsapp:
    'https://wa.me/447441345397?text=Hi%20Growmelab%2C%20I%27d%20like%20a%20free%20mockup%20for%20my%20business.',
  founded: 2021,
  reach: 'We work remotely with businesses in the UK, US and Australia.',
  market: 'United Kingdom',
  facebook: 'https://facebook.com/growmelab',
  instagram: 'https://instagram.com/growmelab',
  behance: 'https://www.behance.net/growmelab',
  dribbble: 'https://dribbble.com/growmelab',
  cta: { label: 'Get Free Mockup', href: '/contact/' },
};

export const nav = [
  { label: 'Social Media', href: '/social-media-marketing/' },
  { label: 'Restaurants', href: '/restaurants/' },
  { label: 'Halal', href: '/halal-marketing/' },
  { label: 'Design', href: '/website-design/' },
  { label: 'Work', href: '/work/' },
  { label: 'About', href: '/about/' },
];

export const services = [
  {
    id: 'social',
    eyebrow: 'Social media',
    title: 'Your feed, planned and posted for you.',
    href: '/social-media-marketing/',
    text: 'A monthly rhythm of designed posts, captions and publishing, so your page stays active without you having to think about it.',
    items: [
      'Monthly content strategy',
      'Social media post designs',
      'Captions',
      'Short-form video where applicable',
      'Facebook, Instagram and TikTok publishing',
      'Meta Ads setup and management',
      'Client approval workflow',
    ],
  },
  {
    id: 'design',
    eyebrow: 'UI/UX and web',
    title: 'Websites and screens that earn trust.',
    href: '/website-design/',
    text: 'Clear, considered design for the places customers land: your website, landing pages, product pages and apps.',
    items: [
      'Website design',
      'Landing pages',
      'Shopify product page design',
      'App screen design',
      'Digital experiences',
    ],
  },
];

export const industries = [
  {
    title: 'Restaurants and takeaways',
    href: '/restaurants/',
    text: 'Offers, menu moments and food-first posts that bring people through the door.',
  },
  {
    title: 'Salons, shops and trades',
    href: '/social-media-marketing/',
    text: 'Consistent local presence, from bookings to new arrivals, handled for you.',
  },
  {
    title: 'Halal brands',
    href: '/halal-marketing/',
    text: 'Creative for brands who want a partner that shares their values.',
  },
  {
    title: 'Muslim charities',
    href: '/halal-marketing/',
    text: 'Appeals and campaigns told with care, clarity and respect.',
  },
];

export const process = [
  { n: '01', title: 'Tell us about your business', text: 'Share a few details through the form or WhatsApp.' },
  { n: '02', title: 'Receive a free mockup', text: 'We design a free mockup for you within 48 hours.' },
  { n: '03', title: 'Choose a suitable plan', text: 'Pick the plan that fits. After a free 15-minute call, we offer a 14-day free trial of Starter or Growth.' },
  { n: '04', title: 'We plan, design and publish', text: 'Every post is approved by you before it goes live.' },
];

export const differentiators = [
  { title: 'Halal-only, by choice', text: 'We only take on work we can stand behind.' },
  { title: 'You approve every post', text: 'Nothing is published until you say yes.' },
  { title: 'Consistent, every month', text: 'A steady content plan instead of posting when there is time.' },
  { title: 'Creative support', text: 'Design and ideas from people who care how it looks.' },
  { title: 'Simple communication', text: 'Plain answers, on WhatsApp or email.' },
  { title: 'Less work for you', text: 'We plan, design and post. You run the business.' },
];

export const wontDo = [
  'Alcohol and beer',
  'Gambling',
  'Interest-based finance',
  'Adult or dating content',
  'Tobacco or vape',
  'Pork products',
];

// Team, as supplied by the client. `photo` is a file name in src/assets/team/ (none yet for Tazkir).
export const team = [
  {
    name: 'Tazkir',
    role: 'Co-founder, Client Partnerships and Operations',
    text: 'Your first contact: onboarding, monthly planning, accounts and client care.',
    photo: 'tazkir',
  },
  {
    name: 'Obayedul Islam',
    role: 'Co-founder, Design Lead',
    text: 'Leads design across social posts, brand visuals and UI/UX.',
    photo: 'obayedul',
  },
  {
    name: 'Efat Khan',
    role: 'Co-founder, Design and Growth',
    text: 'Social and UI/UX design. Shapes first concepts for new clients.',
    photo: 'efat',
  },
] as const;

// Placeholders only. Replace with real, verified testimonials supplied by the client.
export const testimonials = [
  { quote: 'A real client quote will appear here once supplied.', name: 'Client name', role: 'Business, location', placeholder: true },
  { quote: 'A real client quote will appear here once supplied.', name: 'Client name', role: 'Business, location', placeholder: true },
];
