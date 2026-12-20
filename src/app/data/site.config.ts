export const SITE = {
  name: 'Kannaki Journeys',
  tagline: "Every destination has a story-let's find yours",
  whatsapp: '919809483298',
  phoneDisplay: '+91 98094 83298',
  email: 'Kannakijourneys@gmail.com',
  instagram: 'https://www.instagram.com/kannakijourneys?evlk=MTJ5azQzNXNoaDNwaA==',
  facebook: 'https://www.facebook.com/share/1FM8c1yLMM/',
  youtube: 'https://www.youtube.com',
  address: 'Nettayam, Thiruvananthapuram, Kerala 695013',
  hours: 'Mon - Sat: 9:00 AM - 9:00 PM'
};

export function whatsappLink(message = 'Hi! I would like to know about Kannaki Journeys.'): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}
