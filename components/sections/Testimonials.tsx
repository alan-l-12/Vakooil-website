import { Testimonial } from '@/types'

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Karim R.',
    text: 'Vako Oil has never let me down. Even after track days in extreme heat, oil analysis shows minimal breakdown!',
    rating: 5,
  },
  {
    id: '2',
    name: 'Omar T.',
    text: 'We recommend Vako Oil to all our customers now. It works equally well for compact cars and heavy-duty trucks.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Hassan A.',
    text: 'My 1985 Mercedes requires special care, and Vako Oil provides the heavy-duty protection older engines need.',
    rating: 5,
  },
]


export default function Testimonials() {
  return (
    <section className="py-16 px-4 bg-secondary text-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          What Our <span className="text-primary">Customers</span> Say
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-gray-800 p-6 rounded-lg">
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-primary text-xl">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-gray-300 mb-4 italic">&quot;{testimonial.text}&quot;</p>
              <p className="font-bold text-primary">{testimonial.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
