
import { 
  FaGithub, 
  FaLinkedin, 
  FaTwitter, 
  FaReact, 
  FaNodeJs, 
  FaHtml5, 
  FaCss3Alt, 
  FaJs
} from 'react-icons/fa';
import { 
  SiTailwindcss, 
  SiFramer, 
  SiNextdotjs, 
  SiTypescript,
  SiFirebase,
  SiMongodb
} from 'react-icons/si';

export const portfolioData = {
  name: "Gaurav Kumar Sah",
  title: "Full Stack Developer",
  tagline: "Building digital experiences that matter.",
  bio: "I'm a passionate developer with over 5 years of experience in building modern web applications. I love solving complex problems and turning ideas into reality using the latest technologies.",
  email: "gauravkmrbal828@gmail.com",
  socials: [
    { name: "GitHub", icon: FaGithub, link: "https://github.com/gaurav3052" },
    { name: "LinkedIn", icon: FaLinkedin, link: "www.linkedin.com/in/gaurav-raj-a88801329" },
    { name: "Twitter", icon: FaTwitter, link: "https://twitter.com" },
  ],
  skills: [
    { name: "React", icon: FaReact, color: "text-blue-400" },
    { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-400" },
    { name: "Framer Motion", icon: SiFramer, color: "text-pink-500" },
    { name: "Node.js", icon: FaNodeJs, color: "text-green-500" },
    { name: "TypeScript", icon: SiTypescript, color: "text-blue-600" },
    { name: "MongoDB", icon: SiMongodb, color: "text-green-600" },
    { name: "Firebase", icon: SiFirebase, color: "text-yellow-500" },
  ],
  projects: [
    {
      id: 1,
      title: "Sweet Treats E-commerce",
      description: "A full-featured online store with payment integration and admin dashboard.",
      image: "https://www.shutterstock.com/image-photo/exterior-view-indian-style-milk-260nw-2651391601.jpg",
      tags: ["Next.js", "Stripe", "Tailwind"],
      github: "https://github.com/gaurav3052/Ranjeet-Sweet",
      demo: "https://ranjeet-sweet-kappa.vercel.app/"
    },
    {
      id: 2,
      title: "Fitness Tracker ",
      description: "A collaborative task manager with real-time updates and team workspace.",
      image: "https://t3.ftcdn.net/jpg/01/19/10/50/360_F_119105017_fvaI0vIf10n6WmvCTnlHtO5sBxZaEcxk.jpg",
      tags: ["React", "Firebase", "Framer Motion"],
      github: "https://github.com/gaurav3052/Fitness-App",
      demo: "https://fitness-app-inky-kappa.vercel.app/"
    },
  ],
  
  education: [
    {
      school: "Amity University Jharkhand",
      degree: "Bachelor of Computer Application (BCA)",
      period: "2024 - 2027",
      description: "Specialized in Software Engineering and Web Technologies."
    }
  ]
};
