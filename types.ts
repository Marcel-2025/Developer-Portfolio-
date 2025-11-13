
import { ReactNode } from 'react';

export enum Theme {
  LIGHT = 'light',
  DARK = 'dark',
  AURORA = 'aurora',
}

export interface Project {
  id: string;
  category: string;
  title: string;
  description: string;
  imageUrl: string;
  productUrl: string;
  infoUrl: string;
  logo?: ReactNode;
}
