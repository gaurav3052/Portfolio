import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

const About = () => {
  return (
    <section id="about" className="py-24 bg-dark-bg/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-outfit mb-4">About Me</h2>
          <div className="w-20 h-1.5 bg-primary-500 mx-auto rounded-full" />
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 max-w-6xl mx-auto">
          {/* Bio Card */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-2 md:row-span-2 glass-card rounded-3xl p-8 flex flex-col justify-center"
          >
            <h3 className="text-2xl font-bold mb-4 text-primary-400">Who am I?</h3>
            <p className="text-dark-muted leading-relaxed text-lg">
              {portfolioData.bio}
            </p>
            <div className="mt-8 flex gap-4">
              {portfolioData.socials.map((social) => (
                <a 
                  key={social.name}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all hover:scale-110"
                >
                  <social.icon className="w-6 h-6 text-primary-400" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="glass-card rounded-3xl p-8 flex flex-col items-center justify-center text-center"
          >
            <span className="text-4xl font-bold text-primary-500 mb-2">1+</span>
            <p className="text-dark-muted font-medium">Years Experience</p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="glass-card rounded-3xl p-8 flex flex-col items-center justify-center text-center"
          >
            <span className="text-4xl font-bold text-indigo-500 mb-2">2+</span>
            <p className="text-dark-muted font-medium">Projects Completed</p>
          </motion.div>

          {/* Tech Stack Card */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-2 glass-card rounded-3xl p-8"
          >
            <h3 className="text-xl font-bold mb-6">Tech Stack</h3>
            <div className="flex flex-wrap gap-4">
              {portfolioData.skills.map((skill) => (
                <div 
                  key={skill.name}
                  className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/5"
                >
                  <skill.icon className={`w-5 h-5 ${skill.color}`} />
                  <span className="text-sm font-medium">{skill.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
