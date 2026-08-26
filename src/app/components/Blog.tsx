import { Newspaper, ArrowRight } from 'lucide-react';

export function Blog() {
  const articles = [
    {
      title: 'The Future of Zero Trust Architecture in Enterprise Security',
      description: 'Exploring how zero trust principles are reshaping corporate security strategies and protecting against modern threat landscapes.',
      category: 'Cybersecurity',
      date: 'March 28, 2026',
      color: '#0B5D34',
      readTime: '5 min read',
    },
    {
      title: 'AI-Powered Threat Intelligence: A Game Changer',
      description: 'How artificial intelligence and machine learning are revolutionizing threat detection and incident response capabilities.',
      category: 'AI & Automation',
      date: 'March 20, 2026',
      color: '#12834B',
      readTime: '7 min read',
    },
    {
      title: 'Understanding Digital Footprints in the Age of Privacy',
      description: 'A comprehensive guide to managing online presence and protecting personal data in an increasingly connected digital ecosystem.',
      category: 'Privacy',
      date: 'March 15, 2026',
      color: '#C0392B',
      readTime: '6 min read',
    },
  ];

  return (
    <section className="bg-[#F8FAFC] py-20">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="flex items-center justify-center gap-3 mb-12">
          <Newspaper className="w-8 h-8 text-[#0B5D34]" />
          <h2 className="text-4xl font-extrabold text-[#0D1B2A]">
            Insights & Technical Articles
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1 flex flex-col"
            >
              <div
                className="h-2"
                style={{ backgroundColor: article.color }}
              ></div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="inline-block px-3 py-1 text-xs font-semibold rounded-full"
                    style={{
                      backgroundColor: `${article.color}15`,
                      color: article.color,
                    }}
                  >
                    {article.category}
                  </span>
                  <span className="text-xs text-gray-500">{article.readTime}</span>
                </div>
                
                <h3 className="text-xl font-bold text-[#0D1B2A] mb-3 leading-tight">
                  {article.title}
                </h3>
                
                <p className="text-sm text-[#4A5568] leading-relaxed mb-4 flex-1">
                  {article.description}
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-xs text-gray-500">{article.date}</span>
                  <a
                    href="#contact"
                    className="text-sm text-[#0B5D34] hover:text-[#074224] font-semibold transition-colors flex items-center gap-1"
                  >
                    Read More
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
