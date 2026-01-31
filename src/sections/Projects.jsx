import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-20 py-16 md:py-24"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-5xl px-6">
        <h2
          id="projects-heading"
          className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
        >
          Projects
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Things I&apos;ve built and shipped.
        </p>
        <ul className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.id}>
              <ProjectCard
                title={project.title}
                description={project.description}
                tags={project.tags}
                links={project.links}
                image={project.image}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
