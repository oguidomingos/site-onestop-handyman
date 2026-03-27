import { Star, Quote } from 'lucide-react'

interface Testimonial {
  name: string
  text: string
  rating: number
}

const testimonials: Testimonial[] = [
  {
    name: 'Jennifer H.',
    text: 'Arcadio remodeled our guest bathroom and it looks amazing. He was professional from the estimate through the final walkthrough. Fair pricing, excellent work, and he cleaned up every day. Truly a one-stop shop!',
    rating: 5,
  },
  {
    name: 'Robert & Linda S.',
    text: 'We have used One Stop Handyman for multiple projects — painting, electrical, and plumbing fixes. Every time, the work is top quality and on schedule. So nice to have one reliable person to call for everything.',
    rating: 5,
  },
  {
    name: 'David M.',
    text: 'Had several repairs after moving into an older Tucson home. Arcadio handled drywall, door replacements, and a ceiling fan install all in one visit. Great prices and outstanding craftsmanship. Highly recommend.',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="reviews" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-brand-400 text-sm font-semibold uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
            What Our Customers Say
          </h2>
          <p className="mt-4 text-dark-300">
            5-star rated on HomeAdvisor. Tucson homeowners trust One Stop Handyman.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((review) => (
            <div
              key={review.name}
              className="bg-dark-800/50 border border-dark-700/50 rounded-xl p-6 sm:p-8 flex flex-col"
            >
              <Quote className="w-8 h-8 text-brand-500/30 mb-4" />
              <p className="text-dark-300 leading-relaxed flex-1">{review.text}</p>
              <div className="mt-6 pt-4 border-t border-dark-700/50 flex items-center justify-between">
                <span className="font-semibold text-white">{review.name}</span>
                <div className="flex gap-0.5">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-400 text-brand-400" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
