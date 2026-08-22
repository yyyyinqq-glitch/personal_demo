import { skills } from '../../../data/skills'
import type { Skill } from '../../../types'

const CATEGORIES: { key: Skill['category']; label: string }[] = [
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend', label: 'Backend' },
  { key: 'tools', label: 'Tools' },
  { key: 'other', label: 'Other' },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-10">Skills</h2>
        <div className="grid sm:grid-cols-2 gap-8">
          {CATEGORIES.map(({ key, label }) => {
            const filtered = skills.filter((s) => s.category === key)
            if (filtered.length === 0) return null
            return (
              <div key={key}>
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">
                  {label}
                </h3>
                <div className="space-y-3">
                  {filtered.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-700 font-medium">{skill.name}</span>
                      </div>
                      <div className="h-1.5 bg-gray-200 rounded-full">
                        <div
                          className="h-1.5 bg-indigo-500 rounded-full transition-all"
                          style={{ width: `${(skill.level / 5) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
