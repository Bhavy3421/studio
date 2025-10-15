
'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  CheckCircle,
  ChevronRight,
  Star,
  Zap,
  Phone,
  BarChart,
  Users,
  Calendar,
  Layers
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import Link from 'next/link';

const features = [
  {
    icon: <Phone className="w-8 h-8 text-primary" />,
    title: 'Smart Call Logging',
    description: 'Automatically log every call with detailed notes and context, so you never miss a detail.',
  },
  {
    icon: <BarChart className="w-8 h-8 text-primary" />,
    title: 'Call Analytics Dashboard',
    description: 'Gain insights from our powerful dashboard to track performance and improve your strategy.',
  },
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: 'Contact & Lead Management',
    description: 'Organize your contacts and leads seamlessly within the platform for better follow-ups.',
  },
  {
    icon: <Calendar className="w-8 h-8 text-primary" />,
    title: 'Call Scheduling & Reminders',
    description: 'Schedule calls and set automated reminders to ensure you never miss an important conversation.',
  },
  {
    icon: <Layers className="w-8 h-8 text-primary" />,
    title: 'Seamless Integrations',
    description: 'Connect JustCall with your favorite CRM and business tools for a unified workflow.',
  },
   {
    icon: <Zap className="w-8 h-8 text-primary" />,
    title: 'Auto Call Recording',
    description: 'Record calls automatically for quality assurance, training, and compliance purposes.',
  },
];

const howItWorks = [
  {
    step: '01',
    title: 'Install & Setup',
    description: 'Quickly install our app and set up your account in just a few minutes to get started.',
  },
  {
    step: '02',
    title: 'Connect Your Tools',
    description: 'Integrate with your existing CRM and other business applications for a seamless data flow.',
  },
  {
    step: '03',
    title: 'Automate Your Workflow',
    description: 'Set up automated call logging, recording, and other tasks to save time and reduce manual effort.',
  },
  {
    step: '04',
    title: 'Analyze & Improve',
    description: 'Use our analytics dashboard to monitor performance, identify trends, and optimize your call strategy.',
  },
];

const testimonials = [
  {
    quote: "JustCall has transformed how we manage our sales calls. The analytics are a game-changer for our team's performance.",
    name: 'Sarah Johnson',
    title: 'Sales Manager, TechCorp',
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
    rating: 5,
    logo: '/logo-placeholder.svg'
  },
  {
    quote: "The ease of integration and the automation features have saved us countless hours. It's an essential tool for our business.",
    name: 'Michael Chen',
    title: 'Founder, Innovate Solutions',
    image: 'https://randomuser.me/api/portraits/men/75.jpg',
    rating: 5,
    logo: '/logo-placeholder.svg'
  },
  {
    quote: "A beautifully designed and intuitive app. Our team was able to adopt it without any friction. Highly recommended!",
    name: 'Emily Rodriguez',
    title: 'Head of Customer Support, ConnectZ',
    image: 'https://randomuser.me/api/portraits/women/78.jpg',
    rating: 5,
    logo: '/logo-placeholder.svg'
  },
];

const clients = [
  { name: 'InnovateX', logo: '/logo-placeholder.svg' },
  { name: 'QuantumLeap', logo: '/logo-placeholder.svg' },
  { name: 'Stellar Solutions', logo: '/logo-placeholder.svg' },
  { name: 'Apex Dynamics', logo: '/logo-placeholder.svg' },
  { name: 'Zenith Tech', logo: '/logo-placeholder.svg' },
  { name: 'FusionWorks', logo: '/logo-placeholder.svg' },
];

const pricingPlans = [
    {
        name: 'Free',
        price: '₹0',
        period: '/month',
        description: 'For individuals and small teams getting started.',
        features: ['Smart Call Logging', 'Basic Analytics', 'Up to 500 Contacts'],
        cta: 'Start for Free',
        popular: false,
    },
    {
        name: 'Pro',
        price: '₹4,999',
        period: '/month',
        description: 'For growing businesses that need more power and support.',
        features: ['Everything in Free', 'Auto Call Recording', 'Advanced Analytics', 'CRM Integrations', 'Call Scheduling'],
        cta: 'Choose Pro',
        popular: true,
    },
    {
        name: 'Enterprise',
        price: 'Custom',
        period: '',
        description: 'For large organizations with custom needs and dedicated support.',
        features: ['Everything in Pro', 'Dedicated Account Manager', 'Custom Integrations', 'API Access', '24/7 Priority Support'],
        cta: 'Contact Sales',
        popular: false,
    },
];

const faqs = [
  {
    question: "How does JustCall integrate with other apps?",
    answer: "JustCall offers seamless integrations with popular CRMs like Salesforce, HubSpot, and Zoho, as well as other business tools like Slack and Zapier. You can connect your accounts in a few clicks from our integrations marketplace."
  },
  {
    question: "Is there a free trial available for paid plans?",
    answer: "Yes, we offer a 14-day free trial for our Pro plan. No credit card is required to get started. You can explore all the premium features and decide which plan is right for you."
  },
  {
    question: "Can I record my calls?",
    answer: "Absolutely. Our Pro and Enterprise plans include automatic call recording. You can enable it for all calls or specific numbers, and access recordings directly from your dashboard for training and quality assurance."
  },
  {
    question: "Is my data secure with JustCall?",
    answer: "Data security is our top priority. We use industry-standard encryption for all data in transit and at rest. Our platform is built on secure infrastructure to ensure your information is always protected."
  },
    {
    question: "What kind of support do you offer?",
    answer: "We offer email support for all our users. Pro plan users get priority email and chat support, while Enterprise users receive a dedicated account manager and 24/7 priority support."
  }
];

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

export default function Home() {
  return (
    <div className="bg-white text-gray-800">
      {/* Hero Section */}
      <section className="relative bg-white pt-32 pb-24 md:pt-40 md:pb-32 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-200/40 -z-10"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_800px_at_100%_200px,#d5deff,transparent)] -z-10"></div>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
          className="container mx-auto px-6"
        >
          <h1 className="text-4xl md:text-6xl font-bold font-headline text-gray-900 tracking-tighter leading-tight">
            Manage Your Calls Effortlessly
          </h1>
          <p className="max-w-2xl mx-auto mt-6 text-lg text-gray-600">
            Track, analyze, and automate your calls in one platform. JustCall is the all-in-one solution for modern sales and support teams.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="#">Get Started</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-white">
              Watch Demo
            </Button>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="mt-16"
          >
            <Image
              src="https://picsum.photos/seed/dashboard/1200/650"
              alt="JustCall Dashboard"
              width={1200}
              height={650}
              className="rounded-2xl shadow-2xl shadow-gray-400/30 mx-auto"
              data-ai-hint="app dashboard"
              priority
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Clients Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
        className="py-16 bg-gray-50"
      >
        <div className="container mx-auto px-6">
          <p className="text-center text-gray-500 font-semibold">
            Trusted by the world's most innovative companies
          </p>
          <div className="mt-8 flex justify-center items-center gap-x-12 gap-y-4 flex-wrap">
            {clients.map((client, index) => (
              <Image
                key={index}
                src={client.logo}
                alt={client.name}
                width={120}
                height={40}
                className="opacity-60 hover:opacity-100 transition-opacity"
              />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        id="features"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        className="py-24"
      >
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-gray-900">
            Everything you need, nothing you don't.
          </h2>
          <p className="max-w-2xl mx-auto mt-4 text-gray-600">
            Discover the powerful features that make JustCall the perfect solution for your business.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 text-left">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white p-8 rounded-2xl shadow-lg shadow-gray-300/20 border border-gray-100"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900">{feature.title}</h3>
                <p className="mt-2 text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
      
      {/* How It Works Section */}
      <motion.section
        id="how-it-works"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
        className="py-24 bg-gray-50"
      >
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-gray-900">
            Get started in minutes
          </h2>
          <p className="max-w-2xl mx-auto mt-4 text-gray-600">
            A simple, streamlined process to get you up and running.
          </p>
          <div className="grid md:grid-cols-4 gap-8 mt-12 relative">
            {/* Dashed line connector */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-px -translate-y-1/2">
                <svg width="100%" height="2">
                    <line x1="0" y1="1" x2="100%" y2="1" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="8 8" />
                </svg>
            </div>

            {howItWorks.map((step, index) => (
              <div key={index} className="relative z-10 text-center">
                 <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-white rounded-full border-4 border-primary/20 shadow-lg">
                    <span className="text-xl font-bold text-primary">{step.step}</span>
                 </div>
                 <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                 <p className="mt-2 text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section
        id="testimonials"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        className="py-24"
      >
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-gray-900">
            Loved by teams worldwide
          </h2>
          <div className="grid lg:grid-cols-3 gap-8 mt-12 text-left">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white shadow-xl shadow-gray-300/30 border border-gray-100 rounded-2xl">
                <CardContent className="p-8">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 italic">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-4 mt-6">
                    <Avatar>
                      <AvatarImage src={testimonial.image} />
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-gray-900">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">{testimonial.title}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Pricing Section */}
      <motion.section
        id="pricing"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        className="py-24 bg-gray-50"
      >
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-gray-900">
            Choose the right plan for you
          </h2>
          <p className="max-w-2xl mx-auto mt-4 text-gray-600">
            Simple, transparent pricing that scales with your business.
          </p>
          <div className="grid lg:grid-cols-3 gap-8 mt-12 max-w-5xl mx-auto">
             {pricingPlans.map((plan, index) => (
                <Card key={index} className={`flex flex-col rounded-2xl shadow-lg border ${plan.popular ? 'border-primary shadow-primary/20 -translate-y-4' : 'border-gray-200 bg-white'}`}>
                    {plan.popular && (
                        <div className="text-center py-1 bg-primary text-white text-sm font-semibold rounded-t-2xl">
                            Most Popular
                        </div>
                    )}
                    <CardHeader className="text-left">
                        <CardTitle className="font-headline text-2xl text-gray-900">{plan.name}</CardTitle>
                        <p className="text-gray-600">{plan.description}</p>
                        <div className="flex items-baseline pt-4">
                            <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                            {plan.period && <span className="ml-1 text-gray-500">{plan.period}</span>}
                        </div>
                    </CardHeader>
                    <CardContent className="flex-grow flex flex-col text-left">
                        <ul className="space-y-3 text-gray-600">
                        {plan.features.map((feature, i) => (
                            <li key={i} className="flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-green-500" />
                                <span>{feature}</span>
                            </li>
                        ))}
                        </ul>
                        <div className="mt-auto pt-8">
                            <Button className="w-full" variant={plan.popular ? 'default' : 'outline'}>
                                {plan.cta}
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            ))}
          </div>
        </div>
      </motion.section>

      {/* FAQ Section */}
      <motion.section
        id="faq"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
        className="py-24"
      >
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-gray-900 text-center">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="w-full mt-12">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg font-semibold text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-gray-600 text-base leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </motion.section>

      {/* Footer CTA Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
        className="py-24 bg-gray-100"
      >
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-gray-900">
            Start Managing Calls Smarter Today
          </h2>
          <p className="max-w-xl mx-auto mt-4 text-gray-600">
            Sign up free and improve your productivity. No credit card required.
          </p>
          <div className="mt-8">
            <Button size="lg">
              Get Started Now <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
