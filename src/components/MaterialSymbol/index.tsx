'use client';

import type { MaterialSymbolProps } from './index.types';

export default function MaterialSymbol({
  icon,
  size = 24,
  fill = false,
  style = {},
  color = 'inherit',
  className = '',
  variant = 'outlined',
}: MaterialSymbolProps) {
  const variantClass = `material-symbols-${variant}`;

  return (
    <span
      className={`${variantClass} ${className}`}
      style={{
        fontSize: size,
        color,
        fontVariationSettings: `'FILL' ${fill ? 1 : 0}, 'wght' 400, 'GRAD' 0, 'opsz' ${size}`,
        ...style,
      }}
    >
      {icon}
    </span>
  );
}
