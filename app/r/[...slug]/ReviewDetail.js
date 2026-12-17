'use client';
// app/r/[...slug]/ReviewDetail.js — v7: shared components, YouTube restricted to Video
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { getRatingColor } from '../../components/rating';
import { renderSpoilerChildren, processSpoilers } from '../../components/SpoilerMarkdown';
import { EmbedBlockLarge } from '../../components/EmbedBlock';

export default function ReviewDetail({ review }) {
  const meta = typeof review.metadata === 'string' ? JSON.parse(review.metadata) : (review.metadata || {});
  const photos = typeof review.personalPhotos === 'string' ? JSON.parse(review.personalPhotos) : (review.personalPhotos || []);
  const metaEntries = Object.entries(meta).filter(([k, v]) => v && !k.startsWith('_'));
  const catSlug = review.category?.slug || '';
  const isFullPost = meta._postMode === 'full';
  const isListPost = meta._postMode === 'list';
  const listItems = Array.isArray(meta._listItems) ? meta._listItems : [];

  const processedBody = processSpoilers(
    (review.body || '').replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n')
  );

  // Determine cover display mode:
  // - Articles (full posts): always full-width banner
  // - Movies/TV with backdrop: full-width banner
  // - Everything else: floated left
  const hasBackdrop = !!meta._backdrop;
  const showBanner = isFullPost || isListPost || hasBackdrop;
  const bannerSrc = hasBackdrop ? meta._backdrop : review.coverImage;

  return (
    <div className="min-h-screen bg-paper">
      <header className="bg-white border-b-2 border-accent">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <a href="/" className="font-display text-2xl text-ink hover:text-accent transition-colors">
            kyle<span className="text-accent">.reviews</span>
          </a>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-10">
        <div className="bg-white rounded-xl border border-border overflow-hidden">
          {/* Full-width banner for articles and movies/TV with backdrops */}
          {showBanner && bannerSrc && (
            <img src={bannerSrc} alt={review.title}
              className="w-full object-cover"
              style={{ maxHeight: '400px' }}
              onError={(e) => { e.target.style.display = 'none'; }} />
          )}

          <div className="p-8 md:p-10">
            {/* Category + date */}
            <div className="flex items-center gap-2 mb-4 flex-wrap">
              <span className={`text-sm font-medium px-2.5 py-0.5 rounded-full cat-badge-${catSlug}`}>
                {review.category?.icon} {review.category?.name}
              </span>
              {isFullPost && <span className="text-xs bg-accent/10 text-accent px-1.5 py-0.5 rounded font-medium">Article</span>}
              {isListPost && <span className="text-xs bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-medium">Top {listItems.length}</span>}
              {review.rating != null && (
                <span className={`text-sm font-bold px-2.5 py-0.5 rounded-full ${getRatingColor(review.rating)}`}>{review.rating}<span className="font-normal text-xs opacity-70">/100</span></span>
              )}
              <span className="text-sm text-muted">
                {new Date(review.publishedAt || review.createdAt).toLocaleDateString('en-US', {
                  month: 'long', day: 'numeric', year: 'numeric',
                })}
              </span>
            </div>

            {/* Title */}
            <h1 className="font-display text-4xl font-bold mb-4 leading-tight">{review.title}</h1>

            {/* Season callout for TV shows */}
            {meta.season && (
              <div className="flex items-center gap-2 mb-4">
                <span className="font-display text-lg font-bold text-accent">{meta.season}</span>
                {meta.episodeCount && (
                  <span className="text-sm text-muted">· {meta.episodeCount} episodes</span>
                )}
              </div>
            )}

            {/* Metadata */}
            {metaEntries.filter(([k]) => k !== 'season' && k !== 'episodeCount').length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {metaEntries.filter(([k]) => k !== 'season' && k !== 'episodeCount').map(([key, value]) => (
                  <span key={key} className="text-sm bg-gray-100 px-3 py-1 rounded-lg text-ink/70">{value}</span>
                ))}
              </div>
            )}

            {/* Floated cover image — only for non-banner posts */}
            {!showBanner && review.coverImage && (
              <div className="mb-2">
                <img src={review.coverImage} alt={review.title}
                  className="rounded-xl float-left mr-6 mb-4"
                  style={{ width: '180px', boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }}
                  onError={(e) => { e.target.style.display = 'none'; }} />
              </div>
            )}

            {/* Body / intro text */}
            {processedBody.trim() && (
              <div className="prose prose-lg max-w-none mb-8">
                <ReactMarkdown
                  components={{
                    img: ({ src, alt }) => (
                      <figure className="my-6">
                        <img src={src} alt={alt || ''}
                          className="rounded-xl shadow-sm max-w-full"
                          style={{ maxHeight: '600px' }} />
                        {alt && <figcaption className="text-center text-sm text-muted mt-2">{alt}</figcaption>}
                      </figure>
                    ),
                    h2: ({ children }) => (
                      <h2 className="font-display text-2xl font-bold mt-8 mb-3">{children}</h2>
                    ),
                    h3: ({ children }) => (
                      <h3 className="font-display text-xl font-bold mt-6 mb-2">{children}</h3>
                    ),
                    hr: () => (
                      <hr className="my-8 border-border" />
                    ),
                    a: ({ href, children }) => (
                      <a href={href} className="text-accent underline decoration-accent-wash underline-offset-2 hover:decoration-accent" target="_blank" rel="noopener noreferrer">{children}</a>
                    ),
                    p: ({ children }) => (
                      <p className="mb-4 leading-relaxed">{renderSpoilerChildren(children)}</p>
                    ),
                    blockquote: ({ children }) => (
                      <blockquote className="border-l-4 border-accent pl-4 my-6 italic text-ink/70">{children}</blockquote>
                    ),
                  }}
                >
                  {processedBody}
                </ReactMarkdown>
              </div>
            )}

            {/* Clear float */}
            <div style={{ clear: 'both' }} />

            {/* Ranked list items (list posts) */}
            {isListPost && listItems.length > 0 && (
              <div className="mb-8 space-y-6">
                {listItems.map((item, i) => (
                  <div key={i} className="flex gap-4 items-start p-4 rounded-xl bg-gray-50 border border-border">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent text-white font-display font-bold text-lg flex items-center justify-center">
                      {item.rank || i + 1}
                    </div>
                    {item.image && (
                      <img src={item.image} alt={item.title || ''}
                        className="flex-shrink-0 w-20 h-20 rounded-lg object-cover shadow-sm"
                        onError={(e) => { e.target.style.display = 'none'; }} />
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-xl font-bold leading-snug">{item.title}</h3>
                      {item.description && (
                        <div className="mt-1 text-ink/70 text-sm leading-relaxed prose prose-sm max-w-none">
                          <ReactMarkdown
                            components={{
                              p: ({ children }) => <p className="mb-2 last:mb-0">{renderSpoilerChildren(children)}</p>,
                              a: ({ href, children }) => (
                                <a href={href} className="text-accent underline" target="_blank" rel="noopener noreferrer">{children}</a>
                              ),
                            }}
                          >
                            {item.description}
                          </ReactMarkdown>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Gallery photos with captions (quick posts only) */}
            {!isFullPost && !isListPost && photos.length > 0 && (
              <div className="mb-8">
                <h3 className="font-display text-lg mb-3">Photos</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {photos.map((photo, i) => {
                    const url = typeof photo === 'string' ? photo : photo.url;
                    const caption = typeof photo === 'object' ? photo.caption : null;
                    return (
                      <figure key={i}>
                        <img src={url} alt={caption || ''} className="rounded-xl object-cover w-full aspect-square shadow-sm" />
                        {caption && <figcaption className="text-center text-xs text-muted mt-1">{caption}</figcaption>}
                      </figure>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Embeds */}
            <EmbedBlockLarge embedUrl={review.embedUrl} embedType={review.embedType}
              categorySlug={catSlug} className="mb-8" />
          </div>
        </div>

        {/* Back link */}
        <div className="pt-6">
          <a href="/" className="text-accent hover:text-accent-light text-sm font-medium transition-colors">
            ← Back to all recommendations
          </a>
        </div>
      </main>
    </div>
  );
}
