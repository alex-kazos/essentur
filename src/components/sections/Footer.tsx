import { motion } from 'framer-motion';
import { Mail, MapPin, Linkedin, Twitter, Instagram } from 'lucide-react';

const contactInfo = [
  { icon: Mail, text: 'info@essentur.com' },
  { icon: MapPin, text: 'Athens, Greece, Europe' }
];

const socialLinks = [
  { 
    icon: Linkedin, 
    href: 'https://www.linkedin.com/company/essenturhq/', 
    label: 'LinkedIn' 
  },
  { 
    icon: Twitter, 
    href: 'https://x.com/EssenturHQ', 
    label: 'X (Twitter)' 
  },
  { 
    icon: Instagram, 
    href: 'https://www.instagram.com/essenturhq/', 
    label: 'Instagram' 
  }
];

export function Footer() {
  return (
    <footer className="bg-black py-12 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">About Essentur</h3>
            <p className="text-muted-foreground mb-6">
              Turn your ideas into a working product in just 30 days. AI-first, fast and built to scale your business affordably. Prefer ready-made tools? We've got you covered—no wasted time, just smarter growth.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl hover:bg-accent/10 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="h-5 w-5 text-accent" />
                  <span className="sr-only">{label}</span>
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              {contactInfo.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center space-x-2">
                  <Icon className="h-5 w-5 text-accent" />
                  <span className="text-muted-foreground">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-muted-foreground">
          <p>© 2024 Essentur. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}