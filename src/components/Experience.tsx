import { Briefcase, Calendar } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: 'Digital Marketing SEO Executive',
      company: 'Ibridge.Digital',
      period: 'Oct 2020 - Present',
      achievements: [
        'Managed paid social campaigns with significant advertising budgets, delivering excellent results and 360° marketing solutions',
        'Compiled, reviewed, and communicated monthly and quarterly quantitative reports on digital performance',
        'Used analytics to capture key site performance metrics to measure, test, and improve website conversion rates with new user experience acquisition',
        'Conducted comprehensive competitor strategy and analysis to identify market opportunities',
      ],
    },
    {
      role: 'Social Media Coordinator',
      company: 'Methodist Engineering College, Hyderabad',
      period: 'Dec 2019 - Aug 2020',
      achievements: [
        'Managed all social events for the college, coordinating with multiple stakeholders',
        'Developed and executed social media strategies across college platforms',
        'Increased engagement and brand visibility through targeted content campaigns',
      ],
    },
    {
      role: 'Junior Software Engineer',
      company: 'Hathority, LLC',
      period: 'Mar 2017 - Apr 2018',
      achievements: [
        'Developed SEO-optimized content to increase organic search engine page rankings',
        'Delivered end-to-end SEO solutions including on-page optimization, meta management, and technical SEO',
        'Managed off-page activities including quality backlink acquisition and social link building',
        'Collaborated with content writers to implement keyword strategies for improved SEO rankings',
        'Handled on-page errors including duplicate content, redirections, and technical issues',
        'Conducted frequent website analysis, keyword rankings monitoring, and competition analysis',
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-slate-900 mb-12">Professional Experience</h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-white border-l-4 border-blue-600 pl-6 pr-6 py-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex flex-wrap items-start justify-between mb-4 gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-1">{exp.role}</h3>
                  <div className="flex items-center gap-2 text-blue-600">
                    <Briefcase className="w-5 h-5" />
                    <span className="font-semibold">{exp.company}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Calendar className="w-5 h-5" />
                  <span className="font-medium">{exp.period}</span>
                </div>
              </div>

              <ul className="space-y-3">
                {exp.achievements.map((achievement, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-700">
                    <span className="text-blue-600 mt-1.5 flex-shrink-0">•</span>
                    <span className="leading-relaxed">{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
