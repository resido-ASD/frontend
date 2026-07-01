import React from 'react'
import { FeatureCard } from './FeatureCard'
import { features } from '@/Domain/Constants/features'

export const FeaturesSection: React.FC = () => {
  return (
    <section className="py-12 px-4">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-800 mb-3">Key Features</h2>
        <p className="text-slate-500 text-base max-w-xl mx-auto">
          Everything you need to manage your residential complex efficiently
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {features.map((feature) => (
          <FeatureCard
            key={feature.title}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
    </section>
  )
}