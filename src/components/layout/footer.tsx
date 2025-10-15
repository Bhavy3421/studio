import { Waves, Facebook, Twitter, Instagram } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  const socialLinks = [
    { icon: Facebook, href: '#' },
    { icon: Twitter, href: '#' },
    { icon: Instagram, href: '#' },
  ];

  const footerLinks = [
    { title: 'Company', links: ['About Us', 'Careers', 'Press'] },
    { title: 'Services', links: ['Home Repair', 'Cleaning', 'Renovation'] },
    { title: 'Support', links: ['Contact', 'FAQ', 'Help Center'] },
  ];

  return (
    <footer className="bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 pt-20">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 text-2xl font-bold font-headline text-gray-800 dark:text-white">
                <Waves className="h-7 w-7 text-primary" />
                JustCall
            </Link>
            <p className="mt-4 text-gray-600 dark:text-gray-400">
              Your one-stop solution for finding trusted local service professionals.
            </p>
            <div className="flex mt-6 space-x-4">
              {socialLinks.map((social, index) => (
                <a key={index} href={social.href} className="text-gray-500 hover:text-primary transition-colors">
                  <social.icon className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="font-headline font-semibold text-gray-800 dark:text-white tracking-wider">{section.title}</h3>
              <ul className="mt-4 space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 py-6 border-t border-gray-200 dark:border-gray-800 text-center text-gray-500 dark:text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} JustCall. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
