'use client';

import { Styled } from './page.styles';

import ContactFeature from '@/features/contact';

export default function ContactPage() {
  return (
    <Styled>
      <section className="contact">
        <ContactFeature />
      </section>
    </Styled>
  );
}
