import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Target, Users, Zap, Heart } from 'lucide-react';

export function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const values = [
    {
      icon: Target,
      title: 'Strategic Thinking',
      description:
        'Data-driven strategies that deliver measurable results and long-term growth.',
    },
    {
      icon: Zap,
      title: 'Creative Excellence',
      description:
        'Bold, innovative designs that capture attention and inspire action.',
    },
    {
      icon: Users,
      title: 'Client Partnership',
      description:
        'We collaborate closely with you to bring your vision to life.',
    },
    {
      icon: Heart,
      title: 'Passionate Team',
      description:
        "A diverse team of experts dedicated to your brand's success.",
    },
  ];

  return (
    <section id="about" ref={ref} className="py-32 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-sm uppercase tracking-wider text-pink-500 mb-4 font-semibold">
              About Whyshypro
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              We Are More Than an Agency.
              <br />
              <span className="text-gray-400">
                We Are Your Growth Partner.
              </span>
            </h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              At Whyshypro, we blend strategic thinking with creative brilliance
              to build brands that stand out, connect deeply, and drive real
              business results.
            </p>
          </motion.div>

          {/* Cards with Holographic Effect */}
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="holo-card p-8 bg-gray-50 border border-gray-100 rounded-2xl"
              >
                <div className="w-14 h-14 bg-pink-100 rounded-xl flex items-center justify-center mb-6">
                  <value.icon size={28} className="text-pink-500" />
                </div>

                <h4 className="text-2xl font-bold mb-3 text-gray-900">
                  {value.title}
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-gradient-to-br from-pink-50 to-purple-50 border border-pink-100 rounded-2xl p-12 text-center"
          >
            <h4 className="text-3xl font-bold mb-4 text-gray-900">
              Our Mission
            </h4>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              To empower brands with transformative marketing strategies and
              creative solutions that not only meet today's challenges but
              anticipate tomorrow's opportunities.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}