// src/components/ProjectDetail.jsx

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaArrowLeft, FaGithub, FaExternalLinkAlt, FaCode, FaTimes } from 'react-icons/fa'; // FaTimes eklendi
import { FEATURED_PROJECTS_DATA } from './constants'; // Proje datası import edildi

const ProjectDetail = () => {
  const { projectName } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showImageModal, setShowImageModal] = useState(false); // Yeni state: Resim modalını kontrol eder

  useEffect(() => {
    const fetchProjectDetails = async () => {
      setLoading(true);
      setError(null);

      const username = 'nurullahmencik';

      const foundFeaturedProject = FEATURED_PROJECTS_DATA.find(p => p.name === projectName);
      let githubRepo = null;

      if (!foundFeaturedProject) {
        try {
          const response = await axios.get(`https://api.github.com/repos/${username}/${projectName}`);
          githubRepo = response.data;
        } catch (err) {
          console.warn(`GitHub reposu '${projectName}' bulunamadı veya API hatası:`, err);
        }
      }

      if (foundFeaturedProject) {
        setProject({
          ...foundFeaturedProject,
          github: foundFeaturedProject.sourceCode || (githubRepo ? githubRepo.html_url : null),
          live: foundFeaturedProject.live || (githubRepo ? githubRepo.homepage : null),
          detailedDescription: foundFeaturedProject.detailedDescription || githubRepo?.description || 'Bu proje için detaylı bir açıklama bulunmamaktadır.',
          technologies: foundFeaturedProject.technologies || (githubRepo?.language ? [githubRepo.language] : []),
          sourceCode: foundFeaturedProject.sourceCode || (githubRepo ? githubRepo.html_url : null),
          buyMeACoffee: null,
          date: foundFeaturedProject.date || (githubRepo?.pushed_at ? new Date(githubRepo.pushed_at).toLocaleDateString('tr-TR', { year: 'numeric', month: 'long', day: 'numeric' }) : 'Belirtilmemiş Tarih'),
        });
      } else if (githubRepo) {
        setProject({
          name: githubRepo.name,
          title: githubRepo.name.replace(/-/g, ' ').split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
          description: githubRepo.description || 'Bu proje için GitHub\'da bir açıklama bulunmamaktadır.',
          detailedDescription: githubRepo.description || 'Bu proje için detaylı bir açıklama bulunmamaktadır.',
          image: '/images/placeholder.jpg',
          technologies: githubRepo.language ? [githubRepo.language] : [],
          github: githubRepo.html_url,
          live: githubRepo.homepage || null,
          isFeatured: false,
          sourceCode: githubRepo.html_url,
          buyMeACoffee: null,
          date: githubRepo.pushed_at ? new Date(githubRepo.pushed_at).toLocaleDateString('tr-TR', { year: 'numeric', month: 'long', day: 'numeric' }) : 'Belirtilmemiş Tarih',
        });
      } else {
        setError("Proje bulunamadı.");
      }
      setLoading(false);
    };

    fetchProjectDetails();
  }, [projectName]);

  useEffect(() => {
    // Sayfa her yüklendiğinde veya bileşen her mount edildiğinde en üste kaydır
    window.scrollTo(0,0);
  }, []); // Boş bağımlılık dizisi, sadece bileşen ilk yüklendiğinde çalışmasını sağlar


  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-blue-400 text-xl animate-fadeIn">
        <svg className="animate-spin h-7 w-7 text-blue-500 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span>Proje detayları yükleniyor...</span>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-950 text-red-400 text-xl p-8">
        <div className="bg-red-900 bg-opacity-40 p-5 rounded-lg border border-red-700 shadow-xl mb-6">
          {error || "Proje bulunamadı veya bir hata oluştu."}
        </div>
        <button
          onClick={() => navigate(-1)}
          className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300 flex items-center shadow-lg"
        >
          <FaArrowLeft className="mr-2" /> Geri Dön
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-300 py-24 px-4 md:px-8 animate-fadeIn">
      <div className="container mx-auto max-w-6xl">
        <button
          onClick={() => navigate(-1)}
          className="mb-10 bg-gray-800 hover:bg-gray-700 text-white font-bold py-2.5 px-6 rounded-lg transition-colors duration-300 flex items-center shadow-md"
        >
          <FaArrowLeft className="mr-2" /> Projelere Geri Dön
        </button>

        {/* Ana İçerik Kutusu - Başlık, Resim, Açıklama ve Butonları İçerecek */}
        <div className="bg-gray-850 rounded-xl shadow-3xl p-8 md:p-12 border border-gray-700 flex flex-col gap-10">

          {/* Uygulama Adı Ortada (Kutu İçinde) */}
          <div className="text-center mb-6">
            <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 leading-tight">
              {project.title}
            </h1>
          </div>

          {/* Resim Sol, Açıklama Sağ Bölümü */}
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Sol Kısım: Resim */}
            {project.image && (
              <div
                className="flex-shrink-0 lg:w-1/2 rounded-xl overflow-hidden shadow-xl border border-gray-600 flex items-center justify-center bg-gray-900
                           min-h-[200px] md:min-h-[250px] lg:min-h-[300px] cursor-pointer relative group" // cursor-pointer ve relative group eklendi
                onClick={() => setShowImageModal(true)} // Tıklama olayı eklendi
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105" // object-cover ve hover efekti
                  onError={(e) => { e.target.onerror = null; e.target.src = '/images/placeholder.jpg'; }}
                />
                {/* Resmin üzerine 'Büyütmek için Tıkla' gibi bir metin ekleyebilirsiniz */}
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-white text-lg font-bold">Büyütmek için Tıkla</span>
                </div>
              </div>
            )}

            {/* Sağ Kısım: Açıklama ve Teknolojiler */}
            <div className="flex-grow lg:w-1/2 flex flex-col">
              <p className="text-gray-400 mb-7 text-lg leading-relaxed">
                {project.detailedDescription}
              </p>

              {project.technologies && project.technologies.length > 0 && (
                <div className="mb-0">
                  <h3 className="text-2xl font-semibold text-blue-300 mb-4">Kullanılan Teknolojiler</h3>
                  <div className="flex flex-wrap gap-3">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="px-5 py-2 rounded-full text-md font-medium bg-blue-800/40 text-blue-200 border border-blue-600 shadow-md">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Butonlar - Ortada olacaklar (Kutu İçinde) */}
          <div className="flex flex-wrap justify-center gap-4 mt-8 pt-8 border-t border-gray-700">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center bg-gray-700 hover:bg-gray-600 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 text-lg shadow-lg"
              >
                <FaGithub className="mr-2 text-xl" /> GitHub Linki
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center px-7 py-3 text-lg font-bold text-white transition-all duration-300 ease-out transform bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg shadow-lg hover:shadow-blue-500/50 hover:scale-105 overflow-hidden"
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-blue-700 to-cyan-700 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></span>
                <span className="relative z-10 flex items-center">
                  <FaExternalLinkAlt className="mr-2 text-xl" /> Canlı Demo
                </span>
              </a>
            )}

            {project.sourceCode && project.sourceCode !== project.github && (
              <a
                href={project.sourceCode}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center bg-purple-700 hover:bg-purple-600 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 text-lg shadow-lg"
              >
                <FaCode className="mr-2 text-xl" /> Kaynak Kodu
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Resim Detay Modalı */}
      {showImageModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 p-4"
          onClick={() => setShowImageModal(false)} // Modalın dışına tıklayınca kapanır
        >
          <button
            onClick={(e) => {
              e.stopPropagation(); // Butona tıklayınca modalın kapanmasını engeller
              setShowImageModal(false);
            }}
            className="absolute top-4 right-4 text-white text-4xl z-50 p-2 bg-gray-700 rounded-full hover:bg-gray-600 transition-colors"
            aria-label="Kapat"
          >
            <FaTimes />
          </button>
          <div className="relative max-w-full max-h-full" onClick={(e) => e.stopPropagation()}> {/* Resmin kendisine tıklayınca modalın kapanmasını engeller */}
            <img
              src={project.image}
              alt={project.title}
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectDetail;