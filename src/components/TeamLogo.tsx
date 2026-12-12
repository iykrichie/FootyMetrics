import React, { useState, useEffect } from 'react';

interface TeamLogoProps {
  logo: string;
  name: string;
  className?: string;
  fallbackEmoji?: string;
}

export const TeamLogo: React.FC<TeamLogoProps> = React.memo(({
  logo,
  name,
  className = 'w-6 h-6',
  fallbackEmoji = '⚽'
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [logo]);

  const isUrl =
    !imgFailed &&
    Boolean(logo) &&
    (logo.startsWith('http://') || logo.startsWith('https://') || logo.startsWith('/'));

  if (isUrl) {
    return (
      <img
        src={logo}
        alt={name}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className={`${className} object-contain inline-block shrink-0`}
        onError={() => setImgFailed(true)}
      />
    );
  }

  return <span className="text-xl leading-none shrink-0 inline-block">{(!imgFailed && logo) || fallbackEmoji}</span>;
});

TeamLogo.displayName = 'TeamLogo';
