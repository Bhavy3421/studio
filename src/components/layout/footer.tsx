import Link from 'next/link';
import { Waves, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

export function Footer() {
  const socialLinks = [
    { icon: Facebook, href: '#' },
    { icon: Twitter, href: '#' },
    { icon: Instagram, href: '#' },
    { icon: Linkedin, href: '#' },
  ];

  const footerLinks = [
    { title: 'Company', links: [{label: 'About Us', href:'#'}, {label:'Careers', href:'#'}, {label:'Press', href:'#'}, {label: 'Contact Us', href:'#'}] },
    { title: 'Services', links: [{label: 'Plumbing', href:'/services'}, {label:'Cleaning', href:'/services'}, {label:'Web Design', href:'/services'}, {label: 'Photography', href:'/services'}] },
    { title: 'Legal', links: [{label: 'Privacy Policy', href:'#'}, {label: 'Terms of Service', href:'#'}] },
  ];

  return (
    <footer className="bg-secondary/30 border-t" id="contact">
      <div className="container mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 text-2xl font-bold font-headline">
                <Waves className="h-7 w-7 text-primary" />
                JustCall
            </Link>
            <p className="mt-4 text-muted-foreground max-w-sm">
              The easiest way to find and book trusted local service providers.
            </p>
             <div className="flex mt-6 space-x-4">
              {socialLinks.map((social, index) => (
                <a key={index} href={social.href} className="text-muted-foreground hover:text-primary transition-colors">
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
          
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="font-headline font-semibold tracking-wider">{section.title}</h3>
              <ul className="mt-4 space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-secondary/40">
        <div className="container mx-auto px-6 lg:px-8 py-6 text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} JustCall. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
