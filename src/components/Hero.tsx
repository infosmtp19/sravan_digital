import { TrendingUp, BarChart3 } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-blue-600 p-3 rounded-lg">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <span className="text-blue-600 font-semibold text-lg">Digital Marketing Analyst</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
            M Sravan Kumar
          </h1>

          <p className="text-2xl md:text-3xl text-slate-700 mb-8 font-light">
            Driving Business Growth Through Data-Driven Marketing Strategies
          </p>

          <div className="flex items-start gap-4 mb-10">
            <BarChart3 className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
            <p className="text-lg text-slate-600 leading-relaxed">
              4.5+ years of proven expertise in SEO, Performance Marketing, and Lead Generation.
              Specializing in delivering measurable ROI through quality traffic and conversion optimization
              for education and healthcare sectors.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => scrollToSection('portfolio')}
              className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
            >
              View Portfolio
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-slate-50 transition-colors border-2 border-blue-600"
            >
              Contact Me
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
