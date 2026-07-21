import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { useForm } from 'react-hook-form';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

interface ContactFormData {
  name: string;
  email: string;
  company: string;
  message: string;
}

export function Contact() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>();

  // ✅ MAIN EMAIL LOGIC
  const onSubmit = (data: ContactFormData) => {
    const gmailUrl =
      `https://mail.google.com/mail/?view=cm&fs=1` +
      `&to=Brands@whyshypromedia.com` +
      `&su=${encodeURIComponent('New Contact Inquiry - Whyshypro')}` +
      `&body=${encodeURIComponent(
        `Name: ${data.name}\n` +
        `Email: ${data.email}\n` +
        `Company: ${data.company || 'N/A'}\n\n` +
        `Message:\n${data.message}`
      )}`;

    window.open(gmailUrl, '_blank');
  };


  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'Brands@whyshypromedia.com',
      href: 'mailto:Brands@whyshypromedia.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 8076746196',
      href: 'tel:+918076746196',
    },
    {
      icon: MapPin,
      label: 'Office',
      value: 'V3s, nirman vihar, 2nd floor 201 Near metro station',
      href: null,
    },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className="py-32 bg-gray-50 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-pink-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-sm uppercase tracking-wider text-pink-500 mb-4 font-semibold">
            Get In Touch
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            Let's Create Something
            <br />
            <span className="bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">
              Amazing Together
            </span>
          </h3>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to elevate your brand? Drop us a line and let's start the conversation.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* FORM */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700">
                  Your Name *
                </label>
                <input
                  {...register('name', { required: 'Name is required' })}
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-pink-100 focus:border-pink-400"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700">
                  Email Address *
                </label>
                <input
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address',
                    },
                  })}
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-pink-100 focus:border-pink-400"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700">
                  Company
                </label>
                <input
                  {...register('company')}
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-pink-100 focus:border-pink-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700">
                  Message *
                </label>
                <textarea
                  {...register('message', { required: 'Message is required' })}
                  rows={5}
                  className="w-full px-4 py-3 border rounded-lg resize-none focus:ring-2 focus:ring-pink-100 focus:border-pink-400"
                  placeholder="Tell us about your project..."
                />
                {errors.message && (
                  <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white rounded-lg font-medium flex items-center justify-center gap-2 shadow-lg"
              >
                Send via Email <Send size={18} />
              </button>
            </form>
          </motion.div>

          {/* CONTACT INFO */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h4 className="text-2xl font-bold mb-6">Contact Information</h4>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                      <info.icon className="text-pink-500" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">{info.label}</div>
                      {info.href ? (
                        <a href={info.href} className="hover:text-pink-500">
                          {info.value}
                        </a>
                      ) : (
                        <div>{info.value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-8">
              <h4 className="text-2xl font-bold mb-4">Business Hours</h4>
              <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p>Saturday: 10:00 AM - 4:00 PM</p>
              <p>Sunday: Closed</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
