'use client';

import { useState } from 'react';
import Image from 'next/image';
import { getIcon } from '@/lib/icon-map';

const UserIcon = getIcon('user');

export function EconomistAvatar({
  src,
  alt,
  size,
  priority = false,
}: {
  src: string | null;
  alt: string;
  size: number;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      style={{
        width: size,
        height: size,
        flexShrink: 0,
        borderRadius: 'var(--radius)',
        overflow: 'hidden',
        background: 'var(--surface-well)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {src && !failed ? (
        <Image
          src={src}
          alt={alt}
          width={size}
          height={size}
          sizes={`${size}px`}
          priority={priority}
          onError={() => setFailed(true)}
          style={{ objectFit: 'cover', width: '100%', height: '100%' }}
        />
      ) : (
        <UserIcon size={Math.round(size * 0.35)} color="var(--text-muted)" aria-hidden="true" />
      )}
    </div>
  );
}
