import { motion } from 'framer-motion'

interface SkillBadgeProps {
  skill: string
  index?: number
}

export default function SkillBadge({ skill, index = 0 }: SkillBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="px-6 py-3 rounded-full glass border border-white/20 text-sm font-medium text-gray-700 dark:text-gray-300 hover:border-purple-300 dark:hover:border-purple-600 transition-colors"
    >
      {skill}
    </motion.div>
  )
}
