import ProgressBar from '../components/ProgressBar'
import { skills } from '../data/skills'

export default function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 py-16 md:py-24"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-5xl px-6">
        <h2
          id="skills-heading"
          className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
        >
          Skills
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Technologies and tools I work with.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
          {skills.map((skill) => (
            <ProgressBar key={skill.id} label={skill.label} value={skill.value} />
          ))}
        </div>
      </div>
    </section>
  )
}
