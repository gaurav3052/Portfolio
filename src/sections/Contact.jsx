import React from 'react';
import { motion } from 'framer-motion';
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi';
import { portfolioData } from '../data/portfolio';

const Contact = () => {
  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-outfit mb-4">Get In Touch</h2>
          <div className="w-20 h-1.5 bg-primary-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="text-3xl font-bold mb-6">Let's talk about your project</h3>
            <p className="text-dark-muted text-lg mb-8 leading-relaxed">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>

            <div className="flex items-start gap-6">
              <div className="p-4 bg-primary-600/10 rounded-2xl">
                <HiMail className="w-8 h-8 text-primary-500" />
              </div>
              <div>
                <h4 className="font-bold text-xl">Email</h4>
                <p className="text-dark-muted">{portfolioData.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="p-4 bg-indigo-600/10 rounded-2xl">
                <HiLocationMarker className="w-8 h-8 text-indigo-500" />
              </div>
              <div>
                <h4 className="font-bold text-xl">Location</h4>
                <p className="text-dark-muted">Balbadda , Godda </p>
              </div>
            </div>

            <div className="pt-8">
              <h4 className="font-bold mb-4 uppercase tracking-widest text-sm text-dark-muted">Follow Me</h4>
              <div className="flex gap-4">
                {portfolioData.socials.map((social) => (
                  <a 
                    key={social.name}
                    href={social.link}
                    className="p-3 bg-white/5 hover:bg-primary-600 transition-all rounded-xl"
                  >
                    <social.icon className="w-6 h-6" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-8 md:p-10"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 uppercase tracking-wider text-dark-muted">Name</label>
                  <input 
                    type="text" 
                    placeholder="Your Name"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-primary-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 uppercase tracking-wider text-dark-muted">Email</label>
                  <input 
                    type="email" 
                    placeholder="Your Email"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-primary-500 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 uppercase tracking-wider text-dark-muted">Message</label>
                <textarea 
                  rows="5" 
                  placeholder="Your Message..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-primary-500 transition-colors resize-none"
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl transition-all shadow-xl shadow-primary-600/20"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
