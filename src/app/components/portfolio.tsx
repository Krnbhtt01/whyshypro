import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';


// import project2 from '../../assets/project2.jpg';
// import project3 from '../../assets/project3.jpg';


export function Portfolio() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [activeFilter, setActiveFilter] = useState('all');

  const filters = ['all', 'betting', 'food', 'music'];

  const projects = [
    {
      title: '1Win',
      category: 'betting',
      description: 'Data-driven campaign management for optimized user acquisition.',
      // color: 'from-blue-400 to-cyan-400',
      image: 'https://media.licdn.com/dms/image/v2/D4E22AQGItsZBruMNlg/feedshare-shrink_800/B4EZaHPkhoHYAU-/0/1746025728575?e=2147483647&v=beta&t=3l2aczU5YpRakvVVJLbIOTluHYjGMaWRoO4y5119bZk',
    },
    {
      title: 'TATA Drink',
      category: 'food',
      description: 'Digital marketing campaign that increased engagement by 340%',
      // color: 'from-green-400 to-emerald-400',
      image: 'https://www.panchamrutha.com/cdn/shop/files/481971607_982742670621385_7610199043803131054_n.jpg?v=1769262313',
    },
    {
      title: 'Nutralite Butter',
      category: 'food',
      description: 'Award-winning product launch video with 2M+ views',
      color: 'from-yellow-400 to-light-yellow-400',
      image: 'https://www.nutralite.com/wp-content/uploads/2024/05/doodhshakti-buy-now.jpg',
    },
    {
      title: 'SONY Music',
      category: 'music',
      description: 'End-to-end digital song promotion with measurable growth results.',
      color: 'from-orange-300 to-red-400',
      image: 'https://i1.sndcdn.com/avatars-000143148365-6z54dt-t1080x1080.jpg',
    },
    {
      title: '1XBET',
      category: 'betting',
      description: 'Strategic digital promotion campaign focused on user acquisition and engagement',
      // color: 'from-teal-400 to-blue-400',
      image: 'https://assets.goal.com/images/v3/blt447f426271761b88/1xBet%20Mobile%20App%20Ghana.jpg',
    },
    {
      title: 'MELBET',
      category: 'betting',
      description: 'Strategic brand amplification through targeted performance marketing.',
      // color: 'from-indigo-400 to-purple-400',
      image: 'https://melbet-zambia.com/wp-content/uploads/2025/10/What-is-Melbet_-Key-Information-for-Zambian-Players.jpg',
    },
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="work" ref={ref} className="py-32 bg-white relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm uppercase tracking-wider text-pink-500 mb-4 font-semibold">Portfolio</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            Work That Speaks
            <br />
            <span className="text-gray-400">Louder Than Words</span>
          </h3>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our recent projects and see how we've helped brands make their mark.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {/* Background Image */}
              <ImageWithFallback 
                src={project.image} 
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-70 group-hover:opacity-80 transition-all duration-300`} />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end transform group-hover:translate-y-0 transition-transform duration-300">
                <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs uppercase tracking-wider text-white/90 font-semibold">
                      {project.category}
                    </span>
                    <ExternalLink size={14} className="text-white/90 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-2">
                    {project.title}
                  </h4>
                  <p className="text-white/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="absolute top-4 right-4 w-12 h-12 bg-white/20 rounded-full backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110">
                <ExternalLink size={20} className="text-white" />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <a
            href="#contact"
            className="inline-block px-8 py-4 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white rounded-full font-medium transition-all duration-200 hover:scale-105 shadow-lg"
          >
            Start Your Project
          </a>
        </motion.div>
      </div>
    </section>
  );
}