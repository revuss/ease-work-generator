import type { HTMLAttributes } from 'react';

export type TextProps = HTMLAttributes<HTMLParagraphElement> & {
  tone?: 'default' | 'muted';
};
export function Text({
  tone = 'default',
  className = '',
  ...props
}: TextProps) {
  return <p className={`kit-text kit-text--${tone} ${className}`} {...props} />;
}
