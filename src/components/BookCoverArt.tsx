import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface BookCoverArtProps {
  title: string;
  author: string;
  category: string;
  className?: string;
  compact?: boolean;
}

const COVER_MAP: Record<string, string> = {
  'Computer Science': '/src/assets/images/cover_algorithms_1797690288648.jpg',
  'Software Engineering': '/src/assets/images/cover_algorithms_1797690288648.jpg',
  Literature: '/src/assets/images/cover_literature_1797690287953.jpg',
  Philosophy: '/src/assets/images/cover_literature_1797690287953.jpg',
  Architecture: '/src/assets/images/cover_architecture_1797690290132.jpg',
  'Art & Design': '/src/assets/images/cover_architecture_1797690290132.jpg',
  History: '/src/assets/images/cover_history_1797690288163.jpg',
  Science: '/src/assets/images/cover_history_1797690288163.jpg',
};

const TONE_MAP: Record<string, { bg: string; ink: string; accent: string }> = {
  'Computer Science': { bg: 'bg-[#263B55]', ink: 'text-[#F6F5F1]', accent: 'text-[#D4A373]' },
  'Software Engineering': { bg: 'bg-[#1E3148]', ink: 'text-[#F6F5F1]', accent: 'text-[#D4A373]' },
  Literature: { bg: 'bg-[#52796F]', ink: 'text-[#F6F5F1]', accent: 'text-[#F6F5F1]/80' },
  Architecture: { bg: 'bg-[#ECE9E0]', ink: 'text-[#263B55]', accent: 'text-[#52796F]' },
  History: { bg: 'bg-[#34495E]', ink: 'text-[#F6F5F1]', accent: 'text-[#D4A373]' },
  Science: { bg: 'bg-[#2C4251]', ink: 'text-[#F6F5F1]', accent: 'text-[#D4A373]' },
  Philosophy: { bg: 'bg-[#46635C]', ink: 'text-[#F6F5F1]', accent: 'text-[#D4A373]' },
  Mathematics: { bg: 'bg-[#263B55]', ink: 'text-[#F6F5F1]', accent: 'text-[#D4A373]' },
  Economics: { bg: 'bg-[#52796F]', ink: 'text-[#F6F5F1]', accent: 'text-[#D4A373]' },
  'Art & Design': { bg: 'bg-[#E9E4D8]', ink: 'text-[#263B55]', accent: 'text-[#8C6D46]' },
};

export function BookCoverArt({
  title,
  author,
  category,
  className = '',
  compact = false,
}: BookCoverArtProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const src = COVER_MAP[category];
  const tone = TONE_MAP[category] ?? {
    bg: 'bg-[#263B55]',
    ink: 'text-[#F6F5F1]',
    accent: 'text-[#D4A373]',
  };

  if (src && !imgFailed) {
    const isLightCover = category === 'Architecture' || category === 'Art & Design';
    return (
      <div
        className={`relative overflow-hidden rounded-xl bg-[#E8E5DC] shadow-sm select-none ${className}`}
      >
        <img
          src={src}
          alt={`Cover artwork for ${title}`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          className={`absolute inset-0 flex flex-col justify-between ${
            isLightCover
              ? 'bg-gradient-to-t from-[#263B55]/85 via-[#263B55]/15 to-transparent'
              : 'bg-gradient-to-t from-[#162333]/90 via-[#162333]/25 to-[#162333]/10'
          } ${compact ? 'p-2' : 'p-3'}`}
        >
          <span className="self-start font-mono text-[10px] tracking-wide text-[#F6F5F1]/90 drop-shadow-sm">
            {category}
          </span>
          <div className="min-w-0">
            <p
              className={`font-display leading-tight text-white drop-shadow-sm line-clamp-2 ${
                compact ? 'text-[11px]' : 'text-sm font-semibold'
              }`}
            >
              {title}
            </p>
            {!compact && (
              <p className="mt-0.5 truncate text-[11px] text-[#F6F5F1]/80">
                {author}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden rounded-xl shadow-sm ${tone.bg} ${tone.ink} ${
        compact ? 'p-2.5' : 'p-3.5'
      } ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className={`truncate font-mono text-[10px] ${tone.accent}`}>
          {category}
        </span>
        <BookOpen className={`shrink-0 opacity-70 ${compact ? 'h-3 w-3' : 'h-3.5 w-3.5'}`} />
      </div>
      <div className="min-w-0">
        <p
          className={`font-display font-semibold leading-tight line-clamp-3 ${
            compact ? 'text-[11px]' : 'text-sm'
          }`}
        >
          {title}
        </p>
        {!compact && (
          <p className="mt-1 truncate text-[11px] opacity-80">{author}</p>
        )}
      </div>
    </div>
  );
}
