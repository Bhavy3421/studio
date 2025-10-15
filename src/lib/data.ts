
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
    description: 'Complete home cleaning service for a sparkling finish.',
    price: 499,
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
    description: 'Quick and reliable plumbing services for leaky pipes.',
    price: 399,
    rating: 4.5,
    image: getPlaceholderImage('service-plumber'),
    dataAiHint: 'plumber fixing',
    category: 'Plumbing',
    providerName: 'Aqua-Fix Plumbing',
  },
  {
    id: 3,
    name: 'Event Photography',
    description: 'Professional photography for your special events.',
    price: 299,
    rating: 4.9,
    image: getPlaceholderImage('service-photographer'),
    dataAiHint: 'camera person',
    category: 'Photography',
    providerName: 'Lens Queen',
    featured: true,
  },
  {
    id: 4,
    name: 'Custom Website Design',
    description: 'Bespoke website design to represent your brand online.',
    price: 599,
    rating: 4.9,
    image: getPlaceholderImage('service-web-design'),
    dataAiHint: 'web design code',
    category: 'Web Design',
    providerName: 'DevWorks',
  },
  {
    id: 5,
    name: 'Personal Fitness Training',
    description: 'One-on-one fitness training to achieve your health goals.',
    price: 699,
    rating: 4.7,
    image: getPlaceholderImage('service-fitness'),
    dataAiHint: 'fitness training',
    category: 'Fitness',
    providerName: 'FitLife',
    featured: true,
  },
  {
    id: 6,
    name: 'Math Tutoring',
    description: 'Expert math tutoring for all levels.',
    price: 349,
    rating: 4.8,
    image: getPlaceholderImage('service-tutoring'),
    dataAiHint: 'tutoring session',
    category: 'Tutoring',
    providerName: 'Smart Start Tutors',
  },
];

export const providers: Provider[] = [
  {
    id: 1,
    name: 'Rakesh Patel',
    service: 'Electrician',
    experience: '5 years',
    rating: 4.9,
    image: getPlaceholderImage('provider-rakesh'),
    dataAiHint: 'man portrait',
    bio: 'Rakesh is a certified electrician with over 5 years of experience in residential and commercial wiring. He is known for his attention to detail and commitment to safety.'
  },
  {
    id: 2,
    name: 'Sunil Mehta',
    service: 'Plumber',
    experience: '4 years',
    rating: 4.6,
    image: getPlaceholderImage('provider-sunil'),
    dataAiHint: 'man portrait',
    bio: 'Sunil is a reliable plumber who can handle everything from leaky faucets to major pipe installations. Customers appreciate his quick response times and professional service.'
  },
  {
    id: 3,
    name: 'Anjali Verma',
    service: 'Cleaner',
    experience: '3 years',
    rating: 4.8,
    image: getPlaceholderImage('provider-anjali'),
    dataAiHint: 'woman portrait',
    bio: 'Anjali leads a team of professional cleaners dedicated to making your space spotless. They use eco-friendly products and have an eye for detail.'
  },
  {
    id: 4,
    name: 'Deepak Singh',
    service: 'Carpenter',
    experience: '8 years',
    rating: 4.9,
    image: getPlaceholderImage('provider-deepak'),
    dataAiHint: 'man portrait',
    bio: 'With 8 years of craftsmanship, Deepak creates beautiful custom furniture and handles all types of carpentry repairs with precision and skill.'
  },
   {
    id: 5,
    name: 'Priya Sharma',
    service: 'Painter',
    experience: '6 years',
    rating: 4.7,
    image: getPlaceholderImage('provider-priya'),
    dataAiHint: 'woman portrait',
    bio: 'Priya is a professional painter who transforms spaces with color. She has a keen eye for design and ensures a flawless finish every time.'
  },
];

export const categories = [
  { name: 'Plumbing', tagline: 'Fix leaks and drips.', image: getPlaceholderImage('category-plumbing'), dataAiHint: 'plumbing wrench' },
  { name: 'Tutoring', tagline: 'Excel in academics.', image: getPlaceholderImage('category-tutoring'), dataAiHint: 'teacher books' },
  { name: 'Cleaning', tagline: 'Sparkling clean homes.', image: getPlaceholderImage('category-cleaning'), dataAiHint: 'cleaning supplies' },
  { name: 'Photography', tagline: 'Capture moments.', image: getPlaceholderImage('category-photography'), dataAiHint: 'camera lens' },
  { name: 'Web Design', tagline: 'Modern websites.', image: getPlaceholderImage('category-web-design'), dataAiHint: 'code screen' },
  { name: 'Electrical', tagline: 'Safe & certified.', image: getPlaceholderImage('category-electrical'), dataAiHint: 'electrical wire' },
  { name: 'Fitness', tagline: 'Achieve your goals.', image: getPlaceholderImage('category-fitness'), dataAiHint: 'dumbbell weight' },
  { name: 'All Services', tagline: 'Explore everything.', image: getPlaceholderImage('category-all-services'), dataAiHint: 'service award' },
];

export const testimonials = [
    {
        quote: "JustCall made it so easy to find a reliable plumber. The service was quick, professional, and affordable. I'll definitely be using this app again!",
        name: "Sarah L.",
        location: "Mumbai",
        image: getPlaceholderImage('testimonial-1'),
        dataAiHint: "woman portrait",
        rating: 5,
    },
    {
        quote: "I needed an electrician urgently, and JustCall connected me with a great one in minutes. The platform is super intuitive and easy to use.",
        name: "Amit R.",
        location: "Delhi",
        image: getPlaceholderImage('testimonial-2'),
        dataAiHint: "man portrait",
        rating: 5,
    },
    {
        quote: "The cleaning service I booked was exceptional. The team was thorough and professional. The booking process was seamless. Highly recommended!",
        name: "Priya K.",
        location: "Bangalore",
        image: getPlaceholderImage('testimonial-3'),
        dataAiHint: "woman portrait",
        rating: 4,
    }
];

export const howItWorks = [
    {
        step: 1,
        title: "Search for a Service",
        description: "Browse categories or use the search bar to find the professional you need.",
    },
    {
        step: 2,
        title: "Check Profiles & Reviews",
        description: "Compare provider profiles, ratings, and customer reviews to make an informed choice.",
    },
    {
        step: 3,
        title: "Book & Pay Online",
        description: "Select a time that works for you and securely pay for your service online.",
    },
    {
        step: 4,
        title: "Rate & Review",
        description: "After the service is complete, leave a rating and review to help the community.",
    }
];

export const faqs = [
  {
    question: "How do I book a service?",
    answer: "Simply search for the service you need, browse through the list of available providers, check their profiles and reviews, and then click 'Book Now'. You can select a date and time that is convenient for you and pay securely online.",
  },
  {
    question: "Is there a cancellation policy?",
    answer: "Yes, there is a cancellation policy. You can cancel your booking up to 24 hours before the scheduled service time for a full refund. Cancellations made within 24 hours of the service may be subject to a fee. Please check the provider's specific policy on their profile.",
  },
  {
    question: "How are service providers verified?",
    answer: "We take your safety and satisfaction seriously. All our service providers go through a rigorous verification process, which includes background checks, reference checks, and verification of their qualifications and licenses. We also monitor customer reviews to ensure high standards are maintained.",
  },
  {
    question: "What payment methods are supported?",
    answer: "We support a variety of payment methods for your convenience, including credit/debit cards, net banking, and popular digital wallets. All transactions are securely processed through our encrypted payment gateway.",
  },
];

export const locations = [
  "Mumbai", "Delhi", "Bangalore", "Kolkata", "Chennai", "Hyderabad", "Pune", "Ahmedabad"
];
