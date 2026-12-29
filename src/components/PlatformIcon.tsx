import { Instagram, Music2, Youtube } from 'lucide-react';
import type { PlatformId } from '@/lib/creator-data';

interface PlatformIconProps {
  id: PlatformId;
  className?: string;
  strokeWidth?: number;
}

export default function PlatformIcon({
  id,
  className = 'h-4 w-4',
  strokeWidth = 1.75,
}: PlatformIconProps) {
  switch (id) {
    case 'tiktok':
      return <Music2 className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'youtube':
      return <Youtube className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'instagram':
      return <Instagram className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
  }
}
