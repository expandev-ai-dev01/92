import { getCardClassName } from './variants';
import type { CardProps } from './types';

/**
 * @component Card
 * @summary Container card component for grouped content
 * @domain core
 * @type ui-component
 * @category display
 */
export const Card = (props: CardProps) => {
  const { children, className } = props;

  return <div className={getCardClassName({ className })}>{children}</div>;
};
