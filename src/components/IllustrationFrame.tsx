import React, {useState} from 'react';
import {Music2} from 'lucide-react';

interface IllustrationFrameProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  accentHex?: string;
}

export const IllustrationFrame: React.FC<IllustrationFrameProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'Ilustrasi Musik',
  accentHex = '#0D9488',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-teal-50 via-amber-50 to-sky-50 p-6 text-center dark:from-slate-800 dark:via-slate-900 dark:to-teal-950 ${className}`}
      >
        <div
          className="flex h-12 w-12 items-center justify-center rounded-2xl text-white"
          style={{backgroundColor: accentHex}}
        >
          <Music2 className="h-6 w-6" />
        </div>
        <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
