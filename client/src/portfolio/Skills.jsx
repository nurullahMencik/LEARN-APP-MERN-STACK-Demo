import React from 'react';
// Sadece Fa ikonlarını import ediyoruz
import { 
  FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaJsSquare, 
  FaGitAlt, FaPython, FaAws, FaMobileAlt, FaDatabase, 
  FaServer, FaCode, FaShoppingCart, FaFire, FaLock, FaPencilAlt, 
  FaJava
} from 'react-icons/fa';

// Becerileri kategori bazında ve Fa ikonlarıyla birlikte gruplandırıyoruz
const categorizedSkills = {
  'Ön Uç (Front-End)': [
    { name: 'HTML5', icon: <FaHtml5 className="text-orange-500" /> },
    { name: 'CSS3', icon: <FaCss3Alt className="text-blue-500" /> },
    { name: 'JavaScript', icon: <FaJsSquare className="text-yellow-500" /> },
    { name: 'TypeScript', icon: <FaCode className="text-blue-400" /> }, // FaCode olarak kalacak
    { name: 'React.js', icon: <FaReact className="text-blue-300" /> },
    { name: 'Next.js', icon: <FaCode className="text-gray-100" /> }, // FaCode olarak kalacak
    { name: 'Tailwind CSS', icon: <FaCss3Alt className="text-teal-400" /> }, // FaCss3Alt olarak kalacak
  ],
  'Mobil Geliştirme': [
    { name: 'React Native (Expo)', icon: <FaReact className="text-blue-300" /> },
  ],
  'Arka Uç (Back-End)': [
    { name: 'Node.js', icon: <FaNodeJs className="text-green-500" /> },
    { name: 'Express', icon: <FaServer className="text-gray-400" /> }, // FaServer olarak kalacak
    { name: 'java Spring (Temel)', icon: <FaJava className="text-blue-600" /> },
    { name: 'C# .Net (Temel)', icon: <FaCode className="text-green-700" /> }, // FaCode olarak kalacak
  ],
  'Veritabanları (Databases)': [
    { name: 'MongoDB', icon: <FaDatabase className="text-green-600" /> }, // FaDatabase olarak kalacak
    { name: 'PostgreSQL', icon: <FaDatabase className="text-blue-600" /> }, // FaDatabase olarak kalacak
    { name: 'MySQL', icon: <FaDatabase className="text-blue-700" /> }, // FaDatabase olarak kalacak
    { name: 'MSSQL', icon: <FaDatabase className="text-red-700" /> }, // FaDatabase olarak kalacak
    { name: 'Firebase ', icon: <FaFire className="text-yellow-600" /> }, // FaFire olarak kalacak
  ],
  'DevOps & Bulut': [
    { name: 'Git & GitHub', icon: <FaGitAlt className="text-orange-500" /> },
  ],
  'Diğer Araçlar & Kütüphaneler': [
    { name: 'Shadcn/UI', icon: <FaCode className="text-gray-400" /> },
    { name: 'NextUI', icon: <FaCode className="text-purple-400" /> },
     { name: 'Prisma', icon: <FaCode className="text-red-500" /> },
  ],
};

const Skills = () => {
  return (
    <section id="skills" className="py-16 px-4 bg-gray-950 text-gray-300 relative overflow-hidden">
      {/* Arka Plan Gradient Efektleri - Daha minimalist ve az belirgin */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-blue-600 rounded-full mix-blend-multiply blur-2xl opacity-5 animate-pulse-fade"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-purple-600 rounded-full mix-blend-multiply blur-2xl opacity-5 animate-pulse-fade animation-delay-1500"></div>
      </div>

      <div className="container mx-auto max-w-2xl relative z-10"> {/* Ana kapsayıcı genişliği daraltıldı */}
        <div className="bg-gray-800/70 backdrop-blur-sm rounded-xl p-6 md:p-8 shadow-2xl border border-gray-700"> {/* İç padding azaltıldı */}
          
          <div className="text-center mb-8"> 
            {/* Başlık fontu ve gradient efekti */}
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-100 mb-3 font-source-code-pro">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Becerilerim</span>
            </h2>
            {/* Açıklama fontu */}
            <p className="text-md text-gray-400 font-source-code-pro">
              Modern web geliştirme yolculuğumda edindiğim teknik yetkinlikler ve kullandığım araçlar.
            </p>
          </div>

          {Object.entries(categorizedSkills).map(([category, items]) => (
            <div key={category} className="mb-6 last:mb-0"> {/* Kategori arası boşluk azaltıldı */}
              {/* Kategori başlığı fontu ve gradient efekti */}
              <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400 mb-4 text-left border-b border-gray-700 pb-2 font-source-code-pro">
                {category}
              </h3>
              {/* Grid sütun ve boşlukları daha küçük hale getirildi */}
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3"> 
                {items.map((skill, index) => (
                  <div 
                    key={index} 
                    className="flex flex-col items-center justify-center p-3 bg-gray-700/60 backdrop-blur-sm rounded-lg shadow-md 
                               hover:bg-gray-600/70 hover:shadow-lg hover:scale-105 
                               transition-all duration-300 ease-in-out border border-gray-600"
                    // Tailwind config olmadan, basit CSS gecikmesi için inline style
                    style={{ transitionDelay: `${index * 50}ms` }} 
                  >
                    {/* İkon boyutu küçültüldü ve hover efekti ekleme (manual) */}
                    <div className="text-3xl mb-1 transform group-hover:translate-y-[-5px] transition-transform duration-200">
                      {skill.icon}
                    </div>
                    {/* Metin boyutu küçültüldü ve font family eklendi */}
                    <p className="text-xs font-medium text-gray-200 text-center font-source-code-pro">
                      {skill.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Skills;