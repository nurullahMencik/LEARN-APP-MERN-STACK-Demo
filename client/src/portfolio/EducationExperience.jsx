    import React from "react";

    const EducationExperience = () => {
      return (
        <section
          id="education-experience"
          className="relative py-16 px-4 bg-gray-900 text-gray-100 overflow-hidden"
        >
          {/* Subtle Background Elements (optional, kept for consistency) */}
          <div className="absolute inset-0 z-0 opacity-10">
            <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-blue-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow"></div>
            <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-cyan-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse-slow animation-delay-3000"></div>
          </div>

          {/* Main Content Container */}
          <div className="relative z-10 max-w-3xl mx-auto px-4">
            <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-12 animate-fadeInUp">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                Eğitim & Deneyim
              </span>
            </h2>

            {/* Timeline Container */}
            <div className="relative before:absolute before:left-1/2 before:-translate-x-1/2 before:top-0 before:bottom-0 before:w-0.5 before:bg-gradient-to-b before:from-blue-600 before:via-blue-800 before:to-cyan-600 mb-8 px-4 md:px-0">
              {/* Experience/Staj Section */}
              <div className="relative mb-8 pl-8 md:pl-0 md:pr-8 text-left md:text-right animate-fadeInUp animation-delay-500">
                <div className="flex flex-col md:flex-row items-start md:items-center w-full">
                  <div className="hidden md:block md:w-1/2"></div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-3 h-3 bg-blue-500 rounded-full z-10"></div>
                  <div className="md:w-1/2 bg-gray-800 p-4 rounded-lg shadow-md hover:shadow-blue-700/30 transition-shadow duration-300 ml-6 md:ml-0 md:mr-6">
                    <h4 className="text-xl font-semibold text-blue-300 mb-1">
                      .Net Stajyeri
                    </h4>
                    <p className="text-base text-gray-400 mb-1">
                      Zanha Group | Temmuz 2024 - Ağustos 2024
                    </p>
                  </div>
                </div>
              </div>

              {/* Education Section */}
              <div className="relative mb-8 pr-8 md:pr-0 md:pl-8 text-right md:text-left animate-fadeInUp animation-delay-1000">
                <div className="flex flex-col md:flex-row-reverse items-start md:items-center w-full">
                  <div className="hidden md:block md:w-1/2"></div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-3 h-3 bg-cyan-500 rounded-full z-10"></div>
                  <div className="md:w-1/2 bg-gray-800 p-4 rounded-lg shadow-md hover:shadow-cyan-700/30 transition-shadow duration-300 mr-6 md:mr-0 md:ml-6">
                    <h4 className="text-xl font-semibold text-cyan-300 mb-1">
                      Lisans - Bilgisayar Mühendisliği
                    </h4>
                    <p className="text-base text-gray-400 mb-1">
                      Çankırı Karatekin Üniversitesi | 2021-2025
                    </p>
                  </div>
                </div>
              </div>

              {/* Language Proficiency - Yeni Düzenleme */}
              <div className="relative pt-8 text-center animate-fadeInUp animation-delay-1500">
                {/* Ortadaki çizgi üzerinde duran nokta */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-3 h-3 bg-purple-500 rounded-full z-10 bottom-full mb-2"></div>
                {/* Dil bilgisini içeren kart */}
                <div className="bg-gray-800 p-4 rounded-lg shadow-md hover:shadow-purple-700/30 transition-shadow duration-300 max-w-xs mx-auto">
                  <h4 className="text-xl font-semibold text-purple-300 mb-1">
                    Dil Becerileri
                  </h4>
                  <p className="text-base text-gray-300">
                    İngilizce: B1 (Orta Düzey)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    };

    export default EducationExperience;
