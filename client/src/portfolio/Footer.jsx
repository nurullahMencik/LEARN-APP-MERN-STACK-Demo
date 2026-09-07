import React from 'react';
import { FaEnvelope, FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10 text-center border-t border-gray-800">
      <div className="container mx-auto px-4">
        <p className="mb-6 text-lg">© {new Date().getFullYear()} Nurullah Mencik. Tüm Hakları Saklıdır.</p>
        <div className="flex justify-center space-x-8">
          <a href="mailto:nurullahmencik42@gmail.com" className="text-gray-400 hover:text-indigo-400 transition-colors duration-300">
            <FaEnvelope className="text-3xl"/>
          </a>
          <a href="https://github.com/nurullahMencik" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-indigo-400 transition-colors duration-300">
            <FaGithub className="text-3xl" />
          </a>
          <a href="https://www.linkedin.com/in/nurullah-mencik-6b692a216/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-indigo-400 transition-colors duration-300">
            <FaLinkedin className="text-3xl" />
          </a>
          
          {/* Diğer sosyal medya linkleri */}
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;