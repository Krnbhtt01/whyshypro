import { motion } from 'motion/react';
import { Facebook, Twitter, Instagram, Linkedin, Mail } from 'lucide-react';

export function Footer() {
  const socialLinks = [
    { icon: Facebook, href: 'https://www.facebook.com/share/1GSwCk2nYX/?mibextid=wwXIfr', label: 'Facebook', class: 'facebook' },
    { icon: Twitter, href: 'https://x.com/gc5carid?s=21', label: 'Twitter', class: 'twitter' },
    { icon: Instagram, href: 'https://www.instagram.com/whyshypromedia?igsh=Y2Nzdzg4MTBzd3Y3', label: 'Instagram', class: 'instagram' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/whyshy-pro-071633239?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app', label: 'LinkedIn', class: 'linkedin' },
    { icon: Mail, href: 'mailto:whyshypro@gmail.com?subject=Business Inquiry&body=Hi Whyshypro Team,', label: 'Email', class: 'email' },
  ];

  const footerLinks = {
    Services: ['Brand Identity', 'Digital Marketing', 'Video Production', 'Web Development'],
    Company: ['About Us', 'Careers', 'Blog', 'Contact'],
    Resources: ['Case Studies', 'Insights', 'FAQs', 'Support'],
  };

  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="text-3xl font-bold mb-6 inline-block">
              <span className="text-gray-900">Why</span>
              <span className="text-pink-500">shy</span>
              <span className="text-gray-900">pro</span>
            </a>

            <p className="text-gray-600 mb-6 max-w-sm">
              Transforming brands through bold creativity and strategic marketing excellence.
            </p>

            {/* Social Icons */}
            <div className="footer-social flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1 }}
                  className={`w-10 h-10 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center transition-all duration-300 ${social.class}`}
                  aria-label={social.label}
                >
                  <social.icon
                    size={18}
                    className="social-icon text-gray-600 transition-all duration-500 relative z-10"
                  />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold mb-4 text-gray-900">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-pink-500 transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Whyshypro. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-gray-900 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}