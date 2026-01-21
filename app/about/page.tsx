import { motion } from 'framer-motion'
import Section from '@/components/Section'
import SkillBadge from '@/components/SkillBadge'

const values = [
  'Ethical AI development and responsible innovation',
  'Bridging technical excellence with creative expression',
  'Building accessible and inclusive technology',
  'Continuous learning and experimentation',
  'Collaboration across disciplines',
]

const timeline = [
  {
    year: '2024',
    title: 'Senior Creative ML Engineer',
    company: 'AI Innovation Lab',
    description: 'Leading projects in generative media and real-time AI systems',
  },
  {
    year: '2022',
    title: 'ML Engineer',
    company: 'Creative Tech Studio',
    description: 'Developed computer vision and audio processing systems for interactive installations',
  },
  {
    year: '2020',
    title: 'Research Assistant',
    company: 'University ML Lab',
    description: 'Focused on neural style transfer and creative applications of deep learning',
  },
  {
    year: '2019',
    title: 'BS Computer Science',
    company: 'University',
    description: 'Specialized in machine learning and human-computer interaction',
  },
]

const toolStack = [
  'Python',
  'PyTorch',
  'TensorFlow',
  'JavaScript/TypeScript',
  'Next.js',
  'React',
  'Three.js',
  'WebGL',
  'Docker',
  'Kubernetes',
  'AWS',
  'GCP',
  'PostgreSQL',
  'Redis',
  'Git',
  'MLflow',
  'Weights & Biases',
]

export default function AboutPage() {
  return (
    <div className="pt-16">
      <Section className="pt-20">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-gray-900 dark:text-white">
              About
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Exploring the intersection of AI, creativity, and human experience
            </p>
          </motion.div>

          {/* Split Layout: Portrait + Bio */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
            {/* Portrait Placeholder */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative"
            >
              <div className="aspect-[3/4] glass rounded-2xl flex items-center justify-center overflow-hidden">
                <span className="text-gray-400 dark:text-gray-600 text-lg">Portrait Photo</span>
              </div>
            </motion.div>

            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col justify-center"
            >
              <div className="glass rounded-2xl p-8">
                <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Bio</h2>
                <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
                  <p>
                    I'm a Creative ML Engineer and AI Experience Designer dedicated to building
                    systems that understand context, generate compelling outputs, and engage users
                    on both intellectual and emotional levels.
                  </p>
                  <p>
                    My work spans computer vision, generative AI, audio processing, and interactive
                    design. I believe technology should feel magical without losing its transparency,
                    and that the best AI experiences emerge from deep collaboration between
                    algorithms and human intuition.
                  </p>
                  <p>
                    When I'm not coding, I'm exploring new creative mediums, contributing to
                    open-source projects, or experimenting with emerging technologies that push the
                    boundaries of what's possible.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* What I Care About */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-20"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-gray-900 dark:text-white">
              What I Care About
            </h2>
            <div className="glass rounded-2xl p-8 md:p-12">
              <ul className="space-y-4">
                {values.map((value, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <span className="text-purple-400 mt-1">→</span>
                    <span className="text-lg text-gray-700 dark:text-gray-300">{value}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.section>

          {/* Timeline */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-20"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-gray-900 dark:text-white">
              Timeline
            </h2>
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-400 via-pink-400 to-blue-400 transform md:-translate-x-1/2" />

              <div className="space-y-12">
                {timeline.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="relative flex items-start gap-6"
                  >
                    {/* Timeline Dot */}
                    <div className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 border-4 border-white dark:border-gray-900 transform md:-translate-x-1/2 -translate-y-1 z-10" />

                    {/* Content */}
                    <div
                      className={`flex-1 ${
                        index % 2 === 0 ? 'md:mr-auto md:pr-8 md:pl-0 pl-20' : 'md:ml-auto md:pl-8 md:pr-0 pl-20 md:text-right'
                      }`}
                    >
                      <div className="glass rounded-2xl p-6">
                        <div className="text-sm font-semibold text-purple-400 mb-2">
                          {item.year}
                        </div>
                        <h3 className="text-xl font-bold mb-1 text-gray-900 dark:text-white">
                          {item.title}
                        </h3>
                        <div className="text-sm text-purple-400 mb-2">{item.company}</div>
                        <p className="text-gray-700 dark:text-gray-300">{item.description}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Tool Stack */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-gray-900 dark:text-white">
              Tool Stack
            </h2>
            <div className="flex flex-wrap gap-4 justify-center">
              {toolStack.map((tool, index) => (
                <SkillBadge key={tool} skill={tool} index={index} />
              ))}
            </div>
          </motion.section>
        </div>
      </Section>
    </div>
  )
}
