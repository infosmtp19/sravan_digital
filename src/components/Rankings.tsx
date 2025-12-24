import { Trophy, TrendingUp } from 'lucide-react';

export default function Rankings() {
  const projects = [
    {
      name: 'Jyothismathi Group Of Institutions',
      keywords: [
        { term: 'Karimnagar Engineering College', position: 1 },
        { term: 'Karimnagar B Tech Colleges', position: 1 },
        { term: 'Autonomous College in Karimnagar', position: 1 },
        { term: 'Best Engineering Colleges In Karimnagar', position: 1 },
        { term: 'Engineering Colleges In Karimnagar', position: 1 },
      ],
    },
    {
      name: 'Dr. Vennela Skin and Hair Care',
      keywords: [
        { term: 'Hair Loss Treatment in Peerzadiguda', position: 1 },
        { term: 'Chemical Peel Treatment In Peerzadiguda', position: 1 },
        { term: 'Dermatologist in Peerzadiguda', position: 2 },
        { term: 'Best Skin Specialist in Peerzadiguda', position: 2 },
        { term: 'Best Skin Care Clinic Near Medipally', position: 3 },
      ],
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">SEO Success Stories</h2>
        <p className="text-xl text-slate-600 mb-12">
          Top keyword rankings achieved for clients in education and healthcare
        </p>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-lg p-8 border border-slate-200"
            >
              <div className="flex items-start gap-3 mb-6">
                <Trophy className="w-8 h-8 text-blue-600 flex-shrink-0" />
                <h3 className="text-2xl font-bold text-slate-900">{project.name}</h3>
              </div>

              <div className="space-y-3">
                {project.keywords.map((keyword, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-lg p-4 flex items-center justify-between hover:shadow-md transition-shadow"
                  >
                    <span className="text-slate-700 font-medium">{keyword.term}</span>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-green-600" />
                      <span className="text-2xl font-bold text-blue-600">#{keyword.position}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
