import type { Cake } from '../../types';

export interface CakeCardProps {
  cake: Cake;
  onClick?: (cakeId: string) => void;
}
