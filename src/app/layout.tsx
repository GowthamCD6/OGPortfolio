import { ActivityBar, BottomBar, ConsoleBio, SplashScreen, TabsContainer, TopBar } from '@/components';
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
  metadataBase: new URL('https://www.gowthamcd.in'),
  title: 'GOWTHAM C D | Full Stack Developer | Bannari Amman Institute of Technology',
  description: 'Gowtham C D is a Full Stack Developer & Product Engineer studying B.Tech in Information Technology at Bannari Amman Institute of Technology (BIT Sathy). Developer of Hummingtone, Prime Associates Loans, SBP Enterprise ERP, and Student Tracking Platform. Connect on GitHub, LinkedIn, and Instagram.',
  keywords: [
    'Gowtham C D',
    'Gowtham CD',
    'Gowtham C.D.',
    'Gowtham',
    'Bannari Amman Institute of Technology',
    'BIT Sathy',
    'Department of Information Technology',
    'B.Tech Information Technology',
    'Full Stack Developer',
    'Product Engineer',
    'Hummingtone',
    'Prime Associates Loans',
    'SBP ERP',
    'Student Tracking Platform'
  ],
  authors: [{ name: 'Gowtham C D', url: 'https://www.gowthamcd.in' }],
  creator: 'Gowtham C D',
  publisher: 'Gowtham C D',
  alternates: {
    canonical: 'https://www.gowthamcd.in',
  },
  openGraph: {
    title: 'GOWTHAM C D | Full Stack Developer | Bannari Amman Institute of Technology',
    description: 'Full Stack Developer & Product Engineer studying B.Tech Information Technology at Bannari Amman Institute of Technology. Projects: Hummingtone, Prime Associates Loans, SBP ERP, Student Tracking. Connect on GitHub, LinkedIn, and Instagram.',
    url: 'https://www.gowthamcd.in',
    siteName: 'Gowtham C D Portfolio',
    locale: 'en_US',
    type: 'profile',
    images: [
      {
        url: 'https://www.gowthamcd.in/avatar.jpeg',
        width: 800,
        height: 800,
        alt: 'Gowtham C D - Full Stack Developer',
      },
      {
        url: 'https://www.gowthamcd.in/me.jpg',
        width: 800,
        height: 1000,
        alt: 'Gowtham C D Portrait',
      },
      {
        url: 'https://www.gowthamcd.in/me2.jpeg',
        width: 800,
        height: 1000,
        alt: 'Gowtham C D Profile',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GOWTHAM C D | Full Stack Developer | Bannari Amman Institute of Technology',
    description: 'Full Stack Developer & Product Engineer studying B.Tech Information Technology at Bannari Amman Institute of Technology.',
    images: ['https://www.gowthamcd.in/avatar.jpeg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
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
              "@graph": [
                {
                  "@type": "Person",
                  "@id": "https://www.gowthamcd.in/#person",
                  "name": "Gowtham C D",
                  "alternateName": [
                    "Gowtham CD",
                    "Gowtham C.D.",
                    "Gowtham",
                    "Gowtham Naveen",
                    "gowthamcd"
                  ],
                  "gender": "Male",
                  "jobTitle": "Full Stack Developer & Product Engineer",
                  "description": "Full Stack Developer and Product Engineer from Bannari Amman Institute of Technology (Department of Information Technology). Specializing in building scalable web and mobile applications with AI/ML integration. Creator of Hummingtone, Prime Associates Loans, SBP Enterprise ERP, and Student Tracking.",
                  "url": "https://www.gowthamcd.in",
                  "image": [
                    "https://www.gowthamcd.in/avatar.jpeg",
                    "https://www.gowthamcd.in/me.jpg",
                    "https://www.gowthamcd.in/me2.jpeg",
                    "https://www.gowthamcd.in/me3.jpeg",
                    "https://www.gowthamcd.in/me4.jpeg"
                  ],
                  "email": "mailto:gowthamnaveen124@gmail.com",
                  "alumniOf": {
                    "@type": "EducationalOrganization",
                    "name": "Bannari Amman Institute of Technology",
                    "alternateName": "BIT Sathy",
                    "url": "https://www.bitsathy.ac.in",
                    "department": {
                      "@type": "Organization",
                      "name": "Department of Information Technology"
                    },
                    "address": {
                      "@type": "PostalAddress",
                      "addressLocality": "Sathyamangalam",
                      "addressRegion": "Tamil Nadu",
                      "addressCountry": "IN"
                    }
                  },
                  "hasCredential": {
                    "@type": "EducationalOccupationalCredential",
                    "name": "Bachelor of Technology in Information Technology (B.Tech IT)",
                    "credentialCategory": "degree",
                    "recognizedBy": {
                      "@type": "EducationalOrganization",
                      "name": "Bannari Amman Institute of Technology"
                    }
                  },
                  "knowsAbout": [
                    "Full Stack Development",
                    "Web Development",
                    "Mobile App Development",
                    "React",
                    "Next.js",
                    "TypeScript",
                    "Node.js",
                    "Python",
                    "MongoDB",
                    "MySQL",
                    "AI/ML Backend Integration",
                    "Information Technology"
                  ],
                  "sameAs": [
                    "https://github.com/GowthamCD6",
                    "https://www.linkedin.com/in/gowtham-c-d-700245358/",
                    "https://www.instagram.com/myself_gowtham_6/",
                    "https://www.instagram.com/myself_gowtham_6/?hl=en",
                    "https://www.gowthamcd.in"
                  ]
                },
                {
                  "@type": "WebSite",
                  "@id": "https://www.gowthamcd.in/#website",
                  "url": "https://www.gowthamcd.in",
                  "name": "Gowtham C D | Portfolio",
                  "description": "Portfolio of Gowtham C D — Full Stack Developer & Product Engineer at Bannari Amman Institute of Technology.",
                  "publisher": {
                    "@id": "https://www.gowthamcd.in/#person"
                  }
                },
                {
                  "@type": "ProfilePage",
                  "@id": "https://www.gowthamcd.in/#profilepage",
                  "url": "https://www.gowthamcd.in",
                  "name": "Gowtham C D - Profile & Portfolio",
                  "isPartOf": {
                    "@id": "https://www.gowthamcd.in/#website"
                  },
                  "about": {
                    "@id": "https://www.gowthamcd.in/#person"
                  },
                  "primaryImageOfPage": {
                    "@type": "ImageObject",
                    "url": "https://www.gowthamcd.in/avatar.jpeg"
                  }
                }
              ]
            })
          }}
        />
      </head>
      <body className="bg-dark_bg h-screen flex flex-col scroll-smooth overflow-hidden">
        <ConsoleBio />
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
