'use client';
// Shared embed rendering — YouTube only renders for the 'video' category

export default function EmbedBlock({ embedUrl, embedType, categorySlug, className = '' }) {
  if (!embedUrl || !embedType) return null;

  // YouTube embeds only show for the Video category
  if (embedType === 'youtube' && categorySlug !== 'video') return null;

  if (embedType === 'youtube') {
    return (
      <div className={`aspect-video rounded-lg overflow-hidden shadow-sm ${className}`}>
        <iframe src={embedUrl} className="w-full h-full" allowFullScreen
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" />
      </div>
    );
  }

  if (embedType === 'spotify') {
    return (
      <div className={className}>
        <iframe src={embedUrl} width="100%" height="152" frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          className="rounded-lg" />
      </div>
    );
  }

  if (embedType === 'qobuz') {
    return (
      <div className={className}>
        <iframe src={embedUrl} width="378" height="390" frameBorder="0"
          className="rounded-lg" allow="autoplay; encrypted-media" />
      </div>
    );
  }

  if (embedType === 'apple-music') {
    return (
      <div className={className}>
        <iframe src={embedUrl} width="100%" height="175" frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          className="rounded-lg"
          sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation-by-user-activation" />
      </div>
    );
  }

  return null;
}

// Larger embed variant for detail pages
export function EmbedBlockLarge({ embedUrl, embedType, categorySlug, className = '' }) {
  if (!embedUrl || !embedType) return null;

  if (embedType === 'youtube' && categorySlug !== 'video') return null;

  if (embedType === 'youtube') {
    return (
      <div className={`aspect-video rounded-xl overflow-hidden shadow-sm ${className}`}>
        <iframe src={embedUrl} className="w-full h-full" allowFullScreen
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" />
      </div>
    );
  }

  if (embedType === 'spotify') {
    return (
      <div className={className}>
        <iframe src={embedUrl} width="100%" height="352" frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          className="rounded-xl" />
      </div>
    );
  }

  if (embedType === 'qobuz') {
    return (
      <div className={className}>
        <iframe src={embedUrl} width="378" height="390" frameBorder="0"
          className="rounded-xl" allow="autoplay; encrypted-media" />
      </div>
    );
  }

  if (embedType === 'apple-music') {
    return (
      <div className={className}>
        <iframe src={embedUrl} width="100%" height="450" frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          className="rounded-xl"
          sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation-by-user-activation" />
      </div>
    );
  }

  return null;
}
