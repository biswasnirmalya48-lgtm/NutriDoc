import React from 'react';

/**
 * Ultra-crisp vector matte-clay sculptural illustrations inspired by modern 3D wellness interfaces.
 * Vector SVG primitives render sharply at any DPI (4K / 5K / Retina) with zero layout shift.
 */

export const HeroSculptArt: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 180 150"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`select-none pointer-events-none ${className}`}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="sc-orange-body" cx="35%" cy="28%" r="72%">
        <stop offset="0%" stopColor="#FFB84D" />
        <stop offset="55%" stopColor="#F5821F" />
        <stop offset="100%" stopColor="#C8530A" />
      </radialGradient>
      <radialGradient id="sc-orange-hole" cx="55%" cy="55%" r="60%">
        <stop offset="0%" stopColor="#7A2B04" />
        <stop offset="100%" stopColor="#B84A08" />
      </radialGradient>
      <radialGradient id="sc-slate-body" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#6D7A86" />
        <stop offset="58%" stopColor="#3D4650" />
        <stop offset="100%" stopColor="#232930" />
      </radialGradient>
      <radialGradient id="sc-yellow-body" cx="32%" cy="25%" r="75%">
        <stop offset="0%" stopColor="#FFF56E" />
        <stop offset="58%" stopColor="#F6D819" />
        <stop offset="100%" stopColor="#C89F04" />
      </radialGradient>
      <radialGradient id="sc-mauve-body" cx="34%" cy="28%" r="72%">
        <stop offset="0%" stopColor="#D7C8D4" />
        <stop offset="58%" stopColor="#9A8997" />
        <stop offset="100%" stopColor="#62545F" />
      </radialGradient>
      <radialGradient id="sc-taupe-body" cx="35%" cy="26%" r="72%">
        <stop offset="0%" stopColor="#9A8E83" />
        <stop offset="58%" stopColor="#645A52" />
        <stop offset="100%" stopColor="#3E3732" />
      </radialGradient>
      <radialGradient id="sc-shadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#3B2378" stopOpacity="0.34" />
        <stop offset="100%" stopColor="#3B2378" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Ground contact shadow */}
    <ellipse cx="98" cy="134" rx="64" ry="11" fill="url(#sc-shadow)" />

    {/* Yellow rear torus ring */}
    <g transform="translate(36 82) rotate(-18)">
      <ellipse cx="22" cy="24" rx="22" ry="24" fill="url(#sc-yellow-body)" />
      <ellipse cx="23" cy="24" rx="10" ry="11" fill="#A996F5" />
      <ellipse cx="22" cy="24" rx="10.5" ry="11.5" fill="none" stroke="#BA9200" strokeWidth="1.5" opacity="0.5" />
    </g>

    {/* Dark slate horizontal cylinder */}
    <g transform="translate(18 42) rotate(12)">
      <rect x="6" y="4" width="52" height="44" rx="22" fill="url(#sc-slate-body)" />
      <ellipse cx="20" cy="26" rx="14" ry="21" fill="#2A3139" />
      <ellipse cx="20" cy="26" rx="7.5" ry="12" fill="#171C22" />
      <path d="M22 6C38 6 50 14 52 24" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.16" />
    </g>

    {/* Bottom rounded taupe clay cube */}
    <g transform="translate(72 78) rotate(8)">
      <rect x="0" y="0" width="50" height="46" rx="18" fill="url(#sc-taupe-body)" />
      <path d="M12 7C20 4 32 5 39 10" stroke="white" strokeWidth="2.4" strokeLinecap="round" opacity="0.22" />
      <ellipse cx="32" cy="36" rx="12" ry="6" fill="#2C2622" opacity="0.22" />
    </g>

    {/* Middle rounded lavender-grey clay cube */}
    <g transform="translate(74 44) rotate(-6)">
      <rect x="0" y="0" width="56" height="46" rx="19" fill="url(#sc-mauve-body)" />
      <path d="M12 8C22 4 36 5 44 10" stroke="white" strokeWidth="2.8" strokeLinecap="round" opacity="0.35" />
      <ellipse cx="18" cy="18" rx="9" ry="5" fill="white" opacity="0.16" />
    </g>

    {/* Vibrant orange matte tube top-right */}
    <g transform="translate(76 2) rotate(24)">
      <rect x="0" y="8" width="56" height="42" rx="21" fill="url(#sc-orange-body)" />
      <ellipse cx="42" cy="29" rx="14" ry="20.5" fill="#F89A2E" />
      <ellipse cx="42.5" cy="29" rx="9.5" ry="14" fill="url(#sc-orange-hole)" />
      <path d="M12 12C22 9 32 9 39 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.32" />
    </g>
  </svg>
);

export const BalanceSculptArt: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 130 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`select-none pointer-events-none ${className}`}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="bl-bowl-outer" cx="38%" cy="28%" r="72%">
        <stop offset="0%" stopColor="#FCE7D8" />
        <stop offset="58%" stopColor="#E6BBA2" />
        <stop offset="100%" stopColor="#B8866C" />
      </radialGradient>
      <radialGradient id="bl-bowl-inner" cx="62%" cy="62%" r="65%">
        <stop offset="0%" stopColor="#9C6E58" />
        <stop offset="65%" stopColor="#D7A78D" />
        <stop offset="100%" stopColor="#F5DAC7" />
      </radialGradient>
      <radialGradient id="bl-teal-orb" cx="32%" cy="28%" r="72%">
        <stop offset="0%" stopColor="#8FD0C6" />
        <stop offset="55%" stopColor="#468C85" />
        <stop offset="100%" stopColor="#234F4B" />
      </radialGradient>
      <radialGradient id="bl-peach-orb" cx="32%" cy="26%" r="72%">
        <stop offset="0%" stopColor="#FFD2AF" />
        <stop offset="60%" stopColor="#D9986E" />
        <stop offset="100%" stopColor="#996140" />
      </radialGradient>
      <radialGradient id="bl-shadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#2D5A9E" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#2D5A9E" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Soft contact shadow */}
    <ellipse cx="68" cy="96" rx="50" ry="9" fill="url(#bl-shadow)" />

    {/* Tilted ceramic dish */}
    <g transform="translate(52 10) rotate(22)">
      <ellipse cx="32" cy="56" rx="22" ry="8" fill="#BA8B73" />
      <path
        d="M8 28C8 48 18 62 32 62C46 62 56 48 56 28Z"
        fill="url(#bl-bowl-outer)"
      />
      <ellipse cx="32" cy="28" rx="24" ry="18" fill="url(#bl-bowl-inner)" />
      <ellipse cx="32" cy="28" rx="24" ry="18" fill="none" stroke="white" strokeWidth="1.2" opacity="0.45" />
    </g>

    {/* Ribbed sage-teal wellness pebble */}
    <g transform="translate(12 58)">
      <circle cx="22" cy="22" r="20" fill="url(#bl-teal-orb)" />
      <path d="M5 18C14 14 28 14 39 18" stroke="#1E423F" strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
      <path d="M4 25C15 21 30 21 40 25" stroke="#1E423F" strokeWidth="1.6" strokeLinecap="round" opacity="0.4" />
      <path d="M8 32C17 29 28 29 36 32" stroke="#1E423F" strokeWidth="1.4" strokeLinecap="round" opacity="0.35" />
      <ellipse cx="14" cy="11" rx="6" ry="3" fill="white" opacity="0.35" transform="rotate(-18 14 11)" />
    </g>

    {/* Small warm peach sphere */}
    <g transform="translate(48 72)">
      <circle cx="12" cy="12" r="11" fill="url(#bl-peach-orb)" />
      <ellipse cx="8.5" cy="7.5" rx="3.5" ry="2" fill="white" opacity="0.45" transform="rotate(-22 8.5 7.5)" />
    </g>
  </svg>
);

export const FoodSculptArt: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 110 90"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`select-none pointer-events-none ${className}`}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="fd-emerald" cx="32%" cy="26%" r="72%">
        <stop offset="0%" stopColor="#8CF2BE" />
        <stop offset="55%" stopColor="#26B97A" />
        <stop offset="100%" stopColor="#0E6B43" />
      </radialGradient>
      <radialGradient id="fd-coral" cx="32%" cy="26%" r="72%">
        <stop offset="0%" stopColor="#FFBDA8" />
        <stop offset="55%" stopColor="#F06A4B" />
        <stop offset="100%" stopColor="#A9321C" />
      </radialGradient>
      <radialGradient id="fd-cream" cx="35%" cy="26%" r="72%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="65%" stopColor="#F3EFE8" />
        <stop offset="100%" stopColor="#CFC6BA" />
      </radialGradient>
      <radialGradient id="fd-shadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#A86104" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#A86104" stopOpacity="0" />
      </radialGradient>
    </defs>

    <ellipse cx="58" cy="78" rx="40" ry="8" fill="url(#fd-shadow)" />

    {/* Cream matte disc */}
    <ellipse cx="44" cy="54" rx="22" ry="18" fill="url(#fd-cream)" transform="rotate(-12 44 54)" />

    {/* Emerald leaf sphere */}
    <circle cx="72" cy="40" r="20" fill="url(#fd-emerald)" />
    <ellipse cx="64" cy="30" rx="6" ry="3.2" fill="white" opacity="0.38" transform="rotate(-24 64 30)" />

    {/* Coral accent pebble */}
    <circle cx="52" cy="64" r="11" fill="url(#fd-coral)" />
    <ellipse cx="48" cy="59.5" rx="3.5" ry="1.9" fill="white" opacity="0.45" transform="rotate(-20 48 59.5)" />
  </svg>
);
