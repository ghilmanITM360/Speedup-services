import { useMemo } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import LucideIcon from './LucideIcon';
import { SOCIAL_LINKS, CONTACT_INFO, COMPANY_INFO, NAV_LINKS } from '../constants';

export default function Footer() {
  const currentYear = useMemo(() => new Date().getFullYear(), []);

  return (
    <footer className="bg-primary-charcoal text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-primary-green">{COMPANY_INFO.name}</h2>
              <p className="text-gray-400 text-base leading-relaxed">
                {COMPANY_INFO.tagline}
              </p>
            </div>
            <div className="flex gap-4">
              {SOCIAL_LINKS.map((social) => (
                <a 
                  key={social.label}
                  href={social.href} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-primary-green hover:bg-primary-green hover:text-white transition-all duration-300"
                >
                  <LucideIcon name={social.icon} size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-8">
            <h3 className="text-xl font-bold relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-primary-green rounded-full" />
            </h3>
            <ul className="space-y-4 text-gray-400">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-primary-green transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <h3 className="text-xl font-bold relative inline-block">
              Contact Us
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-primary-green rounded-full" />
            </h3>
            <ul className="space-y-6 text-gray-400">
              <li className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-primary-green mt-1 flex-shrink-0" />
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-wider font-bold text-gray-500">Email Address</p>
                  <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white transition-colors block">{CONTACT_INFO.email}</a>
                  <a href={`mailto:${CONTACT_INFO.hrEmail}`} className="hover:text-white transition-colors block">{CONTACT_INFO.hrEmail}</a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-primary-green mt-1 flex-shrink-0" />
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-wider font-bold text-gray-500">Phone Number</p>
                  <a href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`} className="hover:text-white transition-colors block">{CONTACT_INFO.phone}</a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-primary-green mt-1 flex-shrink-0" />
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-wider font-bold text-gray-500">Location</p>
                  <p className="text-white">{CONTACT_INFO.address}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter / Trust */}
          <div className="space-y-8">
            <h3 className="text-xl font-bold relative inline-block">
              Our Commitment
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-primary-green rounded-full" />
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              We are dedicated to providing the highest quality of service and maintaining full compliance with Saudi labor laws.
            </p>
            <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
              <p className="text-primary-green font-bold text-lg mb-1">Partners To Win</p>
              <p className="text-xs text-gray-500 uppercase tracking-widest">Speedup Services Strategy</p>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-500 text-sm">
          <p>© {currentYear} Speedup Services. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
