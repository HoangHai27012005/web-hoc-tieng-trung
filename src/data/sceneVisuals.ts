export interface SceneVisualConfig {
  sceneImage: string;
  sceneLabel: string;
  partnerAvatar: string;
  learnerAvatar: string;
  accentGradient: string;
}

const DEFAULT_LEARNER_AVATAR = './avatars/learner-minh-an.webp';

const SCENARIO_VISUAL_MAP: Record<string, SceneVisualConfig> = {
  'cafe-milk-tea': {
    sceneImage: './scenes/milk-tea-shop.webp',
    sceneLabel: 'Tiệm trà sữa ấm cúng',
    partnerAvatar: './avatars/barista-staff.webp',
    learnerAvatar: DEFAULT_LEARNER_AVATAR,
    accentGradient: 'from-amber-950/75 via-amber-900/35 to-transparent',
  },
  'greetings-intro': {
    sceneImage: './scenes/cafe-sunny.webp',
    sceneLabel: 'Quán cà phê gặp gỡ',
    partnerAvatar: './avatars/friend-a-ming.webp',
    learnerAvatar: DEFAULT_LEARNER_AVATAR,
    accentGradient: 'from-teal-950/75 via-teal-900/35 to-transparent',
  },
  'shopping-bargain': {
    sceneImage: './scenes/fashion-shop.webp',
    sceneLabel: 'Cửa hàng mua sắm',
    partnerAvatar: './avatars/shop-owner.webp',
    learnerAvatar: DEFAULT_LEARNER_AVATAR,
    accentGradient: 'from-rose-950/75 via-rose-900/35 to-transparent',
  },
  'restaurant-order': {
    sceneImage: './scenes/restaurant.webp',
    sceneLabel: 'Nhà hàng ấm áp',
    partnerAvatar: './avatars/barista-staff.webp',
    learnerAvatar: DEFAULT_LEARNER_AVATAR,
    accentGradient: 'from-orange-950/75 via-orange-900/35 to-transparent',
  },
  'asking-directions': {
    sceneImage: './scenes/subway-street.webp',
    sceneLabel: 'Ga tàu điện & phố',
    partnerAvatar: './avatars/friend-a-ming.webp',
    learnerAvatar: DEFAULT_LEARNER_AVATAR,
    accentGradient: 'from-sky-950/75 via-sky-900/35 to-transparent',
  },
  'rp-shopkeeper-milk-tea': {
    sceneImage: './scenes/milk-tea-shop.webp',
    sceneLabel: 'Quầy order trà sữa',
    partnerAvatar: './avatars/friend-xiao-mei.webp',
    learnerAvatar: './avatars/barista-staff.webp',
    accentGradient: 'from-orange-950/75 via-orange-900/35 to-transparent',
  },
  'rp-cafe-friend': {
    sceneImage: './scenes/cafe-sunny.webp',
    sceneLabel: 'Quán cà phê cuối tuần',
    partnerAvatar: './avatars/friend-a-ming.webp',
    learnerAvatar: DEFAULT_LEARNER_AVATAR,
    accentGradient: 'from-amber-950/75 via-amber-900/35 to-transparent',
  },
  'rp-car-rental': {
    sceneImage: './scenes/subway-street.webp',
    sceneLabel: 'Quầy thuê xe gần sân bay',
    partnerAvatar: './avatars/shop-owner.webp',
    learnerAvatar: DEFAULT_LEARNER_AVATAR,
    accentGradient: 'from-sky-950/75 via-slate-900/35 to-transparent',
  },
  'rp-hotel-checkin': {
    sceneImage: './scenes/hotel-lobby.webp',
    sceneLabel: 'Sảnh lễ tân khách sạn',
    partnerAvatar: './avatars/hotel-staff.webp',
    learnerAvatar: DEFAULT_LEARNER_AVATAR,
    accentGradient: 'from-teal-950/75 via-teal-900/35 to-transparent',
  },
  'rp-fashion-shop': {
    sceneImage: './scenes/fashion-shop.webp',
    sceneLabel: 'Shop thời trang hiện đại',
    partnerAvatar: './avatars/friend-xiao-mei.webp',
    learnerAvatar: './avatars/shop-owner.webp',
    accentGradient: 'from-fuchsia-950/75 via-fuchsia-900/35 to-transparent',
  },
};

export function resolveScenarioVisuals(params: {
  id?: string;
  title?: string;
  category?: string;
  setting?: string;
  partnerName?: string;
}): SceneVisualConfig {
  if (params.id && SCENARIO_VISUAL_MAP[params.id]) {
    return SCENARIO_VISUAL_MAP[params.id];
  }

  const haystack = [params.title, params.category, params.setting, params.partnerName]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  let sceneImage = './scenes/cafe-sunny.webp';
  let sceneLabel = 'Bối cảnh giao tiếp';
  let partnerAvatar = './avatars/friend-a-ming.webp';
  let accentGradient = 'from-slate-950/75 via-slate-900/35 to-transparent';

  if (/trà sữa|milk tea|bánh|bakery|barista|order/.test(haystack)) {
    sceneImage = './scenes/milk-tea-shop.webp';
    sceneLabel = 'Tiệm trà sữa & bánh';
    partnerAvatar = './avatars/barista-staff.webp';
    accentGradient = 'from-amber-950/75 via-amber-900/35 to-transparent';
  } else if (/nhà hàng|restaurant|ăn|món|cay|lẩu|cơm/.test(haystack)) {
    sceneImage = './scenes/restaurant.webp';
    sceneLabel = 'Nhà hàng ẩm thực';
    partnerAvatar = './avatars/barista-staff.webp';
    accentGradient = 'from-orange-950/75 via-orange-900/35 to-transparent';
  } else if (/khách sạn|hotel|lễ tân|check-in|phòng/.test(haystack)) {
    sceneImage = './scenes/hotel-lobby.webp';
    sceneLabel = 'Sảnh khách sạn';
    partnerAvatar = './avatars/hotel-staff.webp';
    accentGradient = 'from-teal-950/75 via-teal-900/35 to-transparent';
  } else if (/thời trang|quần áo|shop|mua sắm|mặc cả|size/.test(haystack)) {
    sceneImage = './scenes/fashion-shop.webp';
    sceneLabel = 'Cửa hàng thời trang';
    partnerAvatar = './avatars/friend-xiao-mei.webp';
    accentGradient = 'from-rose-950/75 via-rose-900/35 to-transparent';
  } else if (/tàu|ga|đường|xe|du lịch|sân bay|taxi/.test(haystack)) {
    sceneImage = './scenes/subway-street.webp';
    sceneLabel = 'Đường phố & giao thông';
    partnerAvatar = './avatars/shop-owner.webp';
    accentGradient = 'from-sky-950/75 via-sky-900/35 to-transparent';
  } else if (/mỹ|lan|cô|chị|nữ|tiểu/.test(haystack)) {
    partnerAvatar = './avatars/friend-xiao-mei.webp';
  }

  return {
    sceneImage,
    sceneLabel,
    partnerAvatar,
    learnerAvatar: DEFAULT_LEARNER_AVATAR,
    accentGradient,
  };
}

export function resolveDialogueSpeakerAvatar(params: {
  speaker: string;
  side: 'left' | 'right';
  visuals: SceneVisualConfig;
}): string {
  const lower = params.speaker.toLowerCase();
  if (lower.includes('minh an') || lower.includes('bạn')) {
    return params.visuals.learnerAvatar;
  }
  return params.side === 'left' ? params.visuals.partnerAvatar : params.visuals.learnerAvatar;
}
