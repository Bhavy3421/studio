
import { Waves, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  const socialLinks = [
    { icon: Facebook, href: '#' },
    { icon: Twitter, href: '#' },
    { icon: Instagram, href: '#' },
    { icon: Linkedin, href: '#' },
  ];

  const footerLinks = [
    { title: 'Product', links: ['Features', 'Pricing', 'Integrations', 'How It Works'] },
    { title: 'Company', links: ['About Us', 'Careers', 'Contact Us', 'Press'] },
    { title: 'Resources', links: ['Blog', 'Help Center', 'API Docs', 'Status'] },
    { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Security'] },
  ];

  return (
    <footer className="bg-white border-t border-gray-200 pt-20">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 text-2xl font-bold font-headline text-gray-800">
                <Waves className="h-7 w-7 text-primary" />
                JustCall
            </Link>
            <p className="mt-4 text-gray-600">
              The all-in-one platform for call management.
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
              <h3 className="font-headline font-semibold text-gray-800 tracking-wider">{section.title}</h3>
              <ul className="mt-4 space-y-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-600 hover:text-primary transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 py-6 border-t border-gray-200 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} JustCall. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
