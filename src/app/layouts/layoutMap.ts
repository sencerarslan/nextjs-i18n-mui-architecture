import ContactLayout from '@/app/layouts/ContactLayout';
import EmptyLayout from '@/app/layouts/EmptyLayout';
import HomeLayout from '@/app/layouts/HomeLayout';

export const layouts = {
  HomeLayout,
  EmptyLayout,
  ContactLayout,
} as const;

export const layoutMap = {
  '/': 'HomeLayout',
  '/account': 'HomeLayout',
  '/about': 'HomeLayout',
  '/contact': 'ContactLayout',
} as const satisfies Record<string, keyof typeof layouts>;

export type RouteKey = keyof typeof layoutMap;
export type LayoutKey = (typeof layoutMap)[RouteKey];
