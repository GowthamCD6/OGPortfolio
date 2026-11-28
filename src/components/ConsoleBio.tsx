'use client';
import { useEffect } from 'react';
import { myself } from '@/data/myself';

export default function ConsoleBio() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const bioData = {
      name: "GOWTHAM C D",
      roles: myself.roles,
      college: {
        institution: myself.clg.name,
        department: myself.clg.department,
        degree: myself.clg.degree,
        batch: myself.clg.duration,
        status: myself.clg.currentYear,
      },
      socials: {
        github: "https://github.com/GowthamCD6",
        linkedin: "https://www.linkedin.com/in/gowtham-c-d-700245358/",
        instagram: "https://www.instagram.com/myself_gowtham_6/?hl=en",
        portfolio: "https://www.gowthamcd.in",
        email: "mailto:gowthamnaveen124@gmail.com",
      },
      images: {
        avatar: "https://www.gowthamcd.in/avatar.jpeg",
        portrait: "https://www.gowthamcd.in/me.jpg",
        casual: "https://www.gowthamcd.in/me2.jpeg",
      },
      featuredProjects: [
        {
          name: "Hummingtone",
          type: "Fashion E-Commerce Store & Mobile App",
          web: "https://hummingtone.com",
          playStore: "https://play.google.com/store/apps/details?id=com.hummingtone",
          overview: "/apps/hummingtone",
        },
        {
          name: "Prime Associates Loans",
          type: "Loan Facilitation & EMI Calculator Platform",
          web: "https://primeassociatesloans.in",
          overview: "/apps/prime-associates",
        },
        {
          name: "SBP - Enterprise ERP",
          type: "Industrial Automation & Manufacturing ERP",
          web: "https://sbp.tylo.co.in",
          overview: "/apps/sbp",
        },
        {
          name: "Student Tracking Platform",
          type: "Institutional Evaluation & Skill Tracking",
          web: "https://pcdp.bitsathy.ac.in/stf/pbl",
          overview: "/apps/student-tracking",
        },
      ],
      skills: myself.skills,
    };

    const printBanner = () => {
      console.log(
        `%c
   ██████╗  ██████╗ ██╗    ██╗████████╗██╗  ██╗ █████╗ ███╗   ███╗     ██████╗    ██████╗ 
  ██╔════╝ ██╔═══██╗██║    ██║╚══██╔══╝██║  ██║██╔══██╗████╗ ████║    ██╔════╝    ██╔══██╗
  ██║  ███╗██║   ██║██║ █╗ ██║   ██║   ███████║███████║██╔████╔██║    ██║         ██║  ██║
  ██║   ██║██║   ██║██║███╗██║   ██║   ██╔══██║██╔══██║██║╚██╔╝██║    ██║         ██║  ██║
  ╚██████╔╝╚██████╔╝╚███╔███╔╝   ██║   ██║  ██║██║  ██║██║ ╚═╝ ██║    ╚██████╗    ██████╔╝
   ╚═════╝  ╚═════╝  ╚══╝╚══╝    ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝     ╚═╝     ╚═════╝    ╚═════╝ 
`,
        'color: #00f0ff; font-weight: bold;'
      );

      console.log(
        `%c⚡ GOWTHAM C D %c// FULL STACK DEVELOPER & PRODUCT ENGINEER
%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
%c🏛️  COLLEGE:    %c${myself.clg.name}
%c📚  DEPARTMENT: %c${myself.clg.department}
%c🎓  DEGREE:     %c${myself.clg.degree} (${myself.clg.duration} · ${myself.clg.currentYear})
%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
%c🔗  GITHUB:     %chttps://github.com/GowthamCD6
%c💼  LINKEDIN:   %chttps://www.linkedin.com/in/gowtham-c-d-700245358/
%c📸  INSTAGRAM:  %chttps://www.instagram.com/myself_gowtham_6/
%c🌐  PORTFOLIO:  %chttps://www.gowthamcd.in
%c✉️   EMAIL:      %cgowthamnaveen124@gmail.com
%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
%c🖼️  AVATAR:     %chttps://www.gowthamcd.in/avatar.jpeg
%c🖼️  PORTRAIT:   %chttps://www.gowthamcd.in/me.jpg
%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
%c🚀  PROJECTS:
  ▸ Hummingtone:            https://hummingtone.com (Play Store: https://play.google.com/store/apps/details?id=com.hummingtone)
  ▸ Prime Associates Loans: https://primeassociatesloans.in
  ▸ SBP Enterprise ERP:     https://sbp.tylo.co.in
  ▸ Student Tracking:       https://pcdp.bitsathy.ac.in/stf/pbl
%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
💡 Tip: Type %cgowtham%c in the console anytime to view the complete profile object!`,
        'background: #00f0ff; color: #000; font-weight: 900; padding: 2px 6px; border-radius: 2px;',
        'color: #fcee0a; font-weight: bold;',
        'color: #333;',
        'color: #00f0ff; font-weight: bold;', 'color: #fff;',
        'color: #00f0ff; font-weight: bold;', 'color: #fcee0a; font-weight: bold;',
        'color: #00f0ff; font-weight: bold;', 'color: #aaa;',
        'color: #333;',
        'color: #00ff41; font-weight: bold;', 'color: #00f0ff; text-decoration: underline;',
        'color: #00ff41; font-weight: bold;', 'color: #00f0ff; text-decoration: underline;',
        'color: #00ff41; font-weight: bold;', 'color: #ff007f; text-decoration: underline;',
        'color: #00ff41; font-weight: bold;', 'color: #00f0ff; text-decoration: underline;',
        'color: #00ff41; font-weight: bold;', 'color: #fff;',
        'color: #333;',
        'color: #fcee0a; font-weight: bold;', 'color: #00f0ff; text-decoration: underline;',
        'color: #fcee0a; font-weight: bold;', 'color: #00f0ff; text-decoration: underline;',
        'color: #333;',
        'color: #fcee0a; font-weight: bold;',
        'color: #333;',
        'color: #888; font-style: italic;',
        'color: #00f0ff; font-weight: bold;',
        'color: #888; font-style: italic;'
      );
    };

    // Print to console on load
    printBanner();

    // Attach to global window
    (window as any).gowtham = bioData;
    (window as any).gowthamcd = bioData;
    (window as any).GowthamCD = bioData;
  }, []);

  return null;
}
