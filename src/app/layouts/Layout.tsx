'use client';

import { LayoutKey, RouteKey, layoutMap, layouts } from '@/app/layouts/layoutMap';
import { usePathname } from '@/i18n/navigation';
import { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const pathname = usePathname();

  const routeKey: RouteKey = pathname === null ? '/' : (pathname as RouteKey);

  const layoutName: LayoutKey = layoutMap[routeKey] ?? 'EmptyLayout';

  const LayoutComponent = layouts[layoutName];

  return <LayoutComponent>{children}</LayoutComponent>;
}
