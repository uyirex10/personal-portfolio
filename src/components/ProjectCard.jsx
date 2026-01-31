function getLinkAriaLabel(title, link) {
  const openNew = ' (opens in new tab)'
  if (link.type === 'live') return `Open ${title} live site${openNew}`
  if (link.type === 'code') return `View ${title} source code${openNew}`
  return `${link.label}${openNew}`
}

export default function ProjectCard({ title, description, tags = [], links = [], image }) {
  const titleId = `project-${title.replace(/\s+/g, '-').toLowerCase()}`

  return (
    <article
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:shadow-slate-900/50"
      aria-labelledby={titleId}
    >
      {image ? (
        <div className="aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
          <img
            src={image}
            alt={`${title} homepage screenshot`}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </div>
      ) : (
        <div
          className="aspect-video w-full bg-slate-100 dark:bg-slate-800"
          aria-hidden="true"
        />
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3
          id={titleId}
          className="text-xl font-semibold text-slate-900 dark:text-slate-100"
        >
          {title}
        </h3>
        <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-300">
          {description}
        </p>
        {tags.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technologies">
            {tags.map((tag) => (
              <li key={tag}>
                <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                  {tag}
                </span>
              </li>
            ))}
          </ul>
        )}
        {links.length > 0 && (
          <div className="mt-4 flex gap-3">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={getLinkAriaLabel(title, link)}
                className="text-sm font-medium text-slate-600 underline decoration-slate-300 underline-offset-2 transition hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2 dark:text-slate-400 dark:decoration-slate-600 dark:hover:text-slate-100 dark:focus-visible:ring-offset-slate-900"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
