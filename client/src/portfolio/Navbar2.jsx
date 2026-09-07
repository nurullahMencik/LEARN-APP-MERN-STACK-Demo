import { FaDownload } from 'react-icons/fa'; // FaDownload ikonunu ekledik

const Navbar2 = () => {
  return (
    <nav className="bg-gray-950 bg-opacity-70 backdrop-filter backdrop-blur-lg py-4 fixed w-full z-50 top-0 shadow-xl border-b border-gray-800 animate-fadeIn">
      <div className="container mx-auto flex justify-between items-center px-4 md:px-8">
        {/* Logo/İsim - Daha dikkat çekici gradyan ve hover efekti */}
        <a href="/portfolio#hero"
          className="text-3xl md:text-3xl lg:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400
                     hover:from-blue-300 hover:to-cyan-300 transition-all duration-300 tracking-wide transform hover:scale-105"
        >
          Nurullah <span className="font-extrabold">Mencik</span>
        </a>

        {/* CV İndir Butonu */}
        <a
          href="/Nurullah_Mencik_CV.pdf" // CV dosyanızın yolu
          download="Nurullah_Mencik_CV.pdf" // İndirilecek dosyanın adı
          className="px-6 py-3 text-lg font-bold text-cyan-300 hover:bg-gray-700 hover:text-cyan-400
                     transition-colors duration-200 flex items-center justify-center space-x-2 border border-cyan-300 rounded-lg"
        >
          <FaDownload className="text-xl" /> <span>CV İndir</span>
        </a>
      </div>
    </nav>
  );
};

export default Navbar2;