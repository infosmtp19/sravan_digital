import { Mail, Phone, Linkedin } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-slate-900 to-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Let's Drive Your Growth Together</h2>
          <p className="text-xl text-blue-100 mb-12">
            Ready to transform your digital marketing strategy? Let's discuss how data-driven
            campaigns can deliver measurable results for your business.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <a
              href="mailto:sravan.srinivas180@gmail.com"
              className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-colors"
            >
              <Mail className="w-8 h-8 mx-auto mb-3 text-blue-300" />
              <div className="font-semibold mb-1">Email</div>
              <div className="text-sm text-blue-100">sravan.srinivas180@gmail.com</div>
            </a>

            <a
              href="tel:+919640487180"
              className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-colors"
            >
              <Phone className="w-8 h-8 mx-auto mb-3 text-blue-300" />
              <div className="font-semibold mb-1">Phone</div>
              <div className="text-sm text-blue-100">+91 9640487180</div>
            </a>

            <a
              href="https://www.linkedin.com/in/sravan-kumar-358916194/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-colors"
            >
              <Linkedin className="w-8 h-8 mx-auto mb-3 text-blue-300" />
              <div className="font-semibold mb-1">LinkedIn</div>
              <div className="text-sm text-blue-100">Connect on LinkedIn</div>
            </a>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8">
            <h3 className="text-2xl font-bold mb-4">Available For</h3>
            <div className="flex flex-wrap justify-center gap-3">
              <span className="bg-blue-600 px-4 py-2 rounded-full text-sm font-medium">
                Full-Time Opportunities
              </span>
              <span className="bg-blue-600 px-4 py-2 rounded-full text-sm font-medium">
                Consulting Projects
              </span>
              <span className="bg-blue-600 px-4 py-2 rounded-full text-sm font-medium">
                Freelance Work
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/20 text-center text-blue-200">
        <p>© 2024 M Sravan Kumar. Digital Marketing Analyst.</p>
      </div>
    </section>
  );
}
