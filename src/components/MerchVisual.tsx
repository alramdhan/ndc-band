import { useState } from 'react';
import type { MerchProduct } from '../data/bandData';
import { getAssetUrl } from '../utils/utils';

interface MerchVisualProps {
  product: Pick<MerchProduct, 'id' | 'name' | 'imageSrc' | 'svgType'>;
  className?: string;
}

export function MerchVisual({ product, className = '' }: MerchVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (product.imageSrc && !imgError) {
    return (
      <img
        src={getAssetUrl(product.imageSrc)}
        alt={product.name}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-[#131926] via-[#0B0F18] to-[#171E2E] p-6 ${className}`}
    >
      {product.svgType === 'totebag' && (
        <svg viewBox="0 0 220 170" className="h-36 w-full" aria-label={product.name}>
          <path
            d="M82 54 C82 22, 138 22, 138 54"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <rect
            x="64"
            y="54"
            width="92"
            height="98"
            rx="8"
            fill="#192131"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="2"
          />
          <path
            d="M84 96 L94 84 L102 108 L112 78 L122 110 L130 92 L138 96"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="110"
            y="130"
            textAnchor="middle"
            fill="#cbd5e1"
            fontSize="9"
            fontFamily="monospace"
            letterSpacing="2"
          >
            NDC TOUR 2026
          </text>
        </svg>
      )}

      {product.svgType === 'cap' && (
        <svg viewBox="0 0 220 170" className="h-36 w-full" aria-label={product.name}>
          <path
            d="M52 106 C52 54, 156 54, 156 106 Z"
            fill="#192131"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth="2"
          />
          <path
            d="M50 106 Q116 116 184 114 Q158 130 98 126 Q66 122 50 106 Z"
            fill="#0F1522"
            stroke="rgba(245,158,11,0.45)"
            strokeWidth="1.5"
          />
          <circle cx="104" cy="82" r="11" fill="none" stroke="#fbbf24" strokeWidth="1.8" />
          <text
            x="104"
            y="85"
            textAnchor="middle"
            fill="#fbbf24"
            fontSize="8"
            fontFamily="sans-serif"
            fontWeight="700"
          >
            NDC
          </text>
        </svg>
      )}

      {product.svgType === 'pickset' && (
        <svg viewBox="0 0 220 170" className="h-36 w-full" aria-label={product.name}>
          <rect
            x="48"
            y="38"
            width="124"
            height="94"
            rx="12"
            fill="#131926"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1.8"
          />
          <path
            d="M78 68 C94 68, 98 86, 84 106 C70 86, 74 68, 78 68 Z"
            fill="#fbbf24"
            fillOpacity="0.9"
          />
          <path
            d="M110 64 C126 64, 130 82, 116 102 C102 82, 106 64, 110 64 Z"
            fill="#f59e0b"
            fillOpacity="0.75"
          />
          <circle cx="146" cy="84" r="14" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.8" />
          <text
            x="146"
            y="87"
            textAnchor="middle"
            fill="#fef3c7"
            fontSize="7"
            fontFamily="monospace"
          >
            PIN
          </text>
        </svg>
      )}
    </div>
  );
}
