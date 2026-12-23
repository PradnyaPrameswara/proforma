export type NavLink = { label: string; href: string };

export const site = {
  name: 'ProForma',
  description:
    'ProForma is an architecture and interior design studio. Explore our services, projects and team.',
};

export const developer = {
  name: 'Anak Agung Gede Pradnya Prameswara',
  github: 'https://github.com/PradnyaPrameswara',
  linkedin: 'https://www.linkedin.com/in/pradnyaprameswara/',
};

export const navLinks: NavLink[] = [
  { label: 'About', href: '/about-us' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
];

export const legalLinks: NavLink[] = [
  { label: 'Privacy policy', href: '/privacy-policy' },
  { label: 'Licenses', href: '/licenses' },
];

type Contact = { address: string[]; phone: string; email: string };

/**
 * Real details only. Anything left empty is hidden across the site, including
 * the footer and the privacy policy. See LAUNCH_CHECKLIST.md.
 */
export const contact: Contact = {
  /** One entry per printed line. */
  address: [],
  /** International format, for example '+62 812 3456 7890'. */
  phone: '',
  email: '',
};

export const telHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`;

export const hero = {
  title: 'Elevate your living',
  body: 'We understand that every home is unique. Our team of experts is ready to help you choose the perfect solutions to suit your taste and needs.',
};

export const services = {
  title: 'Our services',
  body: 'Our services are focused on creating spaces that are both visually stunning and highly functional. We work closely with clients to tailor every detail to their needs, ensuring that every environment feels personal, comfortable, and efficient.',
};

export const advantages = {
  title: 'Elevate your living start decorating!',
  body: 'Find inspiration for every corner of your home, from cozy bedrooms to chic living spaces, with our thoughtfully curated collections.',
  items: [
    {
      title: 'Expert guidance',
      body: 'Benefit from the expertise of our dedicated team, offering personalized advice and tailored solutions to bring your design vision to life.',
    },
    {
      title: 'Contemporary style',
      body: 'Stay on trend with our curated collection of stylish and modern home accessories, furniture, and decor pieces.',
    },
    {
      title: 'Unmatched customer service',
      body: 'Experience unparalleled customer service, ensuring a smooth and enjoyable journey from selection to delivery.',
    },
    {
      title: 'Strategic innovation',
      body: 'Benefit from our forward-thinking approach that integrates cutting-edge technologies and sustainable practices, ensuring your project is not only aesthetically striking but also future-proof and environmentally responsible.',
    },
  ],
};

export const principles = [
  {
    title: 'Our rule: quality and style',
    lead: 'We take pride in curating a diverse collection of home furnishings and decor that embody quality aesthetics.',
    body: "Whether you're looking for the perfect sofa to unwind after a long day or unique decor pieces to add a personal touch, our selection is designed to meet the highest standards of style and durability.",
  },
  {
    title: 'Personalized solutions for every home',
    lead: 'Understanding that each home is unique',
    body: "Our team of experts is committed to offering personalized solutions tailored to your preferences. From design consultations to product recommendations, we're here to guide you in creating a home that reflects your taste and meets your needs.",
  },
  {
    title: 'Convenience meets exceptional service',
    lead: 'We value your time and convenience.',
    body: "That's why we offer seamless online shopping experiences, swift delivery services, and flexible payment options. Our commitment to customer satisfaction extends beyond the purchase: we're here to ensure your ongoing delight with our products.",
  },
];

/** What visitors should prepare before they get in touch. */
export const brief = [
  { title: 'The space', body: 'Where it is, how big it is, and what it is used for now. Rough measurements are enough.' },
  { title: 'The goal', body: 'What should change, and what has to stay. One or two sentences help more than a long list.' },
  { title: 'Photos and plans', body: 'A photo from each corner of the room, and a floor plan if you have one.' },
  { title: 'Budget and timing', body: 'The range you have in mind, and any date the work has to fit around.' },
];

export const about = {
  title: 'About us',
  body: 'We understand that your home is your sanctuary. Our mission is to assist you in creating a space that not only reflects your unique style but also enhances your lifestyle.',
  help: [
    {
      title: 'Expert design consultations',
      body: 'Our experienced team of interior designers is here to guide you through the creative process. From selecting the perfect color palette to optimizing spatial layouts, we offer personalized consultations to ensure your vision comes to life.',
    },
    {
      title: 'Customization for uniqueness',
      body: 'Make your home truly yours with our customization options. Whether it’s personalized furniture or bespoke decor, we provide opportunities to add unique touches that reflect your personality and lifestyle.',
    },
    {
      title: 'Quality assurance',
      body: 'We take pride in delivering products of the highest quality. Our commitment to craftsmanship ensures that every piece you bring into your home meets our stringent standards, promising longevity and enduring style.',
    },
  ],
};

export const projectCta = {
  title: 'Got a project? Let’s talk!',
  body: 'Tell us about the space and what you want from it.',
};

export const newsletter = {
  title: 'News by email',
  body: 'We value your privacy and promise to send you only the most important and interesting information.',
};
