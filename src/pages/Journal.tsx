import React from 'react';
import { articlesData } from '../data/articles';
import { ArrowRight, ArrowLeft, Clock, Calendar, Share2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface JournalProps {
  onNavigate: (path: string) => void;
}

export const Journal: React.FC<JournalProps> = ({ onNavigate }) => {
  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="max-w-2xl">
        <span className="text-xs font-semibold tracking-widest text-[#846847] uppercase">
          Architecture & Design Dispatch
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl text-[#18191B] font-light mt-1">
          The Journal
        </h1>
        <p className="text-sm text-[#5B5D68] mt-2 leading-relaxed">
          Critical explorations in spatial proportion, material honesty, vernacular climate responses, and luxury residential real estate.
        </p>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articlesData.map((article) => (
          <article
            key={article.id}
            onClick={() => onNavigate(`/journal/${article.slug}`)}
            className="group cursor-pointer bg-[#FAF9F5] border border-[#E0DDD2] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-between"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#EBE7DC]">
              <img
                src={article.coverImage}
                alt={article.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-[#71737D]">
                  <span className="font-semibold uppercase tracking-wider text-[#846847]">
                    {article.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {article.readingTime}
                  </span>
                </div>

                <h2 className="font-serif text-2xl text-[#18191B] font-light group-hover:text-[#846847] transition-colors leading-snug">
                  {article.title}
                </h2>

                <p className="text-xs text-[#5B5D68] leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E0DDD2] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={article.author.avatar}
                    alt={article.author.name}
                    className="w-8 h-8 rounded-full object-cover border border-[#D0CCC0]"
                  />
                  <div>
                    <div className="text-xs font-semibold text-[#18191B]">{article.author.name}</div>
                    <div className="text-[10px] text-[#71737D]">{article.date}</div>
                  </div>
                </div>

                <div className="w-8 h-8 rounded-full bg-[#F4F2EB] flex items-center justify-center text-[#18191B] group-hover:bg-[#18191B] group-hover:text-white transition-colors">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

interface JournalDetailProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export const JournalDetail: React.FC<JournalDetailProps> = ({ slug, onNavigate }) => {
  const { addToast } = useApp();
  const article = articlesData.find(a => a.slug === slug) || articlesData[0];

  const handleShare = () => {
    navigator.clipboard?.writeText?.(window.location.href);
    addToast('info', 'Link Copied', 'Article link copied to clipboard.');
  };

  return (
    <div className="pt-28 pb-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="flex items-center justify-between">
        <button
          onClick={() => onNavigate('/journal')}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5B5D68] hover:text-[#18191B] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Articles</span>
        </button>

        <button
          onClick={handleShare}
          className="px-3.5 py-1.5 rounded-lg bg-[#FAF9F5] border border-[#E0DDD2] text-xs font-semibold uppercase tracking-wider text-[#18191B] flex items-center gap-1.5"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Share Dispatch</span>
        </button>
      </div>

      {/* Article Header */}
      <header className="space-y-4 text-center max-w-3xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#846847]">
          {article.category}
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#18191B] font-light leading-tight">
          {article.title}
        </h1>
        <p className="text-base sm:text-lg text-[#5B5D68] font-light leading-relaxed">
          {article.excerpt}
        </p>

        {/* Author info */}
        <div className="pt-6 flex items-center justify-center gap-4 text-xs text-[#71737D]">
          <img
            src={article.author.avatar}
            alt={article.author.name}
            className="w-10 h-10 rounded-full object-cover border border-[#D0CCC0]"
          />
          <div className="text-left">
            <div className="font-semibold text-[#18191B]">{article.author.name}</div>
            <div>{article.author.role} · {article.date} · {article.readingTime}</div>
          </div>
        </div>
      </header>

      {/* Hero Cover Image */}
      <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#18191B] shadow-lg">
        <img
          src={article.coverImage}
          alt={article.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Body Content */}
      <article className="prose prose-stone lg:prose-lg mx-auto text-[#2C2D30] font-light leading-relaxed space-y-6 pt-6">
        <p>
          Architecture in the modern luxury lexicon has evolved far past decorative ornamentation or sheer square footage. Today, discerning collectors and homeowners prioritize thermal balance, vernacular stone textures, acoustic sanctuary, and light orientation above all else.
        </p>

        <h3 className="font-serif text-2xl text-[#18191B] font-normal pt-4">
          The Interplay of Materiality and Microclimate
        </h3>

        <p>
          When developing or acquiring high-value residential assets in tropical and subtropical corridors like Goa, Alibaug, and Pune, cross-ventilation corridors and deep basalt verandahs transform how heat is absorbed. Concrete overhangs calculated to shade high summer sun angles allow gentle monsoon light to flood double-height gallery walls without thermal build-up.
        </p>

        <blockquote className="border-l-2 border-[#846847] pl-6 py-2 my-6 font-serif italic text-xl text-[#18191B]">
          &ldquo;True architectural quietude is when the building breathes with its surrounding topography rather than fighting against it.&rdquo;
        </blockquote>

        <p>
          Our advisory panel works closely with master architects and conservation planners to ensure that every property cataloged in the Avenza collection maintains structural integrity and environmental resonance.
        </p>
      </article>

      {/* Return CTA */}
      <div className="pt-12 border-t border-[#E0DDD2] text-center space-y-4">
        <h4 className="font-serif text-2xl text-[#18191B] font-light">
          Continue Exploring The Collection
        </h4>
        <button
          onClick={() => onNavigate('/properties')}
          className="px-6 py-3 bg-[#18191B] text-[#FAF9F5] text-xs font-semibold uppercase tracking-widest rounded-xl hover:bg-[#2C2D30] transition-colors"
        >
          View Available Residences
        </button>
      </div>
    </div>
  );
};
