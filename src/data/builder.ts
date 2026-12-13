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

export const CAKE_CATALOG: CakeCatalogItem[] = [
  { id: 'red-velvet', name: 'Red Velvet', image: 'flavourRedVelvet' },
  { id: 'chocolate-truffle', name: 'Chocolate Truffle', image: 'flavourChocolate' },
  { id: 'butterscotch', name: 'Butterscotch', image: 'flavourButterscotch' },
  { id: 'pineapple', name: 'Pineapple', image: 'flavourPineapple' },
  { id: 'black-forest', name: 'Black Forest', image: 'flavourBlackForest' },
  { id: 'vanilla', name: 'Vanilla', image: 'flavourVanilla' },
  { id: 'birthday', name: 'Birthday', image: 'themeBirthday' },
  { id: 'vehicle-theme', name: 'Jeep / Vehicle Theme', image: 'themeVehicle' },
  { id: 'princess-butterfly', name: 'Princess Butterfly', image: 'themePrincess' },
  { id: 'floral', name: 'Floral', image: 'themeFloral' },
];

export const CAKE_WEIGHTS: CakeWeightOption[] = [
  { id: '0.5', label: '0.5 kg' },
  { id: '1', label: '1 kg' },
  { id: '2', label: '2 kg' },
];
