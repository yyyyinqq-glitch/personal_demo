import { experiences } from '../../../data/experience'

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-10">Experience</h2>
        <div className="relative border-l-2 border-gray-200 pl-8 space-y-10">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative">
              <div className="absolute -left-[2.6rem] w-4 h-4 rounded-full bg-indigo-500 border-4 border-white ring-1 ring-indigo-200" />
              <div className="flex flex-wrap items-baseline gap-3 mb-2">
                <h3 className="font-semibold text-gray-900">{exp.role}</h3>
                <span className="text-indigo-600 font-medium text-sm">{exp.company}</span>
                <span className="text-gray-400 text-sm ml-auto">{exp.period}</span>
              </div>
              <ul className="space-y-1">
                {exp.description.map((line, i) => (
                  <li key={i} className="text-gray-500 text-sm leading-relaxed">
                    · {line}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
