// src/constants.js

// Belirtilen filtreleme seçenekleri
export const ALLOWED_TECHNOLOGIES = [
  'All',
  'TypeScript',
  'JavaScript',
  'React',
  'React Native',
  'Next.js',
  'Node.js',
  'Tailwind CSS',
  "Prisma",
  'Shadcn/UI',
  'MySQL',
  'MongoDB',
  'PostgreSQL',
];

// Proje Verileri
export const FEATURED_PROJECTS_DATA = [
  {
    name: 'MERN-Stack-Udemy',
    title: 'MERN Stack Eğitim Platformu',
    description: 'Modern eğitim platformu: React.js, Tailwind CSS, Node.js, Express, MongoDB ile geliştirildi. Güvenli JWT girişi, kurs inceleme, sepet, admin paneli, içerik yönetimi, mobil uyumlu tasarım ve yapay zeka destekli öğrenme sunar.',
    detailedDescription: 'React.js, Tailwind CSS, Node.js, Express ve MongoDB kullanılarak geliştirilen bu modern eğitim platformu, güvenli kullanıcı girişi (JWT), kurs inceleme, sepete ekleme ve admin paneli gibi özellikler sunar. Ayrıca içerik yönetimi ve mobil uyumlu tasarım ile her cihazdan erişim imkanı sağlarken, yapay zeka destekli kişiselleştirilmiş öğrenme yol haritaları ile öğrencilere özel deneyim sunar..',
    image: '/images/udemy.png', 
    technologies: ['JavaScript','React', 'Node.js','MongoDB', 'Tailwind CSS',],
    live: 'https://konyaereglisatis.com/',
    isFeatured: true,
    sourceCode: 'https://github.com/nurullahMencik/MERN-STACK',
    date: '2025-06-30',
  },
  {
    name: 'TaskApp-FullStack',
    title: 'Full Stack Task Uygulaması',
    description: 'React.js (Next.js), Tailwind CSS, Node.js, Express ve MongoDB teknolojileriyle geliştirilmiş modern bir Proje Yönetim Sistemidir. Kullanıcı dostu arayüzü sayesinde projeleri ve görevleri kolayca oluşturun, takip edin ve yönetin. Güvenli JWT tabanlı kimlik doğrulama ile verileriniz her zaman güvendedir.',
    detailedDescription: 'Modern ve verimli bir proje ve görev yönetimi için tasarlanmış kapsamlı bir web uygulamasıdır. Frontend React.js (Next.js) ve Tailwind CSS ile sezgisel bir kullanıcı deneyimi sunarken, backend Node.js, Express ve MongoDB ile güçlü ve ölçeklenebilir bir yapı sağlar. Projeniz, güvenli JWT kimlik doğrulama sistemi ile korunur. Kullanıcılar, projeleri ve görevleri kolayca oluşturabilir, düzenleyebilir ve yönetebilir. Gelecekte gerçek zamanlı bildirimler ve detaylı görev atama özellikleri ile daha da zenginleştirilecektir.',
    image: '/images/TaskApp.png', 
    technologies: ['JavaScript','Next.js', 'Node.js','MongoDB', 'Tailwind CSS',],
    live: 'https://task-app-frontendd-139r.vercel.app',
    isFeatured: true,
    sourceCode: 'https://github.com/nurullahMencik/TASK-APP',
    date: '2025-07-29',
  },
  {
    name: 'TravelAPP-FullStack(Next,prisma)',
    title: 'Full Stack Travel Uygulaması(Next,prisma)',
    description: 'Next.js App Router, Prisma, MongoDB ve TypeScript kullanılarak geliştirilmiş modern bir seyahat/blog uygulamasıdır. Kullanıcıların otel ve seyahat rotalarını keşfetmesini, filtrelemesini ve görüntülemesini sağlar. Zustand ile durum yönetimi ve Shadcn/ui ile şık, erişilebilir bir kullanıcı arayüzü sunar. Hızlı, SEO dostu ve güvenli bir platformdur.',
    detailedDescription: 'Bu proje, Next.js"in App Router mimarisini kullanan, seyahat ve blog odaklı modern bir web uygulamasıdır. Hız ve SEO için SSR/SSG, veri yönetimi için Prisma ORM ve MongoDB, tip güvenliği için TypeScript, global durum yönetimi için Zustand ve estetik/erişilebilir arayüz için Shadcn/ui gibi teknolojilerle inşa edilmiştir. Kullanıcıların otel ve seyahat rotalarını keşfetmesini, filtrelemesini ve görüntülemesini sağlayan bu platform, performanslı ve güvenli bir deneyim sunar.',
    image: '/images/TravelApp.png', 
    technologies: ['TypeScript','Next.js','Prisma','Shadcn/UI','MongoDB', 'Tailwind CSS',],
    live: 'https://taskapp-next-yeni.vercel.app',
    isFeatured: true,
    sourceCode: 'https://github.com/nurullahMencik/next-travel-app',
    date: '2025-08-06',
  },
  
];