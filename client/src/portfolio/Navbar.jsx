import React, { useState } from "react";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import { FaGithub, FaLinkedin, FaInstagram, FaDownload } from "react-icons/fa"; // FaDownload ikonunu ekledik

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-950 bg-opacity-70 backdrop-filter backdrop-blur-lg py-4 fixed w-full z-50 top-0 shadow-xl border-b border-gray-800 animate-fadeIn">
      <div className="container mx-auto flex justify-between items-center px-4 md:px-8">
        {/* Logo/İsim - Daha dikkat çekici gradyan ve hover efekti */}
        <a
          href="#hero"
          className="text-3xl md:text-3xl lg:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400
                     hover:from-blue-300 hover:to-cyan-300 transition-all duration-300 tracking-wide transform hover:scale-105"
        >
          Nurullah <span className="font-extrabold">Mencik</span>
        </a>

        {/* Masaüstü Navigasyon Linkleri ve Sosyal İkonlar */}
        <div className="hidden md:flex items-center space-x-8">
          <a
            href="#hero"
            className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 text-lg font-medium"
          >
            Hakkımda
          </a>

          <a
            href="#skills"
            className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 text-lg font-medium"
          >
            Yetenekler
          </a>

          <a
            href="#projects"
            className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 text-lg font-medium"
          >
            Projeler
          </a>
          <a
            href="#education-experience"
            className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 text-lg font-medium"
          >
            Eğitim&Deneyim
          </a>
          <a
            href="#contact"
            className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 text-lg font-medium"
          >
            İletişim
          </a>

          {/* CV İndir Butonu (Masaüstü) */}
          <a
            href="/myCv.pdf" // CV dosyanızın yolu, public klasöründe olmalı
            download="Nurullah_Mencik_CV.pdf" // İndirilecek dosyanın adı
            className="group relative inline-flex items-center justify-center px-5 py-2.5 text-md font-bold text-cyan-300 border border-cyan-500 rounded-lg
                       transition-all duration-300 ease-out hover:bg-cyan-500 hover:text-white hover:border-transparent shadow-md"
          >
            <FaDownload className="mr-2 text-lg" /> CV İndir
          </a>
        </div>

        {/* Mobil Menü Butonu */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-300 focus:outline-none hover:text-cyan-400 transition-colors duration-300"
            aria-label={isOpen ? "Menüyü Kapat" : "Menüyü Aç"}
          >
            {isOpen ? (
              <AiOutlineClose className="w-7 h-7" />
            ) : (
              <AiOutlineMenu className="w-7 h-7" />
            )}
          </button>
        </div>
      </div>

      {/* Mobil Menü İçeriği */}
      {isOpen && (
        <div className="md:hidden bg-gray-800 bg-opacity-95 mt-4 rounded-lg shadow-lg py-3 mx-4 animate-slideInDown">
          <a
            href="#about"
            onClick={() => setIsOpen(false)}
            className="block px-6 py-3 text-gray-200 hover:bg-gray-700 hover:text-cyan-400 transition-colors duration-200 text-lg"
          >
            Hakkımda
          </a>
          <a
            href="#skills"
            onClick={() => setIsOpen(false)}
            className="block px-6 py-3 text-gray-200 hover:bg-gray-700 hover:text-cyan-400 transition-colors duration-200 text-lg"
          >
            Yetenekler
          </a>
          <a
            href="#projects"
            onClick={() => setIsOpen(false)}
            className="block px-6 py-3 text-gray-200 hover:bg-gray-700 hover:text-cyan-400 transition-colors duration-200 text-lg"
          >
            Projeler
          </a>
          {/* Burası düzeltildi */}
          <a
            href="#education-experience"
            onClick={() => setIsOpen(false)} // onClick eklendi
            className="block px-6 py-3 text-gray-200 hover:bg-gray-700 hover:text-cyan-400 transition-colors duration-200 text-lg" // Classlar diğerleriyle aynı yapıldı
          >
            Eğitim&Deneyim
          </a>
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="block px-6 py-3 text-gray-200 hover:bg-gray-700 hover:text-cyan-400 transition-colors duration-200 text-lg"
          >
            İletişim
          </a>

          {/* CV İndir Butonu (Mobil) */}
          <a
            href="/myCv.pdf" // CV dosyanızın yolu
            download="Nurullah_Mencik_CV.pdf" // İndirilecek dosyanın adı
            onClick={() => setIsOpen(false)}
            className="px-6 py-3 text-lg font-bold text-cyan-300 hover:bg-gray-700 hover:text-cyan-400 transition-colors duration-200 flex items-center justify-center space-x-2 border-t border-gray-700 mt-2 pt-3"
          >
            <FaDownload className="text-xl" /> <span>CV İndir</span>
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;