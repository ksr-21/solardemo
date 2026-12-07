import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { Link } from '../components/RouterContext';
import { BLOG_ARTICLES, BLOG_CATEGORIES } from '../data/blogArticles';

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [query, setQuery] = useState<string>('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const catMatch = selectedCategory === 'All' || article.category === selectedCategory;
      const queryMatch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return catMatch && queryMatch;
    });
  }, [selectedCategory, query]);

  return (
    <div>
      <section className="bg-[#F8F7F2] border-b border-[#202720]/10 pt-10 pb-14 sm:pt-14 sm:pb-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Blog & Knowledge Centre', path: '/blog' },
            ]}
          />
          <p className="text-xs font-medium text-[#C6A15B] mb-3">Knowledge Centre · 10 Educational Guides</p>
          <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-medium tracking-tight text-[#202720] max-w-3xl">
            Solar Energy Insights, Policy Guides & Engineering Resources
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#525B52] max-w-2xl">
            Clear, research-backed articles covering solar installation costs, PM Surya Ghar subsidies, net metering, panel technologies, and commercial ROI in India. Each article identifies policy facts to verify against official MNRE/DISCOM notifications prior to final decisions.
          </p>

          <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filter articles by topic"
              className="inline-flex flex-wrap items-center gap-1 bg-white border border-[#202720]/12 p-1 self-start"
            >
              {['All', ...BLOG_CATEGORIES].map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={selectedCategory === category}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    selectedCategory === category
                      ? 'bg-[#14532D] text-white'
                      : 'text-[#525B52] hover:text-[#202720]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <label htmlFor="blog-search" className="sr-only">
                Search solar guides
              </label>
              <Search
                className="w-4 h-4 text-[#525B52] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="blog-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search solar topics..."
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#202720]/15 text-[#202720]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {filtered.length === 0 ? (
            <div className="p-12 text-center bg-[#F8F7F2] border border-[#202720]/10 space-y-3">
              <p className="font-[family-name:var(--font-display)] text-2xl text-[#202720]">
                No matching guides found
              </p>
              <p className="text-sm text-[#525B52]">
                Try clearing your search term or selecting All categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setQuery('');
                }}
                className="px-5 py-2.5 text-sm font-medium text-white bg-[#14532D] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((article) => (
                <Tilt3DCard key={article.slug} maxTilt={4} className="h-full">
                  <article className="h-full bg-white border border-[#202720]/10 flex flex-col">
                    <Link
                      to={article.path}
                      className="block aspect-[4/3] overflow-hidden bg-[#F8F7F2] border-b border-[#202720]/8"
                    >
                      <SmartImage
                        src={article.image}
                        alt={article.imageAlt}
                        fallbackTitle={article.title}
                        className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                      />
                    </Link>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#525B52] mb-2.5">
                          <span className="text-[#14532D] font-medium">{article.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>Updated {article.updatedDate}</span>
                          <span aria-hidden="true">·</span>
                          <span>{article.readTime}</span>
                        </div>
                        <h2 className="font-[family-name:var(--font-display)] text-xl font-medium text-[#202720] leading-snug">
                          <Link to={article.path} className="hover:text-[#14532D] transition-colors">
                            {article.title}
                          </Link>
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-[#525B52]">{article.excerpt}</p>
                      </div>
                      <div className="mt-5 pt-4 border-t border-[#202720]/8">
                        <Link
                          to={article.path}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14532D] hover:underline underline-offset-4"
                        >
                          <span>Read Full Guide</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Tilt3DCard>
              ))}
            </div>
          )}
        </div>
      </section>

      <FinalCtaSection />
    </div>
  );
}
