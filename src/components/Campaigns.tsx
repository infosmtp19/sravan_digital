import { TrendingUp, Eye, Users, Target } from 'lucide-react';

export default function Campaigns() {
  const campaigns = [
    {
      name: 'St Paul\'s',
      reach: '476,660',
      impressions: '2,473,890',
      leads: '842',
      objective: 'Lead Generation',
      sector: 'Education',
    },
    {
      name: 'Stanley',
      reach: '1,532,573',
      impressions: '3,131,780',
      leads: 'N/A',
      objective: 'Awareness',
      sector: 'Healthcare',
    },
    {
      name: 'Indus Valley International School',
      reach: '68,685',
      impressions: '176,483',
      leads: '77',
      objective: 'Lead Generation',
      sector: 'Education',
    },
  ];

  return (
    <section id="portfolio" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">Campaign Performance Highlights</h2>
        <p className="text-xl text-slate-600 mb-12">
          Proven results in education and healthcare sectors
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campaigns.map((campaign, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow overflow-hidden border border-slate-200"
            >
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
                <h3 className="text-xl font-bold mb-2">{campaign.name}</h3>
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  <span className="text-sm font-medium">{campaign.objective}</span>
                  <span className="ml-auto text-sm bg-blue-500 px-3 py-1 rounded-full">
                    {campaign.sector}
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Users className="w-5 h-5 text-blue-600" />
                    <span className="font-medium">Reach</span>
                  </div>
                  <span className="text-xl font-bold text-slate-900">{campaign.reach}</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Eye className="w-5 h-5 text-blue-600" />
                    <span className="font-medium">Impressions</span>
                  </div>
                  <span className="text-xl font-bold text-slate-900">{campaign.impressions}</span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                  <div className="flex items-center gap-2 text-slate-600">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    <span className="font-medium">Leads</span>
                  </div>
                  <span className="text-2xl font-bold text-green-600">{campaign.leads}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
