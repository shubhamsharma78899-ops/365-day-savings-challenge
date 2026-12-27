import React from 'react';

export interface AvatarOption {
  id: string;
  label: string;
  bgColor: string;
  render: () => React.ReactNode;
}

const STROKE = '#242824';

export const AVATARS: AvatarOption[] = [
  {
    id: 'sprout',
    label: 'Aarav',
    bgColor: '#DCE8DA',
    render: () => (
      <g>
        <circle cx="50" cy="54" r="24" fill="#F4C7A1" stroke={STROKE} strokeWidth="2.5" />
        {/* Hair */}
        <path
          d="M27 48 C27 30, 73 30, 73 48 C67 38, 33 38, 27 48 Z"
          fill="#2D3A30"
          stroke={STROKE}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Little sprout on top */}
        <path d="M50 32 L50 22" stroke={STROKE} strokeWidth="2.5" strokeLinecap="round" />
        <path
          d="M50 24 C50 17, 60 16, 61 22 C58 26, 52 26, 50 24 Z"
          fill="#5B8C6A"
          stroke={STROKE}
          strokeWidth="2"
        />
        {/* Eyes & Smile */}
        <circle cx="41" cy="53" r="2.6" fill={STROKE} />
        <circle cx="59" cy="53" r="2.6" fill={STROKE} />
        <path d="M43 62 Q50 67 57 62" fill="none" stroke={STROKE} strokeWidth="2.5" strokeLinecap="round" />
        {/* Cheeks */}
        <circle cx="35" cy="58" r="3" fill="#E89D86" opacity="0.6" />
        <circle cx="65" cy="58" r="3" fill="#E89D86" opacity="0.6" />
      </g>
    ),
  },
  {
    id: 'sunny',
    label: 'Maya',
    bgColor: '#F6E6BF',
    render: () => (
      <g>
        {/* Back hair */}
        <circle cx="50" cy="48" r="28" fill="#5A3E2B" stroke={STROKE} strokeWidth="2.5" />
        <circle cx="50" cy="54" r="23" fill="#E5A97C" stroke={STROKE} strokeWidth="2.5" />
        {/* Bangs */}
        <path
          d="M28 46 Q40 36 50 43 Q60 36 72 46 C70 33, 30 33, 28 46 Z"
          fill="#5A3E2B"
          stroke={STROKE}
          strokeWidth="2.5"
        />
        {/* Round glasses */}
        <circle cx="41" cy="53" r="6.5" fill="#FFFFFF" fillOpacity="0.45" stroke={STROKE} strokeWidth="2.2" />
        <circle cx="59" cy="53" r="6.5" fill="#FFFFFF" fillOpacity="0.45" stroke={STROKE} strokeWidth="2.2" />
        <line x1="47.5" y1="53" x2="52.5" y2="53" stroke={STROKE} strokeWidth="2.2" />
        <circle cx="41" cy="53" r="2.2" fill={STROKE} />
        <circle cx="59" cy="53" r="2.2" fill={STROKE} />
        <path d="M44 64 Q50 68 56 64" fill="none" stroke={STROKE} strokeWidth="2.5" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'beanie',
    label: 'Kabir',
    bgColor: '#D6E4E8',
    render: () => (
      <g>
        <circle cx="50" cy="56" r="23" fill="#F2C29B" stroke={STROKE} strokeWidth="2.5" />
        {/* Beanie */}
        <path
          d="M26 47 C26 24, 74 24, 74 47 Z"
          fill="#244C3A"
          stroke={STROKE}
          strokeWidth="2.5"
        />
        <rect
          x="24"
          y="42"
          width="52"
          height="10"
          rx="5"
          fill="#E9BD68"
          stroke={STROKE}
          strokeWidth="2.5"
        />
        <circle cx="50" cy="24" r="5" fill="#E9BD68" stroke={STROKE} strokeWidth="2.2" />
        {/* Happy eyes */}
        <path d="M37 56 Q41 52 45 56" fill="none" stroke={STROKE} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M55 56 Q59 52 63 56" fill="none" stroke={STROKE} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M43 65 Q50 70 57 65" fill="none" stroke={STROKE} strokeWidth="2.5" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'beret',
    label: 'Ananya',
    bgColor: '#EBD9D5',
    render: () => (
      <g>
        <circle cx="50" cy="55" r="23" fill="#D99B72" stroke={STROKE} strokeWidth="2.5" />
        {/* Hair curls */}
        <circle cx="29" cy="52" r="8" fill="#2B2625" stroke={STROKE} strokeWidth="2.2" />
        <circle cx="71" cy="52" r="8" fill="#2B2625" stroke={STROKE} strokeWidth="2.2" />
        <circle cx="50" cy="55" r="23" fill="#D99B72" stroke={STROKE} strokeWidth="2.5" />
        {/* Beret */}
        <path
          d="M25 42 C24 27, 68 22, 76 39 C64 43, 36 44, 25 42 Z"
          fill="#B85D4E"
          stroke={STROKE}
          strokeWidth="2.5"
        />
        <path d="M49 27 L52 22" stroke={STROKE} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="41" cy="54" r="2.5" fill={STROKE} />
        <circle cx="59" cy="54" r="2.5" fill={STROKE} />
        <path d="M44 63 Q50 67 56 63" fill="none" stroke={STROKE} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="35" cy="59" r="3" fill="#D67568" opacity="0.5" />
        <circle cx="65" cy="59" r="3" fill="#D67568" opacity="0.5" />
      </g>
    ),
  },
  {
    id: 'headphones',
    label: 'Rohan',
    bgColor: '#E2DFEC',
    render: () => (
      <g>
        {/* Headphone band */}
        <path d="M23 52 C23 24, 77 24, 77 52" fill="none" stroke="#244C3A" strokeWidth="5" strokeLinecap="round" />
        <circle cx="50" cy="55" r="23" fill="#F3CCA8" stroke={STROKE} strokeWidth="2.5" />
        {/* Hair */}
        <path
          d="M28 48 C30 32, 70 32, 72 48 C63 40, 38 40, 28 48 Z"
          fill="#3E3A4B"
          stroke={STROKE}
          strokeWidth="2.5"
        />
        {/* Earcups */}
        <rect x="20" y="45" width="9" height="18" rx="4.5" fill="#E9BD68" stroke={STROKE} strokeWidth="2.2" />
        <rect x="71" y="45" width="9" height="18" rx="4.5" fill="#E9BD68" stroke={STROKE} strokeWidth="2.2" />
        <circle cx="41" cy="54" r="2.5" fill={STROKE} />
        <circle cx="59" cy="54" r="2.5" fill={STROKE} />
        <path d="M44 63 Q50 67 56 63" fill="none" stroke={STROKE} strokeWidth="2.5" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'buns',
    label: 'Zoya',
    bgColor: '#DDF0E8',
    render: () => (
      <g>
        {/* Space buns */}
        <circle cx="29" cy="34" r="10" fill="#2B303A" stroke={STROKE} strokeWidth="2.5" />
        <circle cx="71" cy="34" r="10" fill="#2B303A" stroke={STROKE} strokeWidth="2.5" />
        <circle cx="50" cy="55" r="23" fill="#EBB48A" stroke={STROKE} strokeWidth="2.5" />
        <path
          d="M28 47 C30 31, 70 31, 72 47 C62 39, 38 39, 28 47 Z"
          fill="#2B303A"
          stroke={STROKE}
          strokeWidth="2.5"
        />
        <circle cx="41" cy="54" r="2.5" fill={STROKE} />
        <circle cx="59" cy="54" r="2.5" fill={STROKE} />
        {/* Wink / smile */}
        <path d="M43 62 Q50 68 57 62" fill="none" stroke={STROKE} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="35" cy="59" r="3" fill="#E5897C" opacity="0.55" />
        <circle cx="65" cy="59" r="3" fill="#E5897C" opacity="0.55" />
      </g>
    ),
  },
  {
    id: 'bandana',
    label: 'Dev',
    bgColor: '#F3DFC8',
    render: () => (
      <g>
        <circle cx="50" cy="55" r="23" fill="#C98A5B" stroke={STROKE} strokeWidth="2.5" />
        {/* Curly top */}
        <path
          d="M28 45 C26 30, 42 25, 50 28 C58 25, 74 30, 72 45 Z"
          fill="#252422"
          stroke={STROKE}
          strokeWidth="2.5"
        />
        {/* Headband */}
        <path
          d="M27 43 Q50 38 73 43 L73 49 Q50 44 27 49 Z"
          fill="#5B8C6A"
          stroke={STROKE}
          strokeWidth="2.2"
        />
        <circle cx="41" cy="55" r="2.5" fill={STROKE} />
        <circle cx="59" cy="55" r="2.5" fill={STROKE} />
        <path d="M43 64 Q50 69 57 64" fill="none" stroke={STROKE} strokeWidth="2.5" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'bob',
    label: 'Meera',
    bgColor: '#EAE4D3',
    render: () => (
      <g>
        {/* Bob hair */}
        <path
          d="M23 58 C23 26, 77 26, 77 58 L74 72 L26 72 Z"
          fill="#3A2D28"
          stroke={STROKE}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="50" cy="55" r="22" fill="#F5C9A6" stroke={STROKE} strokeWidth="2.5" />
        <path
          d="M29 45 Q42 36 52 44 Q62 36 71 45 C68 32, 32 32, 29 45 Z"
          fill="#3A2D28"
          stroke={STROKE}
          strokeWidth="2.3"
        />
        {/* Hairpin */}
        <rect x="61" y="38" width="9" height="4" rx="2" fill="#E9BD68" stroke={STROKE} strokeWidth="1.5" />
        <circle cx="41" cy="54" r="2.5" fill={STROKE} />
        <circle cx="59" cy="54" r="2.5" fill={STROKE} />
        <path d="M44 63 Q50 67 56 63" fill="none" stroke={STROKE} strokeWidth="2.5" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'cap',
    label: 'Vikram',
    bgColor: '#D8E8D4',
    render: () => (
      <g>
        <circle cx="50" cy="56" r="23" fill="#E8B084" stroke={STROKE} strokeWidth="2.5" />
        {/* Cap */}
        <path
          d="M26 46 C26 26, 74 26, 74 46 Z"
          fill="#D4845A"
          stroke={STROKE}
          strokeWidth="2.5"
        />
        <path
          d="M24 45 L79 45 C79 49, 68 51, 52 49 L24 48 Z"
          fill="#E9BD68"
          stroke={STROKE}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <circle cx="41" cy="56" r="2.5" fill={STROKE} />
        <circle cx="59" cy="56" r="2.5" fill={STROKE} />
        <path d="M43 65 Q50 69 57 65" fill="none" stroke={STROKE} strokeWidth="2.5" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'leaf',
    label: 'Tara',
    bgColor: '#EFE4D2',
    render: () => (
      <g>
        <circle cx="50" cy="55" r="23" fill="#F2C8A2" stroke={STROKE} strokeWidth="2.5" />
        {/* Wavy hair */}
        <path
          d="M26 50 C25 27, 75 27, 74 50 C65 40, 35 40, 26 50 Z"
          fill="#6C493A"
          stroke={STROKE}
          strokeWidth="2.5"
        />
        {/* Golden star clip */}
        <polygon
          points="66,35 68,40 73,40 69,43 70,48 66,45 62,48 63,43 59,40 64,40"
          fill="#E9BD68"
          stroke={STROKE}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Freckles */}
        <circle cx="35" cy="57" r="1.2" fill="#B57A56" />
        <circle cx="38" cy="59" r="1.2" fill="#B57A56" />
        <circle cx="65" cy="57" r="1.2" fill="#B57A56" />
        <circle cx="62" cy="59" r="1.2" fill="#B57A56" />
        <circle cx="41" cy="53" r="2.5" fill={STROKE} />
        <circle cx="59" cy="53" r="2.5" fill={STROKE} />
        <path d="M44 63 Q50 67 56 63" fill="none" stroke={STROKE} strokeWidth="2.5" strokeLinecap="round" />
      </g>
    ),
  },
];

export function getAvatarById(id: string): AvatarOption {
  return AVATARS.find((a) => a.id === id) ?? AVATARS[0];
}

interface UserAvatarProps {
  avatarId: string;
  size?: number;
  className?: string;
}

export const UserAvatar: React.FC<UserAvatarProps> = ({
  avatarId,
  size = 44,
  className = '',
}) => {
  const avatar = getAvatarById(avatarId);

  return (
    <div
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#242824]/15 ${className}`}
      style={{
        width: size,
        height: size,
        backgroundColor: avatar.bgColor,
      }}
      aria-label={`Avatar ${avatar.label}`}
    >
      <svg viewBox="0 0 100 100" className="h-full w-full">
        {avatar.render()}
      </svg>
    </div>
  );
};
