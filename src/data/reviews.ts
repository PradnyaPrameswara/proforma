export type Review = {
  slug: string;
  author: string;
  quote: string;
  /** Shown on the home page. */
  featured?: true;
};

export const reviews: Review[] = [
  {
    slug: 'brendan',
    author: 'Brendan',
    quote:
      'Highly recommend for anyone seeking truly unique and contemporary architectural solutions. They push boundaries.',
    featured: true,
  },
  {
    slug: 'daniel-r',
    author: 'Daniel R.',
    quote:
      'The office they designed for us has significantly boosted employee morale and productivity. It’s a joy to work there.',
    featured: true,
  },
  {
    slug: 'liana-m',
    author: 'Liana M.',
    quote:
      'They turned our abstract ideas into a tangible, beautiful reality. A truly exceptional architectural practice.',
    featured: true,
  },
  {
    slug: 'danie',
    author: 'Danie, 22 years',
    quote:
      'Absolutely blown away by the innovative design and meticulous attention to detail. Our new office space is a masterpiece.',
    featured: true,
  },
  {
    slug: 'john',
    author: 'John, 28 years',
    quote:
      'They truly redefined what’s possible in modern living. Every aspect of our home feels intentionally crafted and incredibly functional.',
    featured: true,
  },
  {
    slug: 'michele',
    author: 'Michele, 31 years',
    quote:
      'Working with them was a seamless experience from concept to completion. Their vision for sustainable design is truly inspiring.',
    featured: true,
  },
  {
    slug: 'm-white',
    author: 'M. White',
    quote:
      'The team delivered a breathtaking commercial building that perfectly encapsulates our brand’s forward-thinking ethos.',
  },
  {
    slug: 'emma-b',
    author: 'Emma B., 35 years',
    quote:
      'The entire process, from selecting furniture to decorating the interior…',
  },
  {
    slug: 'daniel-harris',
    author: 'Daniel Harris',
    quote:
      'Their approach to urban planning is revolutionary. The new public space they designed has transformed our community.',
  },
  {
    slug: 'chris-taylor',
    author: 'Chris Taylor',
    quote:
      'I never thought our historic property could be so beautifully modernized while retaining its charm. They’re geniuses.',
    featured: true,
  },
  {
    slug: 'david-lee',
    author: 'David Lee, 36 years',
    quote:
      'We are thrilled with the result and sincerely appreciate the entire team. If you’re looking for a reliable partner to create coziness in your home, I unequivocally recommend turning to this company.',
  },
  {
    slug: 'sarah-wilson',
    author: 'Sarah Wilson, 41 years',
    quote:
      'We are thrilled with the result and sincerely appreciate the entire team. If you’re looking for a reliable partner to create coziness in your home…',
  },
  {
    slug: 'michael-brown',
    author: 'Michael Brown, 31 years',
    quote:
      'The way they integrated smart home technology into the design was brilliant. Our apartment is now truly future-proof.',
    featured: true,
  },
  {
    slug: 'emily-johnson',
    author: 'Emily Johnson, 28 years',
    quote:
      'From the initial sketches to the final touches, their professionalism and artistic flair were consistently exceptional.',
  },
  {
    slug: 'daniel-w',
    author: 'Daniel W., 24 years',
    quote:
      'We are confident it was the best decision for our home and look forward to the opportunity to use their services again.',
  },
  {
    slug: 'emma-y',
    author: 'Emma Y., 31 years',
    quote:
      'The entire process, from selecting furniture to decorating the interior, was incredibly smooth and enjoyable. The collections presented by the company epitomize style, quality…',
  },
];
