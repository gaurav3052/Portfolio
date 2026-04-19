import React from 'react';
import { portfolioData } from '../data/portfolio';

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5 bg-dark-bg">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-xl font-bold font-outfit">
            <span className="text-primary-500">Portfolio</span>
          </div>
          
          <div className="flex gap-8">
            <a href="#home" className="text-sm text-dark-muted hover:text-white transition-colors">Home</a>
            <a href="#about" className="text-sm text-dark-muted hover:text-white transition-colors">About</a>
            <a href="#projects" className="text-sm text-dark-muted hover:text-white transition-colors">Projects</a>
            <a href="#contact" className="text-sm text-dark-muted hover:text-white transition-colors">Contact</a>
          </div>

          <div className="flex gap-4">
            {portfolioData.socials.map((social) => (
              <a 
                key={social.name}
                href={social.link}
                className="text-dark-muted hover:text-primary-500 transition-colors"
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
        
        <div className="mt-12 text-center text-dark-muted text-sm">
          <p>&copy; {new Date().getFullYear()} {portfolioData.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
