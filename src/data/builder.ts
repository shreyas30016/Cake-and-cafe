import type { DemoImageKey } from './images';

export type CakeWeightId = '0.5' | '1' | '2';

export interface CakeCatalogItem {
  id: string;
  name: string;
  image: DemoImageKey;
}

export interface CakeWeightOption {
  id: CakeWeightId;
  label: string;
}

// Show all cakes with verified image files; missing-quota items (Pineapple, Black Forest, Vanilla, Princess Butterfly, Floral) stay hidden
export const CAKE_CATALOG: CakeCatalogItem[] = [
  { id: 'red-velvet', name: 'Red Velvet', image: 'flavourRedVelvet' },
  { id: 'chocolate-truffle', name: 'Chocolate Truffle', image: 'flavourChocolate' },
  { id: 'butterscotch', name: 'Butterscotch', image: 'flavourButterscotch' },
  { id: 'birthday', name: 'Birthday', image: 'themeBirthday' },
  { id: 'vehicle-theme', name: 'Jeep / Vehicle Theme', image: 'themeVehicle' },
];

export const CAKE_WEIGHTS: CakeWeightOption[] = [
  { id: '0.5', label: '0.5 kg' },
  { id: '1', label: '1 kg' },
  { id: '2', label: '2 kg' },
];
