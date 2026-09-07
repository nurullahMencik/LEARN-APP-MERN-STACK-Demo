import React, { useState, useEffect } from 'react';
import { FaLaptopCode, FaArrowRight } from 'react-icons/fa'; // Yeni ikonlar

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const [charIndex, setCharIndex] = useState(0);
  // Sadece tek bir cümle olduğu için isDeleting state'ine ve cümle döngüsüne gerek yok.
  // Cümle tamamen yazıldıktan sonra duracak.
  const sentence = "Bir Fullstack Geliştiriciyim.";
  const typingSpeed = 70; // Yazım hızı (ms)

  useEffect(() => {
    let typer;

    if (charIndex < sentence.length) {
      typer = setTimeout(() => {
        setTypedText(prev => prev + sentence[charIndex]);
        setCharIndex(prev => prev + 1);
      }, typingSpeed);
    }
    // Cümle tamamen yazıldığında setTimeout'u temizle ve dur.
    // Bu sayede yazı ekranda kalır.

    return () => clearTimeout(typer);
  }, [charIndex, sentence]);

  // Açıklama metnindeki teknolojileri renklendiren yardımcı fonksiyon
  const colorizeTechnologies = (text) => {
    const technologies = {
      'HTML': 'text-orange-400',
      'CSS': 'text-blue-400',
      'Tailwind': 'text-blue-400',
      'JavaScript': 'text-yellow-400',
      'TypeScript': 'text-blue-500',
      'Next.js': 'text-red-500',
      'Node.js': 'text-green-400',
    };

    let result = text;
    for (const tech in technologies) {
      const className = technologies[tech];
      // Kelime sınırlarını (\b) ve büyük/küçük harf duyarsızlığını (i) kullanarak
      // tüm eşleşmeleri (g) değiştiriyoruz.
      const regex = new RegExp(`\\b(${tech})\\b`, 'gi');
      result = result.replace(regex, `<span class="${className} font-semibold">$1</span>`);
    }
    // HTML içeriğini güvenli bir şekilde render etmek için dangerouslySetInnerHTML kullanıyoruz.
    // Bu, statik içerik için genellikle güvenlidir.
    return <div dangerouslySetInnerHTML={{ __html: result }} />;
  };

  const descriptionText = "Modern web uygulamaları geliştiriyorum. HTML, CSS, Tailwind CSS, JavaScript, TypeScript, Next.js ve Node.js gibi teknolojileri kullanarak full-stack projeler geliştiriyor; temiz kod, kullanıcı dostu arayüzler ve yüksek performans sağlamaya odaklanıyorum. Çalışmalarımı inceleyebilir veya benimle iletişime geçebilirsiniz.";


  return (
    <section id="hero" className="relative flex items-center justify-center min-h-screen py-24 px-4 overflow-hidden bg-gray-950 text-gray-100">
      {/* Arka Plan Efektleri - Daha keskin, geometrik ve soyut detaylar */}
      <div className="absolute inset-0 z-0 opacity-15">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-indigo-600 rounded-lg transform rotate-45 mix-blend-lighten blur-md opacity-50 animate-fadePulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-purple-600 rounded-full mix-blend-lighten blur-md opacity-50 animate-fadePulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-600 rounded-lg transform -rotate-30 mix-blend-lighten blur-md opacity-50 animate-fadePulse animation-delay-4000"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center max-w-5xl mx-auto px-4">
        {/* Ana Başlık */}
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-extrabold mb-4 leading-tight animate-fadeInUp">
          <span className="text-gray-100 block md:inline">Merhaba, ben </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 animate-gradient-text">Nurullah Mencik.</span>
        </h1>

        {/* Yazım Efekti Alanı (Terminal Benzeri) */}
        {/* Cursor'ı daha belirgin hale getirmek için 'typing-cursor' sınıfını koruyoruz */}
        <p className="text-2xl md:text-3xl text-gray-300 mb-8 font-mono relative pr-4 typing-cursor animate-fadeInUp animation-delay-500">
          {typedText}
        </p>

        {/* Açıklama */}
        <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed animate-fadeInUp animation-delay-1000">
          {colorizeTechnologies(descriptionText)}
        </p>

        {/* Butonlar */}
        <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6 animate-fadeInUp animation-delay-1500">
          <a
            href="#projects"
            className="group relative inline-flex items-center justify-center px-10 py-4 text-lg font-bold text-white bg-gradient-to-r from-indigo-600 to-blue-600 rounded-lg shadow-lg transition-all duration-300 ease-out transform hover:scale-105 overflow-hidden ring-2 ring-indigo-500 hover:ring-indigo-700"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-indigo-700 to-blue-700 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></span>
            <span className="relative z-10 flex items-center">
              Projelerimi Keşfet <FaArrowRight className="ml-3 group-hover:translate-x-1 transition-transform duration-200" />
            </span>
          </a>
          <a
            href="#contact"
            className="group relative inline-flex items-center justify-center px-10 py-4 text-lg font-bold text-blue-300 border-2 border-blue-500 rounded-lg shadow-lg transition-all duration-300 ease-out transform hover:bg-blue-500 hover:text-white hover:border-transparent hover:scale-105 overflow-hidden ring-2 ring-blue-500 hover:ring-blue-700"
          >
            <span className="absolute inset-0 border-2 border-transparent group-hover:border-blue-500 rounded-lg animate-pulse-border"></span>
            <span className="relative z-10 flex items-center">
              İletişime Geç <FaLaptopCode className="ml-3 group-hover:-translate-x-1 transition-transform duration-200" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
