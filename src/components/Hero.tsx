import { Phone, Star, Award } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative pt-28 sm:pt-36 pb-20 sm:pb-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-500/5 via-transparent to-transparent" />
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-500/8 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-brand-500/10 border border-brand-500/20 text-brand-300 text-sm font-medium px-4 py-2 rounded-full mb-6">
            <Award className="w-4 h-4" />
            BBB Listed &middot; 5-Star HomeAdvisor &middot; Tucson, AZ
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight tracking-tight">
            One Stop for{' '}
            <span className="text-brand-400">Every Home Project</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-dark-300 max-w-2xl mx-auto leading-relaxed">
            Professional handyman and remodeling services in Tucson, AZ.
            From quick repairs to full renovations &mdash; we do it all, and we do it right.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:5208911004"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-400 text-white font-bold text-lg px-8 py-4 rounded-xl transition-colors shadow-lg shadow-brand-500/20"
            >
              <Phone className="w-5 h-5" />
              Get a Free Estimate
            </a>
            <a
              href="#services"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-dark-800 hover:bg-dark-700 text-white font-semibold text-lg px-8 py-4 rounded-xl border border-dark-600 transition-colors"
            >
              View Services
            </a>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6 text-sm text-dark-400">
            <div className="flex items-center gap-1">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-brand-400 text-brand-400" />
                ))}
              </div>
              <span className="ml-1 text-dark-200">5-Star HomeAdvisor</span>
            </div>
            <span className="hidden sm:block text-dark-600">|</span>
            <span className="hidden sm:block">BBB Listed Business</span>
          </div>
        </div>
      </div>
    </section>
  )
}
