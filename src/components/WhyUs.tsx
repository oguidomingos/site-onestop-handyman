import { Award, Clock, ThumbsUp, ShieldCheck } from 'lucide-react'

const reasons = [
  {
    icon: <Award className="w-7 h-7" />,
    title: 'BBB Listed & 5-Star Rated',
    description:
      'Better Business Bureau listed and 5-star rated on HomeAdvisor. Our reputation is built on consistent quality and customer satisfaction.',
  },
  {
    icon: <ThumbsUp className="w-7 h-7" />,
    title: 'One Stop — All Trades',
    description:
      'Why call five different contractors? From plumbing to painting, electrical to remodeling — one call gets it all handled by one trusted team.',
  },
  {
    icon: <ShieldCheck className="w-7 h-7" />,
    title: 'Honest & Transparent',
    description:
      'Upfront quotes with no hidden fees. We explain the work, give you a fair price, and deliver exactly what we promise. Every time.',
  },
  {
    icon: <Clock className="w-7 h-7" />,
    title: 'Prompt & Professional',
    description:
      'We show up on time, work efficiently, and keep your home clean. Your schedule matters and we respect it from start to finish.',
  },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-brand-400 text-sm font-semibold uppercase tracking-wider">
            Why Choose Us
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
            Tucson&apos;s Trusted Handyman
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="flex gap-5 bg-dark-800/50 border border-dark-700/50 rounded-xl p-6 sm:p-8"
            >
              <div className="shrink-0 w-14 h-14 bg-brand-500/10 rounded-xl flex items-center justify-center text-brand-400">
                {reason.icon}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">{reason.title}</h3>
                <p className="text-sm text-dark-400 leading-relaxed">{reason.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
