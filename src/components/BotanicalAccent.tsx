import React from 'react';

export function BotanicalCornerLeft({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M12 168C44 128 72 86 122 38"
        stroke="#DFAC93"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M52 124C34 118 22 104 20 88C38 92 50 105 52 124Z"
        stroke="#DFAC93"
        strokeWidth="1.15"
        fill="#FCE1D5"
        fillOpacity="0.45"
      />
      <path
        d="M84 86C66 80 54 66 52 50C70 54 82 67 84 86Z"
        stroke="#DFAC93"
        strokeWidth="1.15"
        fill="#FCE1D5"
        fillOpacity="0.45"
      />
      <path
        d="M72 106C92 108 108 100 118 86C100 84 84 92 72 106Z"
        stroke="#DFAC93"
        strokeWidth="1.15"
        fill="#FCE1D5"
        fillOpacity="0.35"
      />
      <path
        d="M104 62C122 64 136 56 146 42C128 40 114 48 104 62Z"
        stroke="#DFAC93"
        strokeWidth="1.15"
        fill="#FCE1D5"
        fillOpacity="0.35"
      />
    </svg>
  );
}

export function BotanicalCornerRight({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M168 168C136 128 108 86 58 38"
        stroke="#DFAC93"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M128 124C146 118 158 104 160 88C142 92 130 105 128 124Z"
        stroke="#DFAC93"
        strokeWidth="1.15"
        fill="#FCE1D5"
        fillOpacity="0.45"
      />
      <path
        d="M96 86C114 80 126 66 128 50C110 54 98 67 96 86Z"
        stroke="#DFAC93"
        strokeWidth="1.15"
        fill="#FCE1D5"
        fillOpacity="0.45"
      />
      <path
        d="M108 106C88 108 72 100 62 86C80 84 96 92 108 106Z"
        stroke="#DFAC93"
        strokeWidth="1.15"
        fill="#FCE1D5"
        fillOpacity="0.35"
      />
      <path
        d="M76 62C58 64 44 56 34 42C52 40 66 48 76 62Z"
        stroke="#DFAC93"
        strokeWidth="1.15"
        fill="#FCE1D5"
        fillOpacity="0.35"
      />
    </svg>
  );
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}) {
  const [failed, setFailed] = React.useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F4F3F1] to-[#FCE1D5]/50 text-[#6E6A67] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-serif text-lg text-[#292725] mb-1">Veloura</span>
        <span className="text-xs text-[#6E6A67]">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
