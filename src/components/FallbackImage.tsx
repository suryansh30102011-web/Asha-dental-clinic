import { useState } from 'react';

interface FallbackImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function FallbackImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Asha Dental Clinic',
}: FallbackImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EBF2F2] text-[#144747] p-6 text-center ${className}`}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="mb-2 opacity-75"
        >
          <path d="M7 3c-2.2 0-4 1.9-4 4.5 0 2.1.7 4 1.4 6 .8 2.2 1.4 5.5 2.6 5.5 1.1 0 1.4-2.8 2.5-4.3.6-.8 1.5-1.2 2.5-1.2s1.9.4 2.5 1.2c1.1 1.5 1.4 4.3 2.5 4.3 1.2 0 1.8-3.3 2.6-5.5.7-2 1.4-3.9 1.4-6C21 4.9 19.2 3 17 3c-1.8 0-3.2 1-5 1S8.8 3 7 3z" />
        </svg>
        <span className="text-sm font-medium">{fallbackTitle}</span>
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
