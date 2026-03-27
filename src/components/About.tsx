import { Home, MapPin, Award } from 'lucide-react'

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-dark-900/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <span className="text-brand-400 text-sm font-semibold uppercase tracking-wider">
              About
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
              Meet Arcadio Rodriguez
            </h2>
            <p className="mt-6 text-dark-300 leading-relaxed">
              Arcadio Raul Rodriguez founded One Stop Handyman Service with a clear
              mission: give Tucson homeowners a single, reliable point of contact for
              every home repair and remodeling need.
            </p>
            <p className="mt-4 text-dark-300 leading-relaxed">
              With years of hands-on experience across multiple trades, Arcadio and his
              team deliver the kind of craftsmanship that earns 5-star reviews and BBB
              recognition. From a leaky faucet to a full kitchen remodel, every project
              gets the same level of care and attention.
            </p>

            <div className="mt-8 flex flex-wrap gap-6">
              <div className="flex items-center gap-3 text-dark-300">
                <Award className="w-5 h-5 text-brand-400" />
                <span>BBB Listed</span>
              </div>
              <div className="flex items-center gap-3 text-dark-300">
                <MapPin className="w-5 h-5 text-brand-400" />
                <span>Tucson, AZ</span>
              </div>
              <div className="flex items-center gap-3 text-dark-300">
                <Home className="w-5 h-5 text-brand-400" />
                <span>Full-Service Remodeling</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square bg-dark-800 rounded-2xl border border-dark-700/50 flex items-center justify-center overflow-hidden">
              <div className="text-center p-8">
                <div className="w-24 h-24 bg-brand-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Home className="w-12 h-12 text-brand-400" />
                </div>
                <p className="text-2xl font-bold text-white">One Stop</p>
                <p className="text-lg font-semibold text-brand-400">Handyman Service</p>
                <p className="mt-2 text-dark-400 text-sm">
                  One call. All trades. Done right.
                </p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-brand-500/5 rounded-2xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
