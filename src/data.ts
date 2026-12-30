export const logoPath = '/image copy.png';

export const images = {
  hero: 'https://images.pexels.com/photos/3849554/pexels-photo-3849554.jpeg?auto=compress&cs=tinysrgb&h=1200&w=2000',
  wash: 'https://images.pexels.com/photos/6873121/pexels-photo-6873121.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400',
  exterior: 'https://images.pexels.com/photos/6872153/pexels-photo-6872153.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400',
  pressure: 'https://images.pexels.com/photos/6873078/pexels-photo-6873078.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400',
  interior: 'https://images.pexels.com/photos/6873100/pexels-photo-6873100.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400',
  leather: 'https://images.pexels.com/photos/18198200/pexels-photo-18198200.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400',
  polish: 'https://images.pexels.com/photos/14908957/pexels-photo-14908957.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400',
  wheel: 'https://images.pexels.com/photos/15002717/pexels-photo-15002717.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400',
  foam: 'https://images.pexels.com/photos/20856507/pexels-photo-20856507.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400',
};

export type Page = 'home' | 'about' | 'services' | 'gallery' | 'contact' | 'privacy';

export interface Service {
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  icon: string;
  bullets: string[];
}

export const services: Service[] = [
  {
    title: 'Mobile Auto Detailing',
    eyebrow: 'Convenience, delivered',
    description: 'Professional vehicle care that comes to you, so your car can look refreshed without the extra trip.',
    image: images.exterior,
    icon: '01',
    bullets: ['Mobile service approach', 'Vehicle cleaning', 'Interior and exterior care'],
  },
  {
    title: 'Interior Detailing',
    eyebrow: 'Reset the cabin',
    description: 'A careful clean for seats, carpets, dashboards, consoles, and the everyday buildup inside your vehicle.',
    image: images.interior,
    icon: '02',
    bullets: ['Seats and upholstery', 'Carpets and floor mats', 'Dashboard and consoles'],
  },
  {
    title: 'Exterior Detailing',
    eyebrow: 'Bring back the finish',
    description: 'Exterior cleaning focused on lifting away dirt, dust, and surface buildup from the parts people see first.',
    image: images.polish,
    icon: '03',
    bullets: ['Body washing', 'Windows and glass', 'Wheels and tires'],
  },
  {
    title: 'Full Details',
    eyebrow: 'Complete attention',
    description: 'A complete interior and exterior refresh for vehicles that need the full Backwater treatment.',
    image: images.hero,
    icon: '04',
    bullets: ['Interior cleaning', 'Exterior washing', 'Overall appearance refresh'],
  },
  {
    title: 'Foam Cannon Wash',
    eyebrow: 'Thick, gentle foam',
    description: 'A rich pre-wash that helps loosen dirt and surface contaminants before rinsing and finishing the exterior.',
    image: images.foam,
    icon: '05',
    bullets: ['Foam application', 'Exterior pre-wash', 'Thorough rinsing'],
  },
  {
    title: 'Car Cleaning',
    eyebrow: 'Keep it presentable',
    description: 'Convenient cleaning for an everyday refresh, with options based on what your vehicle needs right now.',
    image: images.wash,
    icon: '06',
    bullets: ['General vehicle cleaning', 'Interior and exterior refresh', 'Everyday dirt removal'],
  },
];

export interface GalleryItem {
  title: string;
  category: string;
  image: string;
  tall?: boolean;
}

export const galleryItems: GalleryItem[] = [
  { title: 'Glossed black finish', category: 'Exterior Detailing', image: images.hero, tall: true },
  { title: 'Interior surface care', category: 'Interior Detailing', image: images.interior },
  { title: 'Foam wash process', category: 'Foam Cannon Wash', image: images.foam, tall: true },
  { title: 'Leather cabin refresh', category: 'Interior Detailing', image: images.leather },
  { title: 'Paint correction detail', category: 'Full Details', image: images.polish },
  { title: 'Wheel and tire clean', category: 'Exterior Detailing', image: images.wheel, tall: true },
  { title: 'Mobile service in action', category: 'Mobile Detailing', image: images.exterior },
  { title: 'Exterior rinse', category: 'Foam Cannon Wash', image: images.pressure },
];

export const faqs = [
  {
    question: 'Where do you provide mobile detailing?',
    answer: 'Backwater Mobile Detailing is stationed near Deltona, Florida. Contact us with your location so we can confirm service availability.',
  },
  {
    question: 'What should I choose for my vehicle?',
    answer: 'If you are unsure, call us and describe what you want to improve. We can help you compare a focused interior or exterior service with a full detail.',
  },
  {
    question: 'Do I need to bring my vehicle somewhere?',
    answer: 'No. Our mobile approach is designed to bring detailing closer to you. Service location and appointment availability are confirmed directly.',
  },
  {
    question: 'How do I schedule?',
    answer: 'Call (386) 564-5501 to discuss your vehicle, service needs, preferred timing, and location.',
  },
];
