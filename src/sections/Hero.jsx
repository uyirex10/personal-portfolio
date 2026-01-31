import { useTypingEffect } from '../hooks/useTypingEffect'
import { profile } from '../data/profile'
import { getSocialIcon } from '../components/SocialIcons'

export default function Hero() {
  const { displayText } = useTypingEffect(profile.roles, 100, 2000)

  return (
    <section
      id="home"
      className="scroll-mt-20 py-16 md:py-24"
      aria-label="Hero"
    >
      <div className="mx-auto max-w-5xl px-6 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100 md:text-5xl lg:text-6xl">
          Hi, I&apos;m{' '}
          <span className="text-slate-600 dark:text-slate-300">{profile.name}</span>
        </h1>
        <p className="mt-4 flex min-h-[2.5rem] items-center justify-center gap-1 text-xl text-slate-600 dark:text-slate-300 md:text-2xl">
          <span>{displayText}</span>
          <span
            className="inline-block h-6 w-0.5 animate-pulse bg-current md:h-7"
            aria-hidden="true"
          />
        </p>
        <p className="mx-auto mt-6 max-w-xl text-slate-600 dark:text-slate-400">
          {profile.shortBio}
        </p>
        {profile.socialLinks && profile.socialLinks.length > 0 && (
          <ul className="mt-8 flex justify-center items-center gap-6" aria-label="Social links">
            {profile.socialLinks.map(({ label, href, icon }) => {
              const IconComponent = getSocialIcon(label, icon)
              return (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (opens in new tab)`}
                    className="inline-flex items-center gap-2 text-slate-600 no-underline transition hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2 rounded dark:text-slate-400 dark:hover:text-slate-100 dark:focus-visible:ring-offset-slate-950"
                  >
                    {IconComponent && <IconComponent />}
                    <span>{label}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}
