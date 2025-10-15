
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
    { title: 'Company', links: [{label: 'About Us', href:'#'}, {label:'Careers', href:'#'}, {label:'Press', href:'#'}] },
    { title: 'Services', links: [{label: 'Home Repair', href:'/services'}, {label:'Cleaning', href:'/services'}, {label:'Renovation', href:'/services'}] },
    { title: 'Resources', links: [{label: 'Blog', href:'#'}, {label: 'Help Center', href:'#'}, {label: 'Contact Us', href:'#'}] },
  ];

  return (
    <footer className="bg-secondary/30 pt-20">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 text-2xl font-bold font-headline">
                <Waves className="h-7 w-7 text-primary" />
                JustCall
            </Link>
            <p className="mt-4 text-muted-foreground">
              Your one-stop solution for trusted home services.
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

           <div>
              <h3 className="font-headline font-semibold tracking-wider">Stay Updated</h3>
              <p className="mt-4 text-muted-foreground">Subscribe to our newsletter for the latest news and offers.</p>
              <form className="mt-4 flex gap-2">
                <Input type="email" placeholder="Enter your email" className="bg-background/50"/>
                <Button type="submit">Subscribe</Button>
              </form>
            </div>
        </div>
        <div className="mt-12 py-8 border-t text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} JustCall. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
