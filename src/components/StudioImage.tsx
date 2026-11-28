import { useState } from 'react';
import { Printer } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}

export function StudioImage({ src, alt, caption, className = '' }: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EAF0F8] text-[#092C55] border border-[#DCE4F0] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Printer className="w-8 h-8 mb-3 text-[#1256A5]" strokeWidth={1.5} />
        <p className="text-sm font-semibold">{caption || alt}</p>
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
}
