'use client';

import Footer from '@/components/Footer';
import Header from '@/components/Header';
import styled from '@emotion/styled';
import { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

const Styled = styled('div')(() => ({
  backgroundColor: '#0d1117',
  color: '#f0f6fc',
  minHeight: '100vh',
}));

export default function ContactLayout({ children }: LayoutProps) {
  return (
    <Styled>
      <Header />
      {children}
      <Footer />
    </Styled>
  );
}
