import { useMemo, useState } from 'preact/hooks';
import type { FilterOption, ProjectItem } from '../data/projects';

interface Props {
  filters: FilterOption[];
  items: ProjectItem[];
}

export default function ProjectsExplorer({ filters, items }: Props) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filteredItems = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return items.filter((item) => {
      const matchCategory =
        activeCategory === 'all' || item.categories.includes(activeCategory);
      if (!matchCategory) return false;
      if (!term) return true;
      const searchable = [
        item.eyebrow,
        item.badge,
        item.title,
        item.description,
        ...item.tags,
        item.metaLeft,
      ]
        .join(' ')
        .toLowerCase();
      return searchable.includes(term);
    });
  }, [activeCategory, searchTerm, items]);

  return (
    <>
      {/* BARRA DE FILTROS (ÂNCORAS NATIVAS SEM JS + FILTRO DINÂMICO COM JS) */}
      <section class="filter-bar" aria-label="Filtros de Projetos">
        <div class="filter-group">
          {filters.map((filter) => (
            <a
              key={filter.id}
              class={`btn${activeCategory === filter.id ? ' btn-active' : ''}`}
              href={filter.href}
              onClick={(e) => {
                e.preventDefault();
                setActiveCategory(filter.id);
              }}
            >
              {filter.label}
            </a>
          ))}
        </div>

        <form
          class="search-box js-only"
          role="search"
          onSubmit={(e) => e.preventDefault()}
        >
          <span>grep -i:</span>
          <input
            id="live-search"
            type="search"
            placeholder="debian, ansible, firewall..."
            aria-label="Filtrar projetos"
            value={searchTerm}
            onInput={(e) => setSearchTerm((e.target as HTMLInputElement).value)}
          />
        </form>
      </section>

      {/* GRADE DE PROJETOS E LEITURAS */}
      <section class="grid-3">
        {filteredItems.map((item) => (
          <article
            key={item.title}
            class="card"
            id={item.id}
            data-category={item.categories.join(' ')}
          >
            <div>
              <div class="card-head">
                <span class={item.eyebrowClass}>{item.eyebrow}</span>
                <span class={`tag ${item.badgeClass}`}>{item.badge}</span>
              </div>
              <h3>{item.title}</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                {item.description}
              </p>
              <div class="tags">
                {item.tags.map((tag) => (
                  <span key={tag} class="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div class="card-foot">
              <span style={{ color: 'var(--text-muted)' }}>{item.metaLeft}</span>
              <a
                class="link-action"
                href={item.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.linkLabel}
              </a>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
