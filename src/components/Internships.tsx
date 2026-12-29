import { Briefcase, Calendar, Mail, MapPin } from "lucide-react";
import { internships, personalInfo } from "../data/portfolio";

export default function Internships() {
  return (
    <section id="internships" className="py-24 bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-2">
            Professional Experience
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Internships</h2>
          <div className="w-12 h-0.5 bg-cyan-400 mx-auto mt-4" />
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {internships.map((internship) => (
            <article
              key={`${internship.organization}-${internship.role}`}
              className="bg-slate-800/50 border border-slate-700/60 rounded-2xl p-6 sm:p-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                    <Briefcase size={22} className="text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-white text-xl font-bold">{internship.role}</h3>
                    <p className="flex items-center gap-1.5 text-cyan-300 text-sm mt-1">
                      <MapPin size={14} />
                      {internship.organization}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-2 text-slate-400 text-sm sm:mt-1">
                  <Calendar size={15} className="text-cyan-400" />
                  {internship.duration}
                </span>
              </div>

              <ul className="space-y-3 sm:ml-16">
                {internship.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3 text-slate-400 text-sm leading-relaxed">
                    <span className="text-cyan-400 mt-1">•</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-2">
            <p className="text-slate-400 text-sm">Open to future internship opportunities and collaboration.</p>
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2 text-cyan-300 hover:text-white border border-cyan-500/30 hover:border-cyan-400/50 px-5 py-3 rounded-xl text-sm font-semibold transition-colors"
            >
              <Mail size={16} />
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}