import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { MobileNav } from './MobileNav';
import { MobileDrawer } from './MobileDrawer';
import { Footer } from './Footer';
import { GlobalSearchModal } from '../search/GlobalSearchModal';

export const MainLayout: React.FC = () => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const location = useLocation();

  // Certain full-screen views (like high-immersion retro archive skins or map-only views) might adjust padding
  const isMapOnly = location.pathname === '/atlas';

  return (
    <div className="min-h-screen flex flex-col bg-stone-100 dark:bg-stone-950 text-stone-900 dark:text-stone-100 font-sans transition-colors duration-200">
      <Header onOpenMobileDrawer={() => setMobileDrawerOpen(true)} />

      <div className={`flex-1 flex w-full mx-auto ${isMapOnly ? 'max-w-none' : 'max-w-[1600px]'}`}>
        <Sidebar />

        <main className={`flex-1 flex flex-col min-w-0 md:pb-0 overflow-x-hidden ${isMapOnly ? 'pb-0' : 'pb-16'}`}>
          <Outlet />
          {!isMapOnly && <Footer />}
        </main>
      </div>

      <MobileNav />
      <MobileDrawer
        isOpen={mobileDrawerOpen}
        onClose={() => setMobileDrawerOpen(false)}
      />
      <GlobalSearchModal />
    </div>
  );
};
