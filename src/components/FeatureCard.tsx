import { ReactNode } from 'react'

interface FeatureCardProps {
  icon: ReactNode
  title: string
  description: string
}

export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="group bg-bg-card border border-border p-8 relative overflow-hidden transition-all duration-400 hover:border-accent hover:-translate-y-1">
      {/* Top accent line */}
      <div className="absolute top-0 left-0 w-full h-[3px] bg-accent scale-x-0 origin-left transition-transform duration-400 group-hover:scale-x-100" />

      {/* Icon */}
      <div className="w-12 h-12 flex items-center justify-center bg-accent-glow mb-6">
        <div className="text-accent">
          {icon}
        </div>
      </div>

      {/* Title */}
      <h3 className="font-display text-xl tracking-wider mb-3">
        {title}
      </h3>

      {/* Description */}
      <p className="text-text-secondary text-sm leading-relaxed">
        {description}
      </p>
    </div>
  )
}
