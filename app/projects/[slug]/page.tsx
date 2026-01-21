import { notFound } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, Github, ExternalLink } from 'lucide-react'
import Section from '@/components/Section'
import { getProjectBySlug } from '@/data/projects'

interface ProjectPageProps {
  params: {
    slug: string
  }
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = getProjectBySlug(params.slug)

  if (!project) {
    notFound()
  }

  return (
    <div className="pt-16">
      {/* Hero Banner */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 gradient-soft opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-purple-400 transition-colors mb-8"
          >
            <ArrowLeft size={20} />
            Back to Projects
          </Link>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-gray-900 dark:text-white"
          >
            {project.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-8 max-w-3xl"
          >
            {project.hook}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-4"
          >
            {project.category.map((cat) => (
              <span
                key={cat}
                className="px-4 py-2 rounded-full glass border border-white/20 text-sm font-medium"
              >
                {cat}
              </span>
            ))}
            {project.metric && (
              <span className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-medium">
                {project.metric.label}: {project.metric.value}
              </span>
            )}
          </motion.div>
          {(project.githubUrl || project.liveUrl) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex gap-4 mt-8"
            >
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass border border-white/20 hover:bg-white/20 transition-all"
                >
                  <Github size={20} />
                  GitHub
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass border border-white/20 hover:bg-white/20 transition-all"
                >
                  <ExternalLink size={20} />
                  Live Demo
                </a>
              )}
            </motion.div>
          )}
        </div>
      </section>

      {/* Case Study Content */}
      <Section>
        <div className="max-w-4xl mx-auto space-y-16">
          {/* Problem */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              Problem
            </h2>
            <div className="glass rounded-2xl p-8">
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                {project.problem}
              </p>
            </div>
          </motion.section>

          {/* Approach */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              Approach
            </h2>
            <div className="glass rounded-2xl p-8">
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                {project.approach}
              </p>
            </div>
          </motion.section>

          {/* System Diagram Placeholder */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              System Architecture
            </h2>
            <div className="glass rounded-2xl p-8">
              <svg
                viewBox="0 0 800 400"
                className="w-full h-auto"
                aria-label="System architecture diagram"
              >
                <rect
                  x="50"
                  y="150"
                  width="150"
                  height="100"
                  rx="8"
                  fill="rgba(139, 92, 246, 0.2)"
                  stroke="rgba(139, 92, 246, 0.5)"
                  strokeWidth="2"
                />
                <text
                  x="125"
                  y="205"
                  textAnchor="middle"
                  className="fill-gray-700 dark:fill-gray-300 text-sm font-medium"
                >
                  Input Layer
                </text>
                <rect
                  x="275"
                  y="150"
                  width="150"
                  height="100"
                  rx="8"
                  fill="rgba(236, 72, 153, 0.2)"
                  stroke="rgba(236, 72, 153, 0.5)"
                  strokeWidth="2"
                />
                <text
                  x="350"
                  y="205"
                  textAnchor="middle"
                  className="fill-gray-700 dark:fill-gray-300 text-sm font-medium"
                >
                  Processing
                </text>
                <rect
                  x="500"
                  y="150"
                  width="150"
                  height="100"
                  rx="8"
                  fill="rgba(59, 130, 246, 0.2)"
                  stroke="rgba(59, 130, 246, 0.5)"
                  strokeWidth="2"
                />
                <text
                  x="575"
                  y="205"
                  textAnchor="middle"
                  className="fill-gray-700 dark:fill-gray-300 text-sm font-medium"
                >
                  Output Layer
                </text>
                <line
                  x1="200"
                  y1="200"
                  x2="275"
                  y2="200"
                  stroke="rgba(139, 92, 246, 0.5)"
                  strokeWidth="2"
                  markerEnd="url(#arrowhead)"
                />
                <line
                  x1="425"
                  y1="200"
                  x2="500"
                  y2="200"
                  stroke="rgba(236, 72, 153, 0.5)"
                  strokeWidth="2"
                  markerEnd="url(#arrowhead)"
                />
                <defs>
                  <marker
                    id="arrowhead"
                    markerWidth="10"
                    markerHeight="10"
                    refX="9"
                    refY="3"
                    orient="auto"
                  >
                    <polygon points="0 0, 10 3, 0 6" fill="rgba(139, 92, 246, 0.5)" />
                  </marker>
                </defs>
              </svg>
            </div>
          </motion.section>

          {/* Results */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              Results
            </h2>
            <div className="glass rounded-2xl p-8">
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                {project.results}
              </p>
            </div>
          </motion.section>

          {/* Gallery Placeholder */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              Gallery
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="aspect-video glass rounded-xl flex items-center justify-center"
                >
                  <span className="text-gray-400 dark:text-gray-600">Image {i}</span>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Learnings */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              Learnings
            </h2>
            <div className="glass rounded-2xl p-8">
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                {project.learnings}
              </p>
            </div>
          </motion.section>
        </div>
      </Section>
    </div>
  )
}
