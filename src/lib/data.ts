
import { getPlaceholderImage } from './placeholder-images';

export type Service = {
  id: number;
  name: string;
  description: string;
  price: number;
  rating: number;
  image: string;
  dataAiHint: string;
  category: string;
  providerName: string;
  featured?: boolean;
};

export type Provider = {
  id: number;
  name:string;
  service: string;
  experience: string;
  rating: number;
  image: string;
  dataAiHint: string;
  bio: string;
};

export const services: Service[] = [
  {
    id: 1,
    name: 'Home Deep Cleaning',
    description: 'Complete home cleaning service for a sparkling finish. Includes kitchen, bathroom, and bedroom cleaning.',
    price: 4999,
    rating: 4.8,
    image: getPlaceholderImage('service-cleaner'),
    dataAiHint: 'home cleaning',
    category: 'Cleaning',
    providerName: 'Sparkle Clean Co.',
    featured: true,
  },
  {
    id: 2,
    name: 'Leaky Pipe Repair',
    description: 'Quick and reliable plumbing services for leaky pipes, clogged drains, and faucet installations.',
    price: 799,
    rating: 4.5,
    image: getPlaceholderImage('service-plumber'),
    dataAiHint: 'plumber fixing',
    category: 'Plumbing',
    providerName: 'Aqua-Fix Plumbing',
  },
  {
    id: 3,
    name: 'Wedding Photography',
    description: 'Professional photography for weddings, pre-wedding shoots, and other special events.',
    price: 25000,
    rating: 4.9,
    image: getPlaceholderImage('service-photographer'),
    dataAiHint: 'wedding photography',
    category: 'Photography',
    providerName: 'Lens Queen Studios',
    featured: true,
  },
  {
    id: 4,
    name: 'Custom Website Design',
    description: 'Bespoke e-commerce and business website design to represent your brand online.',
    price: 45000,
    rating: 4.9,
    image: getPlaceholderImage('service-web-design'),
    dataAiHint: 'web design code',
    category: 'Web Design',
    providerName: 'DevWorks India',
  },
  {
    id: 5,
    name: 'Personal Fitness Training',
    description: 'One-on-one fitness training at home or online to achieve your health and weight loss goals.',
    price: 1500,
    rating: 4.7,
    image: getPlaceholderImage('service-fitness'),
    dataAiHint: 'fitness training',
    category: 'Fitness',
    providerName: 'FitLife India',
    featured: true,
  },
  {
    id: 6,
    name: 'CBSE Math Tutoring',
    description: 'Expert math tutoring for students from Class 8 to 12 (CBSE board). Online and offline classes available.',
    price: 800,
    rating: 4.8,
    image: getPlaceholderImage('service-tutoring'),
    dataAiHint: 'tutoring session',
    category: 'Tutoring',
    providerName: 'Smart Start Tutors',
  },
    {
    id: 7,
    name: 'AC Service & Repair',
    description: 'Complete AC servicing, gas refilling, and repair for all brands and models.',
    price: 599,
    rating: 4.6,
    image: getPlaceholderImage('service-ac-repair'),
    dataAiHint: 'AC repair',
    category: 'Electrical',
    providerName: 'CoolBreeze Services',
  },
  {
    id: 8,
    name: 'Interior Painting',
    description: 'Professional interior wall painting services with color consultation and premium paints.',
    price: 25,
    rating: 4.7,
    image: getPlaceholderImage('service-painting'),
    dataAiHint: 'wall painting',
    category: 'Renovation',
    providerName: 'ColorMyHome',
  }
];

export const providers: Provider[] = [
  {
    id: 1,
    name: 'Rakesh Kumar Patel',
    service: 'Electrician',
    experience: '10 years',
    rating: 4.9,
    image: getPlaceholderImage('provider-rakesh'),
    dataAiHint: 'indian man',
    bio: 'Rakesh is a government-certified senior electrician with over 10 years of experience in residential and commercial wiring in the Delhi NCR region. He specializes in safe installations, fault detection, and inverter setups.'
  },
  {
    id: 2,
    name: 'Sunil Mehta',
    service: 'Plumber',
    experience: '8 years',
    rating: 4.6,
    image: getPlaceholderImage('provider-sunil'),
    dataAiHint: 'indian man',
    bio: 'Based in Mumbai, Sunil is a highly reliable plumber who can handle everything from leaky faucets to major pipeline installations for new constructions. Customers appreciate his quick response times and professional service.'
  },
  {
    id: 3,
    name: 'Anjali Verma',
    service: 'Home Cleaning',
    experience: '5 years',
    rating: 4.8,
    image: getPlaceholderImage('provider-anjali'),
    dataAiHint: 'indian woman',
    bio: 'Anjali leads a team of professional cleaners in Bangalore dedicated to making your space spotless. They use eco-friendly products and are trained in deep cleaning techniques for homes and offices.'
  },
  {
    id: 4,
    name: 'Deepak Singh',
    service: 'Carpenter',
    experience: '15 years',
    rating: 4.9,
    image: getPlaceholderImage('provider-deepak'),
    dataAiHint: 'indian man',
    bio: 'With 15 years of craftsmanship, Deepak is a master carpenter from Jaipur. He creates beautiful custom furniture and handles all types of wood repairs with precision and traditional skill.'
  },
   {
    id: 5,
    name: 'Priya Sharma',
    service: 'Wall Painter',
    experience: '7 years',
    rating: 4.7,
    image: getPlaceholderImage('provider-priya'),
    dataAiHint: 'indian woman',
    bio: 'Priya is a professional painter based in Pune who transforms spaces with color. She offers color consultation services and ensures a flawless, long-lasting finish every time.'
  },
  {
    id: 6,
    name: 'Vikram Choudhary',
    service: 'Web Developer',
    experience: '6 years',
    rating: 4.9,
    image: getPlaceholderImage('provider-vikram'),
    dataAiHint: 'indian man',
    bio: 'Vikram is a full-stack developer with expertise in creating stunning e-commerce and business websites. He is proficient in modern technologies and helps businesses grow their online presence.'
  }
];

export const categories = [
  { name: 'Plumbing', tagline: 'Fix leaks & drips.', image: getPlaceholderImage('category-plumbing'), dataAiHint: 'plumbing wrench' },
  { name: 'Tutoring', tagline: 'Excel in academics.', image: getPlaceholderImage('category-tutoring'), dataAiHint: 'teacher books' },
  { name: 'Cleaning', tagline: 'Sparkling clean homes.', image: getPlaceholderImage('category-cleaning'), dataAiHint: 'cleaning supplies' },
  { name: 'Photography', tagline: 'Capture memories.', image: getPlaceholderImage('category-photography'), dataAiHint: 'camera lens' },
  { name: 'Web Design', tagline: 'Build your website.', image: getPlaceholderImage('category-web-design'), dataAiHint: 'code screen' },
  { name: 'Electrical', tagline: 'Safe & certified.', image: getPlaceholderImage('category-electrical'), dataAiHint: 'electrical wire' },
  { name: 'Fitness', tagline: 'Achieve your goals.', image: getPlaceholderImage('category-fitness'), dataAiHint: 'dumbbell weight' },
  { name: 'All Services', tagline: 'Explore everything.', image: getPlaceholderImage('category-all-services'), dataAiHint: 'service award' },
];

export const testimonials = [
    {
        quote: "JustCall made it so easy to find a reliable plumber in Mumbai. The service was quick, professional, and very affordable. I will definitely use this app again!",
        name: "Aarav Sharma",
        location: "Mumbai, Maharashtra",
        image: getPlaceholderImage('testimonial-1'),
        dataAiHint: "indian man",
        rating: 5,
    },
    {
        quote: "I needed an electrician urgently in Delhi, and JustCall connected me with a great one in minutes. The platform is super intuitive and the provider was verified and skilled.",
        name: "Ishita Gupta",
        location: "New Delhi, Delhi",
        image: getPlaceholderImage('testimonial-2'),
        dataAiHint: "indian woman",
        rating: 5,
    },
    {
        quote: "The home cleaning service I booked in Bangalore was exceptional. The team was thorough and professional. The booking process was seamless. Highly recommended!",
        name: "Priya Krishnan",
        location: "Bangalore, Karnataka",
        image: getPlaceholderImage('testimonial-3'),
        dataAiHint: "indian woman",
        rating: 4,
    }
];

export const howItWorks = [
    {
        step: 1,
        title: "Search for a Service",
        description: "Browse categories or use the search bar to find the professional you need in your city.",
    },
    {
        step: 2,
        title: "Check Profiles & Reviews",
        description: "Compare provider profiles, ratings, and real customer reviews to make an informed choice.",
    },
    {
        step: 3,
        title: "Book & Pay Securely",
        description: "Select a time that works for you and securely pay for your service using UPI, cards, or net banking.",
    },
    {
        step: 4,
        title: "Rate & Review",
        description: "After the service is complete, leave a rating and review to help our community grow.",
    }
];

export const faqs = [
  {
    question: "How do I book a service on JustCall?",
    answer: "Simply search for the service you need, browse through the list of available providers in your area, check their profiles and reviews, and then click 'Book Now'. You can select a date and time that is convenient for you and pay securely online using various payment methods.",
  },
  {
    question: "Is there a cancellation policy?",
    answer: "Yes, each provider has their own cancellation policy. Generally, you can cancel your booking up to 24 hours before the scheduled service time for a full refund. Cancellations made within 24 hours may be subject to a fee. Please check the provider's specific policy on their profile page.",
  },
  {
    question: "How are service providers verified?",
    answer: "We take your safety and satisfaction very seriously. All our service providers go through a rigorous verification process, which includes background checks, ID verification (Aadhaar/PAN), and validation of their qualifications and licenses. We also constantly monitor customer reviews to ensure high standards are maintained.",
  },
  {
    question: "What payment methods are supported?",
    answer: "We support a variety of payment methods for your convenience, including all major Credit/Debit Cards, Net Banking, UPI (GPay, PhonePe, Paytm), and popular digital wallets. All transactions are securely processed through our encrypted payment gateway.",
  },
];

export const locations = [
  "Mumbai", "Delhi", "Bangalore", "Kolkata", "Chennai", "Hyderabad", "Pune", "Ahmedabad", "Jaipur", "Lucknow", "Chandigarh"
];

    