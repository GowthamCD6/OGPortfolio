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
  title: 'GOWTHAM C D | Full Stack Developer & Creative Technologist',
  description: 'Gowtham C D — Full Stack Developer & Product Engineer at Bannari Amman Institute of Technology, B.Tech Information Technology. Building scalable web and mobile applications with AI/ML integration.',
  keywords: ['Gowtham C D', 'Full Stack Developer', 'Bannari Amman Institute of Technology', 'BIT Sathy', 'Information Technology', 'React', 'Next.js', 'Portfolio'],
  authors: [{ name: 'Gowtham C D', url: 'https://www.gowthamcd.in' }],
  creator: 'Gowtham C D',
  openGraph: {
    title: 'GOWTHAM C D | Full Stack Developer',
    description: 'Full Stack Developer & Product Engineer. B.Tech IT at Bannari Amman Institute of Technology.',
    url: 'https://www.gowthamcd.in',
    siteName: 'Gowtham C D Portfolio',
    images: [{ url: 'https://www.gowthamcd.in/avatar.jpeg', width: 400, height: 400, alt: 'Gowtham C D' }],
    type: 'profile',
  },
  twitter: {
    card: 'summary',
    title: 'GOWTHAM C D | Full Stack Developer',
    description: 'Full Stack Developer & Product Engineer. B.Tech IT at Bannari Amman Institute of Technology.',
    images: ['https://www.gowthamcd.in/avatar.jpeg'],
  },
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
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Gowtham C D",
              "url": "https://www.gowthamcd.in",
              "image": "https://www.gowthamcd.in/avatar.jpeg",
              "jobTitle": "Full Stack Developer & Product Engineer",
              "description": "Full Stack Developer specializing in scalable web and mobile applications with AI/ML integration. B.Tech Information Technology student at Bannari Amman Institute of Technology.",
              "alumniOf": {
                "@type": "CollegeOrUniversity",
                "name": "Bannari Amman Institute of Technology",
                "address": {
                  "@type": "PostalAddress",
                  "addressLocality": "Sathyamangalam",
                  "addressRegion": "Tamil Nadu",
                  "addressCountry": "IN"
                }
              },
              "knowsAbout": ["React", "Next.js", "TypeScript", "Node.js", "Python", "MongoDB", "Full Stack Development", "Mobile Development"],
              "sameAs": [
                "https://github.com/GowthamCD6",
                "https://www.linkedin.com/in/gowtham-c-d-700245358/",
                "https://www.instagram.com/myself_gowtham_6/",
                "https://www.gowthamcd.in"
              ],
              "email": "gowthamnaveen124@gmail.com"
            })
          }}
        />
      </head>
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
