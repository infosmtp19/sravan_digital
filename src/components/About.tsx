import { Target, Users, Award } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-slate-900 mb-12">About Me</h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-lg text-slate-700 leading-relaxed mb-6">
              Marketing professional with extensive experience in data-driven marketing campaigns,
              strategies, and performance monitoring. With 4.5 years of experience across education
              and lead generation sectors, I have a proven track record in delivering consistent
              profit growth for business websites through high-quality traffic.
            </p>

            <p className="text-lg text-slate-700 leading-relaxed mb-6">
              I specialize in comprehensive digital marketing solutions, focusing on SEO optimization,
              social media marketing, and conversion rate optimization. My approach combines technical
              expertise with strategic thinking to drive measurable business outcomes.
            </p>

            <p className="text-lg text-slate-700 leading-relaxed">
              Dedicated to assisting organizations in creating and executing marketing strategies
              that drive brand awareness and sustainable business growth.
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-blue-50 p-6 rounded-lg">
              <div className="flex items-start gap-4">
                <Target className="w-8 h-8 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Domain Expertise</h3>
                  <p className="text-slate-700">
                    Deep expertise in education and healthcare sectors, understanding unique
                    challenges and opportunities in these industries.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <div className="flex items-start gap-4">
                <Users className="w-8 h-8 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Quality Focus</h3>
                  <p className="text-slate-700">
                    Committed to driving business growth through quality traffic and strategic
                    conversion optimization rather than vanity metrics.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <div className="flex items-start gap-4">
                <Award className="w-8 h-8 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Data-Driven Approach</h3>
                  <p className="text-slate-700">
                    Every decision backed by analytics and performance metrics to ensure
                    continuous improvement and ROI optimization.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
