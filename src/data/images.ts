export interface DemoImageAsset {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  referenceUsed: string;
  isDemo: true;
  pendingFallback?: boolean;
}

export const DEMO_IMAGES: Record<string, DemoImageAsset> = {
  heroCake: {
    id: 'heroCake',
    src: '/assets/demo/hero-cake.webp',
    alt: 'Celebration cake with orange glaze, warm cream layers, and cherries on a dark wood cafe table (demo placeholder)',
    width: 800,
    height: 800,
    referenceUsed: 'cake-princess-butterfly + cake-red-velvet',
    isDemo: true,
  },
  redVelvet: {
    id: 'redVelvet',
    src: '/assets/demo/red-velvet.webp',
    alt: 'Red velvet celebration cake slice with cream cheese frosting on a white plate (demo placeholder)',
    width: 800,
    height: 800,
    referenceUsed: 'cake-red-velvet',
    isDemo: true,
  },
  burgerFries: {
    id: 'burgerFries',
    src: '/assets/demo/burger-fries.webp',
    alt: 'Crispy cafe burger with golden salted fries on a white plate (demo placeholder)',
    width: 800,
    height: 800,
    referenceUsed: 'food-burger-peach-tea',
    isDemo: true,
  },
  peachIcedTea: {
    id: 'peachIcedTea',
    src: '/assets/demo/peach-iced-tea.webp',
    alt: 'Peach iced tea in a tall glass with ice cubes and a peach slice (demo placeholder)',
    width: 800,
    height: 800,
    referenceUsed: 'food-burger-peach-tea',
    isDemo: true,
  },
  icedAmericano: {
    id: 'icedAmericano',
    src: '/assets/demo/iced-americano.webp',
    alt: 'Iced americano in a tall glass with ice cubes and a striped straw (demo placeholder)',
    width: 800,
    height: 800,
    referenceUsed: 'drink-iced-americano',
    isDemo: true,
  },
  cheesecake: {
    id: 'cheesecake',
    src: '/assets/demo/cheesecake.webp',
    alt: 'Creamy baked cheesecake slice on a white ceramic plate with a fork (demo placeholder)',
    width: 800,
    height: 800,
    referenceUsed: 'pastry-cheesecake',
    isDemo: true,
  },
  chocolateShake: {
    id: 'chocolateShake',
    src: '/assets/demo/chocolate-shake.webp',
    alt: 'Thick chocolate milkshake topped with whipped cream and chocolate drizzle (demo placeholder)',
    width: 800,
    height: 800,
    referenceUsed: 'food-burger-peach-tea + food-choc-shake',
    isDemo: true,
  },
  customVehicleCake: {
    id: 'customVehicleCake',
    src: '/assets/demo/custom-vehicle-cake.webp',
    alt: 'Custom white and charcoal celebration cake with a miniature off-road jeep topper (demo placeholder)',
    width: 800,
    height: 800,
    referenceUsed: 'cake-thar-jeep',
    isDemo: true,
  },
  ambienceBrickWall: {
    id: 'ambienceBrickWall',
    src: '/assets/demo/ambience-brick-wall.webp',
    alt: 'Cozy cafe interior with exposed red-brick wall, orange and white balloons, and chairs (demo placeholder)',
    width: 1600,
    height: 900,
    referenceUsed: 'interior-brick-wall',
    isDemo: true,
  },
  ambienceEdisonBulbs: {
    id: 'ambienceEdisonBulbs',
    src: '/assets/demo/ambience-edison-bulbs.webp',
    alt: 'Hanging warm Edison bulbs with green ivy vines along exposed red-brick wall (demo placeholder)',
    width: 1600,
    height: 900,
    referenceUsed: 'interior-bulbs-ceiling',
    isDemo: true,
  },
  ambiencePastryCounter: {
    id: 'ambiencePastryCounter',
    src: '/assets/demo/ambience-pastry-counter.webp',
    alt: 'Glass pastry display counter with orange and white cafe seating (demo placeholder)',
    width: 1600,
    height: 900,
    referenceUsed: 'interior-story-1 + interior-story-2',
    isDemo: true,
  },
  flavourRedVelvet: {
    id: 'flavourRedVelvet',
    src: '/assets/demo/flavour-red-velvet.webp',
    alt: 'Red velvet cake with velvety cream cheese frosting (demo placeholder)',
    width: 800,
    height: 800,
    referenceUsed: 'cake-red-velvet (reused from red-velvet.webp)',
    isDemo: true,
  },
  flavourChocolate: {
    id: 'flavourChocolate',
    src: '/assets/demo/flavour-chocolate.webp',
    alt: 'Dark chocolate truffle cake with glossy ganache finish (demo placeholder)',
    width: 800,
    height: 800,
    referenceUsed: 'cake-red-velvet + cake-thar-jeep',
    isDemo: true,
  },
  flavourButterscotch: {
    id: 'flavourButterscotch',
    src: '/assets/demo/flavour-butterscotch.webp',
    alt: 'Golden caramel butterscotch cake topped with crunchy praline brittle (demo placeholder)',
    width: 800,
    height: 800,
    referenceUsed: 'pastry-cheesecake + cake-princess-butterfly',
    isDemo: true,
  },
  flavourPineapple: {
    id: 'flavourPineapple',
    src: '/assets/demo/flavour-pineapple.webp',
    alt: 'Fresh tropical pineapple cream cake with whipped rosettes and cherries (demo placeholder)',
    width: 800,
    height: 800,
    referenceUsed: 'cake-red-velvet + cake-princess-butterfly',
    isDemo: true,
    pendingFallback: true,
  },
  flavourBlackForest: {
    id: 'flavourBlackForest',
    src: '/assets/demo/flavour-black-forest.webp',
    alt: 'Classic Black Forest cake with chocolate shavings and red cherries (demo placeholder)',
    width: 800,
    height: 800,
    referenceUsed: 'cake-red-velvet + cake-thar-jeep',
    isDemo: true,
    pendingFallback: true,
  },
  flavourVanilla: {
    id: 'flavourVanilla',
    src: '/assets/demo/flavour-vanilla.webp',
    alt: 'Classic warm cream vanilla bean cake garnished with fresh berries (demo placeholder)',
    width: 800,
    height: 800,
    referenceUsed: 'cake-princess-butterfly + pastry-cheesecake',
    isDemo: true,
    pendingFallback: true,
  },
  themeBirthday: {
    id: 'themeBirthday',
    src: '/assets/demo/theme-birthday.webp',
    alt: 'Classic tiered birthday celebration cake with buttercream piping and glaze drips (demo placeholder)',
    width: 800,
    height: 800,
    referenceUsed: 'cake-princess-butterfly + cake-red-velvet (reused from hero-cake.webp)',
    isDemo: true,
  },
  themeVehicle: {
    id: 'themeVehicle',
    src: '/assets/demo/theme-vehicle.webp',
    alt: 'Off-road jeep theme custom celebration cake with checkered flags (demo placeholder)',
    width: 800,
    height: 800,
    referenceUsed: 'cake-thar-jeep',
    isDemo: true,
  },
  themePrincess: {
    id: 'themePrincess',
    src: '/assets/demo/theme-princess.webp',
    alt: 'Pink princess butterfly celebration cake with delicate buttercream detailing (demo placeholder)',
    width: 800,
    height: 800,
    referenceUsed: 'cake-princess-butterfly',
    isDemo: true,
    pendingFallback: true,
  },
  themeFloral: {
    id: 'themeFloral',
    src: '/assets/demo/theme-floral.webp',
    alt: 'Piped buttercream floral celebration cake with pastel botanical blooms (demo placeholder)',
    width: 800,
    height: 800,
    referenceUsed: 'cake-princess-butterfly + pastry-cheesecake',
    isDemo: true,
    pendingFallback: true,
  },
};

export type DemoImageKey =
  | 'heroCake'
  | 'redVelvet'
  | 'burgerFries'
  | 'peachIcedTea'
  | 'icedAmericano'
  | 'cheesecake'
  | 'chocolateShake'
  | 'customVehicleCake'
  | 'ambienceBrickWall'
  | 'ambienceEdisonBulbs'
  | 'ambiencePastryCounter'
  | 'flavourRedVelvet'
  | 'flavourChocolate'
  | 'flavourButterscotch'
  | 'flavourPineapple'
  | 'flavourBlackForest'
  | 'flavourVanilla'
  | 'themeBirthday'
  | 'themeVehicle'
  | 'themePrincess'
  | 'themeFloral';

export const SITE_ASSETS = {
  logo: {
    src: '/assets/logo.png',
    alt: '7th Heaven Cafe, Kankavli logo',
    width: 240,
    height: 240,
  },
} as const;
