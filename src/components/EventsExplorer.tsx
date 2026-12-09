import { useMemo, useState } from 'preact/hooks';
import type { EventItem } from '../data/events';
import type { FilterOption } from '../data/projects';

interface Props {
  filters: FilterOption[];
  items: EventItem[];
}

export default function EventsExplorer({ filters, items }: Props) {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return items;
    return items.filter((item) => item.category === activeCategory);
  }, [activeCategory, items]);

  return (
    <>
      {/* FILTROS DE EVENTOS (ÂNCORAS NATIVAS SEM JS + FILTRO DINÂMICO COM JS) */}
      <section class="filter-bar" aria-label="Filtrar Eventos">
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
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
          }}
        >
          FUSO PADRÃO: <strong style={{ color: 'var(--cyan)' }}>BRT (UTC-3)</strong>
        </span>
      </section>

      {/* GRADE DE EVENTOS */}
      <section class="grid-2">
        {filteredItems.map((item) => (
          <article
            key={item.title}
            class="card"
            id={item.id}
            data-category={item.category}
          >
            <div>
              <div class="card-head">
                <span class={`tag ${item.badgeClass}`}>{item.badge}</span>
                <span>{item.metaRight}</span>
              </div>
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.76rem',
                  color: 'var(--cyan)',
                  marginBottom: '0.5rem',
                }}
              >
                {item.schedule}
              </p>
              <h3>{item.title}</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                {item.description}
              </p>
              <div class="tags">
                {item.tags.map((tag) => (
                  <span key={tag} class="tag tag-cyan">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div class="card-foot">
              <span
                style={{
                  color: item.footerLeftNeon ? 'var(--neon)' : 'var(--text-muted)',
                }}
              >
                {item.footerLeft}
              </span>
              <a class={`btn ${item.ctaClass}`} href={item.ctaHref}>
                {item.ctaLabel}
              </a>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
