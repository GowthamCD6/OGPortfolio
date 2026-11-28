//this is the file where the user data need to enter to display in the portal


import { FileTextIcon, Github, Linkedin, Mail, TwitterIcon, Instagram } from "lucide-react";
import { studenttracking, sbp, hummingtone, primeassociates } from "../../public/projects";
import { Laptop, Smartphone, Headphones, Monitor, Server, Tablet } from 'lucide-react';

export const myself = {
    name: "GOWTHAM C D",
    firstName: "GOWTHAM",
    lastName: "C D",
    profilePicture: "/avatar.jpeg",
    gallaryImages: [
        "/me.jpg",
        "/me2.jpeg",
        "/me3.jpeg",
        "/me4.jpeg",
    ],
    githubImg: "https://avatars.githubusercontent.com/u/145460775?v=4",
    yearsOfExperience: "3",
    title: "Full Stack Developer",
    publicDescription: "Experienced software engineer seeking innovative solutions to complex problems. Specializing in architecting Web Applications and integrating AI models into production.         <br/>       Focused on building robust, scalable tools that drive real-world impact and streamline backend operations.",
    description: "I build scalable web and mobile applications using modern technologies.",
    roles: ["FULL_STACK_ENGINEER", "PRODUCT_ENGINEER", "BACKEND_ARCHITECT", "MOBILE_DEVELOPER"],
    skills: [
        "React", "Next.js", "TypeScript", "Node.js", "Python", "GraphQL", "PostgreSQL", "MongoDB"
    ],
    speaklanguages: [{ "English": "Advanced" }, { "Hindi": "Beginner" }, { "Tamil": "Fluent" }],
    socials: [
        {
            name: "Email", url: "mailto:gowthamnaveen124@gmail.com", icon: <Mail height="16" width="16" className="group-hover:text-blue-400 fill-current transition-colors" />
        },
        { name: "LinkedIn", url: "https://www.linkedin.com/in/gowtham-c-d-700245358/", icon: <Linkedin height="16" width="16" className="group-hover:text-blue-400 fill-current first-letter:transition-colors" /> },
        { name: "GitHub", url: "https://github.com/GowthamCD6", icon: <Github height="16" width="16" className="group-hover:text-blue-400 fill-current transition-colors" /> },
        { name: "Instagram", url: "https://www.instagram.com/myself_gowtham_6/?hl=en", icon: <Instagram height="16" width="16" className="group-hover:text-pink-400 fill-current transition-colors" /> },
        { name: "Resume", url: "#", icon: <FileTextIcon height="16" width="16" className="group-hover:text-blue-400 transition-colors" /> },
        { name: "Twitter", url: "#", icon: <TwitterIcon height="16" width="16" className="group-hover:text-blue-400 fill-current transition-colors" /> },
    ],
    playlist: [
        {
            name: "Is There Someone Else?",
            artist: "The Weeknd",
            src: "/media/IsThereSomeoneElse.mp4"
        },
        {
            name: "New Jeans",
            artist: "Jiandro x Dxrkaii",
            src: "/media/NewJeans.mp3"
        }
    ],
    hardwareData: [
        {
            id: "DEV.01",
            name: "Dell Laptop",
            status: "ONLINE",
            icon: Laptop,
            specs: ["Intel Core i5-1235U", "16GB RAM", "Primary Workstation"]
        },
        {
            id: "MOB.02",
            name: "Samsung Galaxy F15",
            status: "SYNCED",
            icon: Smartphone,
            specs: ["6GB RAM / 128GB ROM", "120Hz AMOLED Screen", "Mobile Testing Uplink"]
        },
        {
            id: "AUD.03",
            name: "boAt Airdopes 240",
            status: "ACTIVE",
            icon: Headphones,
            specs: ["Dolby Atmos Supported", "Over-Ear Isolation", "Deep Focus Enabler"]
        },
        {
            id: "DIS.04",
            name: "External Display",
            status: "ACTIVE",
            icon: Monitor,
            specs: ["Dual Monitor Setup", "High Color Accuracy", "Code Expansion View"]
        },
        {
            id: "INP.05",
            name: "iPad",
            status: "LINKED",
            icon: Tablet,
            specs: ["16GB RAM / 256GB Storage", "Touch Interface", "Portable Workstation"]
        },
        {
            id: "SRV.06",
            name: "Local Node",
            status: "STANDBY",
            icon: Server,
            specs: ["Docker Container Host", "Local LAN Testing", "Database Hosting"]
        }
    ],

    experience: [
        {
            company: 'Team SSG',
            role: 'Technical Member',
            date: 'Sep 2024 - Jan 2027',
            tag: 'SYS.TECH',
            image: '/work/bit.png',
            description: [
                'Gained valuable work exposure to various modern technologies.',
                'Acquired deep knowledge of college management systems and contributed to related technical initiatives.',
                'Collaborated with multiple partner companies linked with the institution on various technical projects.'
            ],
            links: []
        },
        {
            company: 'Sri Buvaneswari Plastics',
            role: 'Software Developer',
            date: 'Jan 2026 - Jul 2026',
            tag: 'SYS.ERP',
            image: '/work/sbp.png',
            description: [
                'Created an entire software management system for the entire company.',
                'Streamlined operations by integrating real-time inventory control, logistics tracking, and automated sales invoicing.',
                'Designed and built secure, high-performance database schemas and APIs to digitize and automate manual workflows.'
            ],
            links: [
                { label: 'LIVE_SYSTEM', url: 'https://sbp.tylo.co.in' }
            ]
        }
    ],
    projects: [
        {
            href: '/apps/student-tracking',
            name: 'Student-Tracking',
            full: true,
            image: { src: studenttracking },
            description: 'A comprehensive evaluation and tracking platform for Faculty to monitor student progress, attendance, skills, and daily tasks.',
            link: "https://pcdp.bitsathy.ac.in/stf/pbl"
        },
        {
            href: '/apps/sbp',
            name: 'SBP - Enterprise ERP',
            full: true,
            image: { src: sbp },
            description: 'A comprehensive ERP & factory automation platform for Sri Buvaneswari Plastics managing production workflows, inventory tracking, raw material logistics, and real-time sales invoicing.',
            link: "https://sbp.tylo.co.in"
        },
        {
            href: '/apps/hummingtone',
            name: 'Hummingtone — Premium Fashion Store',
            full: true,
            image: { src: hummingtone },
            description: 'A full-featured e-commerce platform for a premium clothing brand. Hummingtone offers curated collections for Men & Sports wear with customizable product options. Built with a sleek storefront experience, cart system, real-time product filtering, and a companion Android app published on the Google Play Store — bridging web and mobile retail in a single ecosystem.',
            link: "https://hummingtone.com",
            playStore: "https://play.google.com/store/apps/details?id=com.hummingtone"
        },
        {
            href: '/apps/prime-associates',
            name: 'Prime Associates Loans',
            full: false,
            image: { src: primeassociates },
            description: 'A professional loan facilitation platform for Prime Associates — Loans & Constructions. Covers Home Loans from 7.25% p.a., Mortgage/LAP from 8.50% p.a., Vehicle Loans, and Private-to-Government Bank Takeovers. Features an EMI Calculator, multi-bank syndication (SBI, HDFC, ICICI, Axis, Kotak), zero upfront charges, and doorstep documentation.',
            link: "https://primeassociatesloans.in"
        }
    ],
    achievements: [
        {
            id: 'ACHV-001',
            title: 'Salem School Tech Project',
            date: '2026',
            tag: 'SYS.PROJECT',
            status: 'COMPLETED',
            image: '/achievements/salemSchool.jpeg',
            description: 'Visited Salem School to develop and deliver a comprehensive school management project, bridging the gap between education and technology.',
            link: { label: 'VIEW_RECORD', url: 'https://www.linkedin.com/in/gowtham-c-d-700245358/' }
        },
        {
            id: 'ACHV-002',
            title: 'Frontend Development Seminar',
            date: '2026',
            tag: 'SYS.SEMINAR',
            status: 'VERIFIED',
            image: '/achievements/Seminor.jpeg',
            description: 'Conducted a 3-month intensive seminar for over 300 students, teaching modern frontend development and empowering the next generation of engineers.',
            link: { label: 'VIEW_RECORD', url: 'https://www.linkedin.com/in/gowtham-c-d-700245358/' }
        },
        {
            id: 'ACHV-003',
            title: 'Hack Club iPad & Domain Grant',
            date: '2026',
            tag: 'SYS.AWARD',
            status: 'VERIFIED',
            image: '/achievements/HackClub.png',
            description: 'Won a 50,000 INR iPad and a $20 domain grant from an American Hack Club event for building exceptional projects.',
            link: { label: 'VIEW_RECORD', url: 'https://www.linkedin.com/posts/gowtham-c-d-700245358_hackclub-softwareengineering-fullstackdevelopment-ugcPost-7465068369634025479-qsI_/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFkGQbABpFa-Qr3m84e8C_w9ciodsXzXk8k' }
        }
    ],
    clg: {
        name: "Bannari Amman Institute of Technology",
        department: "Department of Information Technology",
        degree: "B.Tech. in Information Technology",
        duration: "2024 - 2028",
        currentYear: "3rd Year Student",
        img: "/work/bit.png"
    }
};