import { Search, Share2, Target, TrendingUp, DollarSign, Users, MapPin, Calendar } from 'lucide-react';

export default function Expertise() {
  const skills = [
    {
      icon: Search,
      title: 'SEO Optimization',
      description: 'Complete on-page, off-page, and technical SEO including meta optimization, link building, and site performance.',
    },
    {
      icon: Share2,
      title: 'Social Media Marketing',
      description: 'Strategic social media campaigns with proven engagement growth across Facebook, Instagram, and LinkedIn.',
    },
    {
      icon: Target,
      title: 'Paid Campaign Management',
      description: 'Expert management of paid social campaigns delivering excellent ROI with significant advertising budgets.',
    },
    {
      icon: Users,
      title: 'Lead Generation',
      description: 'High-quality lead generation campaigns optimized for conversion and business growth.',
    },
    {
      icon: TrendingUp,
      title: 'Competitor Analysis',
      description: 'In-depth competitor strategy analysis and keyword research to identify market opportunities.',
    },
    {
      icon: DollarSign,
      title: 'Budget Allocation',
      description: 'Strategic budget management and performance tracking to maximize marketing spend efficiency.',
    },
    {
      icon: MapPin,
      title: 'Google My Business',
      description: 'Local SEO optimization and GMB management for enhanced local search visibility.',
    },
    {
      icon: Calendar,
      title: 'Funnel Optimization',
      description: 'Conversion rate optimization and user experience improvements to increase website performance.',
    },
  ];

  return (
    <section id="expertise" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">Core Expertise</h2>
        <p className="text-xl text-slate-600 mb-12">
          Comprehensive digital marketing capabilities to drive your business forward
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg hover:shadow-lg transition-shadow border border-slate-200"
            >
              <skill.icon className="w-10 h-10 text-blue-600 mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">{skill.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
