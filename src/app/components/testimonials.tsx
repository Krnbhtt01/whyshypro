import { motion } from 'motion/react'
import { useInView } from 'react-intersection-observer'
import { Star, Quote } from 'lucide-react'

export function Testimonials() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const testimonials = [
    {
      name: 'Anjali Gupta',
      role: 'CMO, Triller',
      content:
        'Whyshypro transformed our brand from good to exceptional. Their strategic approach and creative execution exceeded all our expectations.',
      rating: 5,
      image: '/images/clients/annu.jpg',
    },
    {
      name: 'Steve',
      role: 'Marketing Director, 1W',
      content:
        "The team at Whyshypro doesn't just deliver projects—they deliver results. Our engagement metrics skyrocketed after partnering with them.",
      rating: 5,
      image: '/images/clients/steve-new.jpg',
    },
    {
      name: 'Vyom Malhotra',
      role: 'Brand Executive, Tata Energy Drink',
      content:
        'Working with Whyshypro was a game-changer for our business. They understood our vision and brought it to life in ways we never imagined.',
      rating: 5,
      image: '/images/clients/vyom.jpg',
    },
  ]

  return (
    <section
      id="testimonials"
      ref={ref}
      className="py-32 bg-white relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-pink-100/50 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-100/50 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-sm uppercase tracking-wider text-pink-500 mb-4 font-semibold">
            Testimonials
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            What Our Clients
            <br />
            <span className="bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">
              Are Saying
            </span>
          </h3>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it—hear from the brands we've helped grow.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative bg-gray-50 border border-gray-100 rounded-2xl p-8 hover:border-pink-200 hover:shadow-xl transition-all duration-300"
            >
              <Quote
                className="absolute top-8 right-8 text-pink-200"
                size={48}
              />

              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-pink-500 text-pink-500"
                  />
                ))}
              </div>

              <p className="text-gray-700 mb-8 leading-relaxed relative z-10">
                "{testimonial.content}"
              </p>

              {/* Avatar */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-pink-500"
                />
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
