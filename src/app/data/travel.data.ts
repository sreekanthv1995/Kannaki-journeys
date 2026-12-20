// Images: put files in src/assets/images/ with these names (see README).
// If an image is missing, the green gradient fallback is shown.

export interface Destination {
  name: string;
  tag: string;
  image: string;
  description: string;
  bestTime: string;
  gradient: string;
}

export interface TravelPackage {
  title: string;
  days: string;
  price: string;
  image: string;
  gradient: string;
  route: string;
  highlights: string[];
  featured?: boolean;
}

export const DESTINATIONS: Destination[] = [
  { name: 'Munnar', tag: 'Hills & Tea Gardens', image: 'munnar.jpg',
    description: 'Endless rolling tea estates, misty mornings and cool mountain air.',
    bestTime: 'Sep - Mar', gradient: 'linear-gradient(135deg,#1b5e20,#81c784)' },
  { name: 'Alappuzha', tag: 'Backwaters & Houseboats', image: 'alleppey.jpg',
    description: 'Cruise calm green canals on a traditional kettuvallam houseboat.',
    bestTime: 'Oct - Feb', gradient: 'linear-gradient(135deg,#00695c,#80cbc4)' },
  { name: 'Thekkady', tag: 'Wildlife & Spices', image: 'thekkady.jpg',
    description: 'Periyar Wildlife Sanctuary, boat safaris and fragrant spice plantations.',
    bestTime: 'Oct - Apr', gradient: 'linear-gradient(135deg,#33691e,#aed581)' },
  { name: 'Wayanad', tag: 'Forests & Waterfalls', image: 'wayanad.jpg',
    description: 'Dense forests, caves, trekking trails and hidden waterfalls.',
    bestTime: 'Oct - May', gradient: 'linear-gradient(135deg,#2e7d32,#a5d6a7)' },
  { name: 'Kovalam', tag: 'Beaches', image: 'kovalam.jpg',
    description: 'Crescent beaches, lighthouse views and coconut palm shores.',
    bestTime: 'Nov - Mar', gradient: 'linear-gradient(135deg,#00796b,#4db6ac)' },
  { name: 'Varkala', tag: 'Cliff Beach', image: 'varkala.jpg',
    description: 'Red cliffs above the Arabian Sea with cafes and sunset points.',
    bestTime: 'Nov - Mar', gradient: 'linear-gradient(135deg,#2e7d32,#c5e1a5)' },
  { name: 'Kochi', tag: 'Heritage & Culture', image: 'kochi.jpg',
    description: 'Chinese fishing nets, Fort Kochi streets, Kathakali and spice markets.',
    bestTime: 'Oct - Mar', gradient: 'linear-gradient(135deg,#1b5e20,#66bb6a)' },
  { name: 'Athirappilly', tag: 'Waterfalls', image: 'athirappilly.jpg',
    description: "The 'Niagara of India' surrounded by lush rainforest.",
    bestTime: 'Jun - Dec', gradient: 'linear-gradient(135deg,#388e3c,#a5d6a7)' }
];


export const FEATURES = [
  { icon: '💰', title: 'Fair Pricing', text: 'Clear prices with no hidden charges.' },
  { icon: '📞', title: '24/7 Support', text: 'Reach us on WhatsApp anytime during your trip.' },
  { icon: '🛠️', title: 'Custom Plans', text: 'Family, honeymoon, group or solo - we tailor it.' }
];
