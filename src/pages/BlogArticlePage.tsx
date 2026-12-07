import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { Link } from '../components/RouterContext';
import { SITE_CONFIG } from '../config/siteConfig';
import { BLOG_ARTICLES, type BlogArticle } from '../data/blogArticles';

export function BlogArticlePage({ article }: { article: BlogArticle }) {
  const otherArticles = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <div>
      <article>
        <header className="bg-[#F8F7F2] border-b border-[#202720]/10 pt-10 pb-14 sm:pt-14 sm:pb-16">
          <div className="max-w-4xl mx-auto px-5 sm:px-8">
            <Breadcrumbs
              items={[
                { name: 'Home', path: '/' },
                { name: 'Blog & Knowledge Centre', path: '/blog' },
                { name: article.title, path: article.path },
              ]}
            />

            <div className="flex flex-wrap items-center gap-2 text-xs text-[#525B52] mb-4">
              <span className="text-[#14532D] font-medium">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>Published {article.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span>Updated {article.updatedDate}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>

            <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl font-medium tracking-tight leading-[1.12] text-[#202720]">
              {article.title}
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#525B52]">
              {article.excerpt}
            </p>

            <div className="mt-6 pt-5 border-t border-[#202720]/10 text-xs text-[#525B52]">
              <p className="font-medium text-[#202720]">{SITE_CONFIG.editorialAuthor.name}</p>
              <p className="mt-0.5">{SITE_CONFIG.editorialAuthor.role}</p>
            </div>
          </div>
        </header>

        <div className="bg-white py-12 sm:py-16 border-b border-[#202720]/10">
          <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-10">
            <div className="aspect-[16/9] overflow-hidden border border-[#202720]/10 bg-[#F8F7F2]">
              <SmartImage
                src={article.image}
                alt={article.imageAlt}
                priority
                className="w-full h-full object-cover"
              />
            </div>

            {/* Direct Answer Summary for Readers & AI Search Systems */}
            <section
              aria-label="Key Takeaway Summary"
              className="p-6 sm:p-7 bg-[#F8F7F2] border border-[#202720]/12 space-y-2"
            >
              <p className="text-xs font-medium text-[#C6A15B]">Direct Summary</p>
              <p className="text-sm sm:text-base leading-relaxed text-[#202720]">{article.directAnswer}</p>
            </section>

            {/* Body Sections */}
            <div className="space-y-9">
              {article.sections.map((section) => (
                <section key={section.heading} className="space-y-4">
                  <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-medium text-[#202720]">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((para, i) => (
                    <p key={i} className="text-base leading-[1.75] text-[#525B52]">
                      {para}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="space-y-2.5 pl-5 list-disc text-sm sm:text-base leading-relaxed text-[#525B52]">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {/* Structured Comparison Table */}
            {article.comparisonTable && (
              <section className="space-y-3">
                <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[#202720]">
                  {article.comparisonTable.caption}
                </h2>
                <div className="overflow-x-auto border border-[#202720]/12">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-[#F8F7F2] border-b border-[#202720]/12 text-xs font-semibold text-[#202720]">
                        {article.comparisonTable.headers.map((h) => (
                          <th key={h} className="py-3.5 px-4">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#202720]/10">
                      {article.comparisonTable.rows.map((row, idx) => (
                        <tr key={idx}>
                          <td className="py-3.5 px-4 font-medium text-[#202720]">{row.col1}</td>
                          <td className="py-3.5 px-4 text-[#525B52]">{row.col2}</td>
                          <td className="py-3.5 px-4 text-[#525B52]">{row.col3}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Glossary */}
            {article.glossary && article.glossary.length > 0 && (
              <section className="p-6 bg-[#F8F7F2]/60 border border-[#202720]/10 space-y-4">
                <h2 className="font-[family-name:var(--font-display)] text-xl font-medium text-[#202720]">
                  Key Solar Terminology
                </h2>
                <dl className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-sm">
                  {article.glossary.map((g) => (
                    <div key={g.term}>
                      <dt className="font-semibold text-[#14532D]">{g.term}</dt>
                      <dd className="text-[#525B52] mt-1 leading-relaxed">{g.definition}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {/* Verification Checklist Before Publishing */}
            <section className="p-6 bg-white border border-[#C6A15B]/50 space-y-3">
              <p className="text-xs font-medium text-[#C6A15B]">Editorial Transparency · Verification Checklist</p>
              <p className="text-xs leading-relaxed text-[#525B52]">
                {SITE_CONFIG.editorialAuthor.reviewNote} Specific items to confirm against official sources before contracting:
              </p>
              <ul className="space-y-1.5 text-xs text-[#202720] list-disc pl-5">
                {article.verificationChecklist.map((check) => (
                  <li key={check}>{check}</li>
                ))}
              </ul>
            </section>

            {/* Related Service & Navigation */}
            <div className="pt-6 border-t border-[#202720]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#525B52] hover:text-[#14532D]"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to All Guides</span>
              </Link>
              <Link
                to={article.relatedServicePath}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0E3B20] transition-colors"
              >
                <span>{article.relatedServiceLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* Further Reading */}
      <section className="bg-[#F8F7F2] py-16 border-b border-[#202720]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[#202720] mb-8">
            Continue Exploring the Knowledge Centre
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {otherArticles.map((rel) => (
              <div key={rel.slug} className="bg-white border border-[#202720]/10 p-6 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-[#14532D] font-medium mb-2">{rel.category}</p>
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-medium text-[#202720]">
                    <Link to={rel.path} className="hover:text-[#14532D]">
                      {rel.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-[#525B52] leading-relaxed">{rel.excerpt}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#202720]/8">
                  <Link to={rel.path} className="text-xs font-medium text-[#14532D] hover:underline underline-offset-4">
                    Read Article →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </div>
  );
}
