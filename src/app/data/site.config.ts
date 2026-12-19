export const SITE = {
  name: 'Kannaki Journeys',
  tagline: "Discover God's Own Country",
  whatsapp: '917736331483',
  phoneDisplay: '+91 98765 43210',
  email: 'hello@keralatrails.example',
  instagram: 'https://www.instagram.com/your_instagram_handle',
  facebook: 'https://www.facebook.com/your_page',
  youtube: 'https://www.youtube.com/@your_channel',
  address: 'MG Road, Kochi, Kerala 682016',
  hours: 'Mon - Sat: 9:00 AM - 8:00 PM'
};

export function whatsappLink(message = 'Hi! I would like to know about Kerala tour packages.'): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}
