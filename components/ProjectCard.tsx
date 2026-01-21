import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Project } from '@/data/projects'

interface ProjectCardProps {
  project: Project
  index?: number
}

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <Link
        href={`/projects/${project.slug}`}
        className="block h-full"
        aria-label={`View ${project.title} case study`}
      >
        <div className="glass rounded-2xl p-6 h-full transition-all duration-300 hover:shadow-xl hover:scale-[1.02] border border-white/20">
          <div className="flex items-start justify-between mb-4">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-purple-400 transition-colors">
              {project.title}
            </h3>
            {project.metric && (
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 text-purple-700 dark:text-purple-300">
                {project.metric.label}: {project.metric.value}
              </span>
            )}
          </div>
          
          <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
            {project.hook}
          </p>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {project.category.slice(0, 3).map((cat) => (
              <span
                key={cat}
                className="px-2 py-1 text-xs rounded-md bg-white/50 dark:bg-black/50 text-gray-700 dark:text-gray-300"
              >
                {cat}
              </span>
            ))}
          </div>
          
          <div className="flex items-center text-sm font-medium text-purple-600 dark:text-purple-400 group-hover:gap-2 transition-all">
            View Case Study
            <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
