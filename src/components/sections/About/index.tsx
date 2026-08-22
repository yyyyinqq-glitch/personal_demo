import { profile } from '../../../data/profile'

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-10">About Me</h2>
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>{profile.bio}</p>
            <p>在这里可以补充更多关于你自己、你的兴趣、工作方式的介绍。</p>
          </div>
          <div className="flex justify-center">
            <div className="w-48 h-48 rounded-2xl bg-indigo-100 flex items-center justify-center text-6xl">
              👤
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
