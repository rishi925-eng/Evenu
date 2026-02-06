import Link from 'next/link';
import { 
  FaFacebook, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedin, 
  FaYoutube,
  FaHome,
  FaEnvelope,
  FaPhone
} from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const companyLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'How It Works', href: '/how-it-works' },
    { name: 'Careers', href: '/careers' },
    { name: 'Press & Media', href: '/press' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact Us', href: '/contact' },
  ];

  const forGuestsLinks = [
    { name: 'Search Venues', href: '/search' },
    { name: 'Browse Events', href: '/events' },
    { name: 'My Bookings', href: '/my-bookings' },
    { name: 'Saved Favorites', href: '/favorites' },
    { name: 'Referral Program', href: '/referrals' },
    { name: 'Gift Cards', href: '/gift-cards' },
  ];

  const forHostsLinks = [
    { name: 'List Your Space', href: '/become-host' },
    { name: 'Host Dashboard', href: '/host-dashboard' },
    { name: 'Pricing Calculator', href: '/pricing' },
    { name: 'Host Resources', href: '/host-resources' },
    { name: 'Success Stories', href: '/success-stories' },
    { name: 'Host Community', href: '/community' },
  ];

  const supportLinks = [
    { name: 'Help Center', href: '/help' },
    { name: 'Safety Guidelines', href: '/safety' },
    { name: 'Cancellation Policy', href: '/cancellation' },
    { name: 'Payment Options', href: '/payments' },
    { name: 'Trust & Safety', href: '/trust' },
    { name: 'Report an Issue', href: '/report' },
  ];

  const legalLinks = [
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Cookie Policy', href: '/cookies' },
    { name: 'Accessibility', href: '/accessibility' },
  ];

  const socialLinks = [
    { Icon: FaFacebook, href: 'https://facebook.com', color: 'hover:bg-blue-600' },
    { Icon: FaTwitter, href: 'https://twitter.com', color: 'hover:bg-sky-500' },
    { Icon: FaInstagram, href: 'https://instagram.com', color: 'hover:bg-pink-600' },
    { Icon: FaLinkedin, href: 'https://linkedin.com', color: 'hover:bg-blue-700' },
    { Icon: FaYoutube, href: 'https://youtube.com', color: 'hover:bg-red-600' },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800">
      <div className="container mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <FaHome className="text-primary-500 text-xl" />
              <span className="text-xl font-bold text-white">Evenuo</span>
            </Link>
            <p className="text-sm text-gray-400 mb-4">
              Your trusted platform for discovering and booking event spaces.
            </p>
            <div className="space-y-2 text-sm">
              <a href="mailto:support@evenuo.com" className="flex items-center gap-2 text-gray-400 hover:text-primary-500">
                <FaEnvelope className="text-xs" />
                support@evenuo.com
              </a>
              <a href="tel:+918001234567" className="flex items-center gap-2 text-gray-400 hover:text-primary-500">
                <FaPhone className="text-xs" />
                +91 (800) 123-4567
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2">
              {companyLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Guests Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">For Guests</h4>
            <ul className="space-y-2">
              {forGuestsLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Hosts Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">For Hosts</h4>
            <ul className="space-y-2">
              {forHostsLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Support</h4>
            <ul className="space-y-2">
              {supportLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-sm text-gray-400">
              © {currentYear} Evenuo. All rights reserved.
            </p>

            {/* Legal Links */}
            <div className="flex flex-wrap items-center gap-4 text-sm">
              {legalLinks.map((link, index) => (
                <Link key={index} href={link.href} className="text-gray-400 hover:text-white">
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map(({ Icon, href }, index) => (
                <a
                  key={index}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white"
                >
                  <Icon className="text-lg" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
