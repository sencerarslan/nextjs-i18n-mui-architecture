export type MaterialSymbolName =
  | 'home'
  | 'search'
  | 'face'
  | 'settings'
  | 'menu'
  | 'email'
  | 'close'
  | 'account'
  | 'check'
  | 'delete'
  | 'edit'
  | 'add'
  | 'arrow_back'
  | 'arrow_forward'
  | 'send'
  | 'star';

export type FlexibleSymbolName = MaterialSymbolName | (string & {});

export interface MaterialSymbolProps {
  icon: MaterialSymbolName;
  size?: number;
  fill?: boolean;
  color?: string;
  style?: React.CSSProperties;
  className?: string;
  variant?: 'outlined' | 'rounded' | 'sharp';
}
