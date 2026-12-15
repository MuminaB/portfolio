'use client';

import { useState } from 'react';
import StatusChip from './StatusChip';
import { projects, categoryLabels, Category } from '../data/projects';

type Filter = 'all' | Category;

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  ...(Object.keys(categoryLabels) as Category[]).map((id) => ({
    id,
    label: categoryLabels[id],
  })),
];

// 'use client' is needed because the filter buttons change what is shown.
export default function ProjectList() {
  const [active, setActive] = useState<Filter>('all');

  const visible =
    active === 'all'
      ? projects
      : projects.filter((project) => project.category === active);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map((filter) => (
          <button
            key={filter.id}
            className="filter"
            aria-pressed={active === filter.id}
            onClick={() => setActive(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="empty">
          No projects in this category yet. They will appear here as I complete
          them.
        </p>
      ) : (
        <div className="project-grid">
          {visible.map((project) => (
            <article className="project" key={project.title}>
              <div className="project-top">
                <span className="project-category">
                  {categoryLabels[project.category]}
                </span>
                <StatusChip status={project.status} />
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p className="tools">
                {project.tools.length > 0
                  ? `Tools: ${project.tools.join(', ')}`
                  : 'Tools: to be decided'}
              </p>
              {project.link && (
                <a
                  className="text-link"
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.linkLabel ?? 'View project'}
                </a>
              )}
            </article>
          ))}
        </div>
      )}
    </>
  );
}
