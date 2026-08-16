import { ActivityBar, BottomBar, SplashScreen, TabsContainer, TopBar } from '@/components';
import NavigationChange from '@/components/NavigationChange';
import TogglePortfolio from '@/components/TogglePortfolio';
import { loadApps, loadLeetcode } from '@/lib/mdx';

import { Providers } from '@/lib/providers';
import { type Section } from '@/lib/redux/slices/sectionSlice/sectionSlice';
import { Analytics } from '@vercel/analytics/react';
import glob from 'fast-glob';
import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';
import './globals.css';
import MusicPlayer from '@/components/MusicPlayer';
import { MusicProvider } from '@/components/Providers/MusicProvider';
import { UiProvider } from '@/components/Providers/UiProvider';

export const metadata: Metadata = {
  title: 'GOWTHAM C D | SDE & Creative Technologist',
  description: 'Personal portfolio website.',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const mdxPages = await glob('**/*.mdx', { cwd: 'src/app' });
  const mdxSectionEntries = (
    await Promise.all(
      mdxPages.map(async (filename) => {
        try {
          const mod = await import(`./${filename}`);
          return ['/' + filename.replace(/(^|\/)page\.mdx$/, ''), mod.sections || []];
        } catch {
          return ['/' + filename.replace(/(^|\/)page\.mdx$/, ''), []];
        }
      })
    )
  ) as Array<[string, Section[]]>;
  const tsxSectionEntries = [
    ['/', [
      { index: 0, title: 'About Me', id: 'about-me' },
      { index: 1, title: 'Work Experience', id: 'work-experience' },
      { index: 2, title: 'Skills', id: 'skills' },
      { index: 3, title: 'My Work', id: 'my-work' },
      { index: 4, title: 'Achievements', id: 'achievements' },
      { index: 5, title: 'Contact Me', id: 'contact' },
    ]],
    ['/personal-info', [
      { index: 0, id: 'profile', title: 'Identity.sys' },
      { index: 1, id: 'loadout', title: 'Hardware_Matrix' },
      { index: 2, id: 'gallery', title: 'Digital_Collection' },
      { index: 3, id: 'about', title: 'Decrypted_Log.md' },
    ]]
  ] as Array<[string, Section[]]>;

  const allSections = Object.fromEntries([...mdxSectionEntries, ...tsxSectionEntries]);

  const allApps = await loadApps();
  const allLeetcode = await loadLeetcode();

  return (
    <html lang="en">
      <body className="bg-dark_bg h-screen flex flex-col scroll-smooth overflow-hidden">
        <Providers>
          {/* // Initial loading screen with glitchy logo animation */}
          <SplashScreen />
          <Toaster />
          <TopBar />
          <main className="flex-1 flex overflow-hidden relative ">
            <ActivityBar sections={allSections} allApps={allApps} allLeetcode={allLeetcode} />

            <div className="flex w-full flex-col overflow-hidden">
              <TabsContainer /> {children}
            </div>
          </main>
          <BottomBar />
          <TogglePortfolio />
          <NavigationChange allPaths={[...allApps, ...allLeetcode]} />
          <MusicProvider>
            <UiProvider>
              <MusicPlayer />
            </UiProvider>
          </MusicProvider>
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </Providers>
      </body>
    </html>
  );
}
