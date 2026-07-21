import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Palette, TrendingUp, Search, Instagram, Facebook, Music } from 'lucide-react';

export function Services() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const services = [
    {
      icon: Palette,
      title: 'Social Media Marketing',
      color: '#ec4899',
      description:
        'We create data-driven Facebook ad campaigns that reach the right audience and convert clicks into customers.',
      features: [
        'Social Media Strategy & Planning',
        'Audience Targeting & Retargeting',
        'Creative Ad Design',
        'Copywriting',
      ],
    },
    {
      icon: TrendingUp,
      title: 'Digital Marketing',
      color: '#8b5cf6',
      description:
        'Comprehensive digital strategies that drive traffic and conversions.',
      features: [
        'Social Media Marketing',
        'Content Strategy',
        'Performance Analytics',
        'Campaign Management',
      ],
    },
    {
      icon: Facebook,
      title: 'Facebook Ads',
      color: '#1877F2',
      description:
        'Performance-focused ad strategies designed to generate leads and sales.',
      features: [
        'Campaign Setup & Management',
        'Ad Creatives & Copy',
        'Audience Targeting',
        'Performance Tracking',
      ],
    },
    {
      icon: Instagram,
      title: 'Instagram Ads',
      color: '#E1306C',
      description:
        'Visually compelling Instagram campaigns that convert audiences.',
      features: [
        'Story, Reel & Feed Ads',
        'Creative Ad Design',
        'Audience Targeting',
        'Sales Campaigns',
      ],
    },
    {
      icon: Search,
      title: 'Influencer Marketing',
      color: '#22c55e',
      description:
        'Strategic campaigns that nurture leads and drive revenue.',
      features: [
        'Campaign Design',
        'Automation',
        'A/B Testing',
        'Analytics & Reporting',
      ],
    },
    {
      icon: Music,
      title: 'Meme Marketing',
      color: '#f97316',
      description:
        'Culture-driven memes that spark conversations and boost engagement.',
      features: [
        'Trend Monitoring',
        'Platform-Specific Memes',
        'Audience-Centric Humor',
        'Paid Meme Campaigns',
      ],
    },
  ];

  return (
    <section id="services" ref={ref} className="py-32 bg-gray-50 relative">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-white border border-gray-100 rounded-2xl p-8 overflow-hidden transition-all duration-300"
            >
              {/* Radial Expand Overlay */}
              <div
                className="card-color-overlay"
                style={{ background: service.color }}
              ></div>

              <div className="relative z-10">

                {/* ICON */}
                <div className="relative mb-6">
                  <div
                    className="circle-wrapper"
                    style={{ borderColor: service.color }}
                  >
                    <div
                      className="circle-overlay"
                      style={{ background: service.color }}
                    ></div>

                    <div
                      className="circle-icon"
                      style={{ color: service.color }}
                    >
                      <service.icon size={28} />
                    </div>
                  </div>
                </div>

                {/* TITLE */}
                <h4 className="text-2xl font-bold mb-4 transition-colors duration-300">
                  {service.title}
                </h4>

                {/* DESCRIPTION */}
                <p className="mb-6 leading-relaxed transition-colors duration-300">
                  {service.description}
                </p>

                {/* FEATURES */}
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center text-sm transition-colors duration-300"
                    >
                      <div
                        className="w-1.5 h-1.5 rounded-full mr-3 transition-colors duration-300"
                        style={{ background: service.color }}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}