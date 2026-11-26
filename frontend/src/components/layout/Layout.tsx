import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { DemoBanner } from './DemoBanner';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
    <DemoBanner />
    <Navbar />
    <main style={{ flex: 1 }}>{children}</main>
    <Footer />
  </div>
);
