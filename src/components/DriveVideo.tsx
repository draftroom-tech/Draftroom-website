import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { imageLoadQueue } from '@/utils/imageLoadQueue';

/** Extract the file ID from a Google Drive share URL. */
const getFileId = (driveUrl: string) => driveUrl.match(/\/d\/([^/]+)/)?.[1] ?? '';

/** Embeddable player URL for a Google Drive video. */
const getEmbedUrl = (driveUrl: string) => {
  const fileId = getFileId(driveUrl);
  return fileId ? `https://drive.google.com/file/d/${fileId}/preview` : driveUrl;
};

/**
 * Poster frame for a Google Drive video. One 800px-wide image is sharp enough
 * for every card size and keeps phones from downloading oversized posters.
 */
const getThumbnailUrl = (driveUrl: string) => {
  const fileId = getFileId(driveUrl);
  return fileId ? `https://lh3.googleusercontent.com/d/${fileId}=w800` : '';
};

type ThumbnailStatus = 'idle' | 'loading' | 'loaded' | 'error';

interface DriveVideoProps {
  /** Google Drive share link of the video */
  videoUrl: string;
  title: string;
  /** Position in the list: earlier items get their thumbnail first */
  index: number;
}

/**
 * 16:9 Google Drive video: shows a lazily loaded poster with a play button and
 * only mounts the (heavy) Drive player iframe once the visitor asks for it.
 * Fills its parent, which is expected to be `relative aspect-video`.
 */
export const DriveVideo = ({ videoUrl, title, index }: DriveVideoProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [status, setStatus] = useState<ThumbnailStatus>('idle');
  const containerRef = useRef<HTMLDivElement>(null);
  const thumbnailUrl = getThumbnailUrl(videoUrl);

  // Start loading the poster shortly before the card scrolls into view
  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    let cancelled = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();

        if (!thumbnailUrl) {
          setStatus('error');
          return;
        }

        setStatus('loading');
        imageLoadQueue
          .load(thumbnailUrl, Math.max(0, 100 - index))
          .then(() => !cancelled && setStatus('loaded'))
          .catch(() => !cancelled && setStatus('error'));
      },
      { rootMargin: '150px', threshold: 0.1 }
    );
    observer.observe(element);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [thumbnailUrl, index]);

  if (isPlaying) {
    return (
      <iframe
        src={getEmbedUrl(videoUrl)}
        className="absolute inset-0 w-full h-full"
        allow="autoplay; fullscreen"
        allowFullScreen
        title={title}
        style={{ border: 'none' }}
      />
    );
  }

  return (
    <div ref={containerRef} className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black">
      {/* Poster (already in the browser cache by the time it is rendered) */}
      {status === 'loaded' && (
        <img
          src={thumbnailUrl}
          alt=""
          className="w-full h-full object-cover animate-thumbnail-in"
          decoding="async"
        />
      )}

      {/* Loading skeleton */}
      {status === 'loading' && (
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-900 to-black animate-pulse" />
      )}

      {/* Error fallback */}
      {status === 'error' && (
        <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-br from-gray-800 to-gray-900 p-4">
          <p className="text-xs text-dr-muted">Preview unavailable — tap to play</p>
        </div>
      )}

      {/* Dark overlay with gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />

      {/* Play button overlay */}
      <button
        onClick={() => setIsPlaying(true)}
        className="absolute inset-0 flex items-center justify-center z-10 group/play"
        aria-label={`Play ${title}`}
      >
        <div className="relative">
          {/* Pulsing ring effect - disabled on mobile for better performance */}
          <div className="hidden sm:block absolute inset-0 rounded-full bg-dr-accent opacity-20 group-hover/play:animate-ping" />
          <div className="relative bg-dr-accent/90 group-hover/play:bg-dr-accent rounded-full p-4 sm:p-5 transition-all duration-300 group-hover/play:scale-110 shadow-lg">
            <Play className="h-6 w-6 sm:h-8 sm:w-8 text-white fill-white" />
          </div>
        </div>
      </button>
    </div>
  );
};
