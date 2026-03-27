import {
  Hammer,
  Paintbrush,
  Bath,
  Home,
  Wrench,
  Lightbulb,
} from 'lucide-react'

interface ServiceItem {
  icon: React.ReactNode
  title: string
  description: string
}

const services: ServiceItem[] = [
  {
    icon: <Home className="w-6 h-6" />,
    title: 'Kitchen & Bath Remodeling',
    description: 'Full kitchen and bathroom renovations. Countertops, cabinets, tile work, fixtures, and custom layouts that transform your space.',
  },
  {
    icon: <Paintbrush className="w-6 h-6" />,
    title: 'Interior & Exterior Painting',
    description: 'Professional painting with clean lines and durable finishes. Walls, trim, cabinets, stucco, and exterior touch-ups built for the Arizona sun.',
  },
  {
    icon: <Bath className="w-6 h-6" />,
    title: 'Plumbing Repairs',
    description: 'Leaky faucets, running toilets, pipe repairs, water heater maintenance, and fixture installations. Fast fixes before they become costly problems.',
  },
  {
    icon: <Lightbulb className="w-6 h-6" />,
    title: 'Electrical Work',
    description: 'Outlet installation, lighting upgrades, ceiling fan mounting, switch replacements, and minor electrical repairs done safely and to code.',
  },
  {
    icon: <Hammer className="w-6 h-6" />,
    title: 'General Home Repairs',
    description: 'Drywall patching, door repairs, shelf mounting, trim work, weather sealing, and every small fix your home needs.',
  },
  {
    icon: <Wrench className="w-6 h-6" />,
    title: 'Home Maintenance',
    description: 'Seasonal upkeep, preventive repairs, appliance installation, and ongoing maintenance to keep your Tucson home in top condition.',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-dark-900/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-brand-400 text-sm font-semibold uppercase tracking-wider">What We Do</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
            Handyman &amp; Remodeling Services
          </h2>
          <p className="mt-4 text-dark-300 max-w-2xl mx-auto">
            One call handles it all. From simple repairs to complete remodels,
            One Stop Handyman delivers quality craftsmanship across Tucson.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-dark-800/50 hover:bg-dark-800 border border-dark-700/50 hover:border-brand-500/30 rounded-xl p-6 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-brand-500/10 group-hover:bg-brand-500/20 rounded-lg flex items-center justify-center text-brand-400 mb-4 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{service.title}</h3>
              <p className="text-sm text-dark-400 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
