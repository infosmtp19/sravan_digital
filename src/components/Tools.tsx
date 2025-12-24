import { BarChart3, Search, Compass, Link } from 'lucide-react';

export default function Tools() {
  const tools = [
    {
      name: 'Google Analytics',
      icon: BarChart3,
      description: 'Performance tracking and user behavior analysis',
    },
    {
      name: 'Google Search Console',
      icon: Search,
      description: 'Search performance monitoring and optimization',
    },
    {
      name: 'Google Keyword Planner',
      icon: Compass,
      description: 'Keyword research and competition analysis',
    },
    {
      name: 'Ahrefs',
      icon: Link,
      description: 'Backlink analysis and SEO research',
    },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">Tools & Platforms</h2>
        <p className="text-xl text-slate-600 mb-12">
          Proficient in industry-leading digital marketing tools
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tools.map((tool, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 text-center hover:shadow-lg transition-shadow border border-slate-200"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <tool.icon className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{tool.name}</h3>
              <p className="text-sm text-slate-600">{tool.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
