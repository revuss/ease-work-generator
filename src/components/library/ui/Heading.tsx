import type { HTMLAttributes } from 'react';

export type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  as?: 'h1' | 'h2' | 'h3';
  size?: 'hero' | 'section' | 'card';
};
export function Heading({
  as: Tag = 'h2',
  size = 'section',
  className = '',
  ...props
}: HeadingProps) {
  return (
    <Tag
      className={`kit-heading kit-heading--${size} ${className}`}
      {...props}
    />
  );
}
