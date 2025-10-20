'use client';

import { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export default function EmptyLayout({ children }: LayoutProps) {
  return <main>{children}</main>;
}
