import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { FaChevronLeft, FaChevronRight, FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { ALLOWED_TECHNOLOGIES, FEATURED_PROJECTS_DATA } from './constants';

const Projects = () => {
  const [allProjects, setAllProjects] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeFilter, setActiveFilter] = useState('All');
  const projectsPerPage = 3;

  useEffect(() => {
    const initialProjects = FEATURED_PROJECTS_DATA.map(project => ({
      ...project,
      // Sadece izin verilen teknolojileri filtrele ve "All" filtresi için birleştir
      technologies: project.technologies.filter(tech => ALLOWED_TECHNOLOGIES.includes(tech)),
    }));
    setAllProjects(initialProjects);
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') {
      return allProjects;
    }
    return allProjects.filter(project =>
      project.technologies.includes(activeFilter)
    );
  }, [allProjects, activeFilter]);

  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);

  const currentProjects = useMemo(() => {
    const indexOfLastProject = currentPage * projectsPerPage;
    const indexOfFirstProject = indexOfLastProject - projectsPerPage;
    return filteredProjects.slice(indexOfFirstProject, indexOfLastProject);
  }, [filteredProjects, currentPage, projectsPerPage]);

  const pageNumbers = useMemo(() => {
    const numbers = [];
    for (let i = 1; i <= totalPages; i++) {
      numbers.push(i);
    }
    return numbers;
  }, [totalPages]);

  const paginate = useCallback((pageNumber) => setCurrentPage(pageNumber), []);
  const goToNextPage = useCallback(() => setCurrentPage(prev => Math.min(prev + 1, totalPages)), [totalPages]);
  const goToPrevPage = useCallback(() => setCurrentPage(prev => Math.max(prev - 1, 1)), []);

  const handleFilterChange = useCallback((filter) => {
    setActiveFilter(filter);
    setCurrentPage(1);
  }, []);

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-950 to-black text-gray-300 animate-fadeIn min-h-screen">
      <div className="container mx-auto text-center max-w-7xl">
        <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-12 tracking-tight drop-shadow-lg">
          <span className="block mt-2">Projelerim</span>
        </h2>

        {/* Filtreleme Butonları */}
        <div className="flex flex-wrap justify-center gap-4 mb-16 px-2 md:px-0">
          
          {ALLOWED_TECHNOLOGIES.map(tech => (
            <button
              key={tech}
              onClick={() => handleFilterChange(tech)}
              className={`px-6 py-3 rounded-full font-bold text-base md:text-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-500/50
                ${activeFilter === tech
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-xl' // Removed shadow-blue-500/30
                  : 'bg-gray-800 hover:bg-gray-700 text-gray-200 shadow-md'}` // Removed hover:shadow-lg
              }
            >
              {tech}
            </button>
          ))}
        </div>

        {/* Proje Bulunamadı Mesajı */}
        {filteredProjects.length === 0 && (
          <div className="text-xl text-gray-400 bg-gray-800 p-10 rounded-xl border border-gray-700 shadow-2xl animate-fadeInUp">
            <p className="mb-4">Seçili filtreye uygun proje bulunamadı.</p>
            <p className="text-lg text-gray-500">Farklı bir filtre denemeyi düşünebilirsiniz.</p>
          </div>
        )}

        {/* Projeler Izgarası ve Sayfalama */}
        {filteredProjects.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {currentProjects.map((project, index) => (
                <Link
                  to={`/projects/${project.name}`}
                  key={project.name || index}
                  className={`relative rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-500 group
                    hover:scale-[1.02] hover:shadow-lg // Changed scale and shadow
                    border-2 border-transparent hover:border-gray-600 // Changed hover border color
                    bg-gray-850 hover:bg-gray-800
                    flex flex-col animate-fadeInUp delay-${index * 100}`}
                >
                  {project.image && (
                    <div className="relative h-56 md:h-64 lg:h-72 overflow-hidden border-b border-gray-700 flex items-center justify-center bg-gray-900">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/images/placeholder.jpg'; }}
                      />
                      <div className="absolute top-4 right-4 flex flex-wrap gap-2 justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {project.technologies && Array.isArray(project.technologies) && project.technologies.slice(0, 3).map((tech, i) => (
                          <span key={i} className="px-4 py-1.5 bg-gradient-to-br from-blue-700/90 to-cyan-700/90 backdrop-blur-sm rounded-full text-white text-xs font-semibold shadow-lg border border-blue-500/60 tracking-wide">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-2xl font-extrabold text-blue-400 mb-3 leading-tight group-hover:text-cyan-300 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 mb-5 text-sm flex-grow leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                    {/* Proje detay sayfasına yönlendiren gizli bir alan, daha sonra kullanılabilir */}
                    <div className="flex justify-center mt-auto pt-4 border-t border-gray-700">
                      <span className="text-blue-400 hover:text-cyan-400 font-semibold transition-colors duration-300">
                        Detayları Gör <FaExternalLinkAlt className="inline-block ml-2 text-sm" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Sayfalama Kontrolleri */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center mt-20 space-x-4">
                <button
                  onClick={goToPrevPage}
                  disabled={currentPage === 1}
                  className="bg-gray-800 hover:bg-gray-700 text-white font-medium py-3 px-6 rounded-full transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed shadow-lg" // Removed hover:scale-105 hover:ring-2 hover:ring-blue-500/70
                >
                  <FaChevronLeft className="text-xl" />
                </button>
                {pageNumbers.map(number => (
                  <button
                    key={number}
                    onClick={() => paginate(number)}
                    className={`py-3 px-6 rounded-full font-bold text-lg transition-all duration-300 shadow-lg
                      ${currentPage === number
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white transform scale-110' // Removed ring classes
                        : 'bg-gray-800 hover:bg-gray-700 text-white'}` // Removed hover:scale-105 hover:ring-2 hover:ring-blue-500/70
                    }
                  >
                    {number}
                  </button>
                ))}
                <button
                  onClick={goToNextPage}
                  disabled={currentPage === totalPages}
                  className="bg-gray-800 hover:bg-gray-700 text-white font-medium py-3 px-6 rounded-full transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed shadow-lg" // Removed hover:scale-105 hover:ring-2 hover:ring-blue-500/70
                >
                  <FaChevronRight className="text-xl" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default Projects;