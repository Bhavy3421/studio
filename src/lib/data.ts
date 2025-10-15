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
    name: 'Electrician',
    description: 'Wiring, repair, installation — expert local electricians.',
    price: 499,
    rating: 4.8,
    image: getPlaceholderImage('service-electrician'),
    dataAiHint: 'electrician services',
    category: 'Home Repair',
  },
  {
    id: 2,
    name: 'Plumber',
    description: 'Pipe fixing, tap replacement, water leak repair.',
    price: 399,
    rating: 4.5,
    image: getPlaceholderImage('service-plumber'),
    dataAiHint: 'plumber fixing',
    category: 'Maintenance',
  },
  {
    id: 3,
    name: 'Cleaner',
    description: 'Professional home and office cleaning services.',
    price: 299,
    rating: 4.6,
    image: getPlaceholderImage('service-cleaner'),
    dataAiHint: 'home cleaning',
    category: 'Cleaning',
  },
  {
    id: 4,
    name: 'Carpenter',
    description: 'Custom furniture, repairs, and wood installations.',
    price: 599,
    rating: 4.9,
    image: getPlaceholderImage('service-carpenter'),
    dataAiHint: 'carpenter wood',
    category: 'Home Repair',
  },
  {
    id: 5,
    name: 'Painter',
    description: 'Interior and exterior painting for a fresh new look.',
    price: 699,
    rating: 4.7,
    image: getPlaceholderImage('service-painter'),
    dataAiHint: 'wall painting',
    category: 'Renovation',
  },
  {
    id: 6,
    name: 'Gardener',
    description: 'Lawn care, landscaping, and garden maintenance.',
    price: 349,
    rating: 4.8,
    image: getPlaceholderImage('service-gardener'),
    dataAiHint: 'gardening service',
    category: 'Outdoor',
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
  { name: 'Home Repair', image: getPlaceholderImage('category-home-repair'), dataAiHint: 'repair tools' },
  { name: 'Cleaning', image: getPlaceholderImage('category-cleaning'), dataAiHint: 'cleaning supplies' },
  { name: 'Renovation', image: getPlaceholderImage('category-renovation'), dataAiHint: 'paint brush' },
  { name: 'Maintenance', image: getPlaceholderImage('category-maintenance'), dataAiHint: 'tools wrench' },
  { name: 'Outdoor', image: getPlaceholderImage('category-outdoor'), dataAiHint: 'gardening tools' },
  { name: 'All Services', image: getPlaceholderImage('category-all-services'), dataAiHint: 'service award' },
];

export const testimonials = [
    {
        quote: "JustCall made it so easy to find a reliable plumber. The service was quick, professional, and affordable. I'll definitely be using this app again!",
        name: "Sarah L.",
        location: "Mumbai",
        image: getPlaceholderImage('testimonial-1'),
        dataAiHint: "woman portrait"
    },
    {
        quote: "I needed an electrician urgently, and JustCall connected me with a great one in minutes. The 3D-style interface is also super cool and modern.",
        name: "Amit R.",
        location: "Delhi",
        image: getPlaceholderImage('testimonial-2'),
        dataAiHint: "man portrait"
    },
    {
        quote: "The cleaning service I booked was exceptional. The team was thorough and professional. The booking process was seamless. Highly recommended!",
        name: "Priya K.",
        location: "Bangalore",
        image: getPlaceholderImage('testimonial-3'),
        dataAiHint: "woman portrait"
    }
];

export const whyChooseUsItems = [
    {
        title: "Trusted Professionals",
        description: "We verify every service provider to ensure you get the best and most reliable experts.",
    },
    {
        title: "Transparent Pricing",
        description: "No hidden fees. Know the price upfront before you book any service.",
    },
    {
        title: "Seamless Booking",
        description: "Book any service in just a few clicks with our easy-to-use platform.",
    }
];
