import { profile } from '../../../data/profile'

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-gray-50">
      <div className="max-w-xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Get In Touch</h2>
        <p className="text-gray-500 mb-8">
          有合作机会、想法或只是想打个招呼？欢迎联系我。
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="inline-block px-8 py-4 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors text-lg"
        >
          {profile.email}
        </a>
        <div className="flex justify-center gap-6 mt-10">
          {profile.social.github && (
            <a
              href={profile.social.github}
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-gray-700 transition-colors text-sm"
            >
              GitHub
            </a>
          )}
          {profile.social.linkedin && (
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-gray-700 transition-colors text-sm"
            >
              LinkedIn
            </a>
          )}
          {profile.social.twitter && (
            <a
              href={profile.social.twitter}
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-gray-700 transition-colors text-sm"
            >
              Twitter
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
