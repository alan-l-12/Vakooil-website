import { Feature } from '@/types'

const features: Feature[] = [
  {
    id: '1',
    icon: '⚡',
    title: 'High Performance',
    description: 'Advanced formula for maximum engine protection',
  },
  {
    id: '2',
    icon: '🛡️',
    title: 'Engine Protection',
    description: 'Superior wear protection for long engine life',
  },
  {
    id: '3',
    icon: '🌡️',
    title: 'Temperature Control',
    description: 'Optimal performance in extreme conditions',
  },
]

export default function Features() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-secondary">
          Why Choose <span className="text-primary">Vako Oil</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-secondary">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
