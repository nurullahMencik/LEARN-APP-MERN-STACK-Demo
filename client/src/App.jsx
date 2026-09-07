import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { useSelector } from 'react-redux';
import Home from './pages/Home';
import Auth from './pages/Auth';
import Navbar from './components/Navbar';
import useToken from './hooks/useToken';
import CoursesPage from './pages/CoursesPage';
import VideoPage from './pages/VideoPage';
import CourseDetail from './pages/CourseDetail';
import CartPage from './pages/CartPage';
import MyCoursesPage from './pages/myCoursePage';
import AdminCourseList from './pages/AdminCourseList';
import MyCourseDetail from './pages/MyCourseDetail';
import ErrorPage from './pages/ErrrorPage';
import CourseUploadPage from './pages/CourseUploadPage';
import MyCreatedCourses from './pages/MyCreatedCourses';
import CourseEditPage from './pages/CourseEditPage';
import FakePaymentPage from './pages/FakePaymentPage';
import ProfileSettings from './pages/ProfileSettings';
import UserCourses from './pages/UserCourses';
import Love from './pages/Love';
// Dosyanın gerçek adı Portfoliom.jsx. Windows dosya adlarında büyük/küçük
// harfe duyarsız olduğu için './pages/portfoliom' yerelde çalışıyor ama
// Vercel/Linux build'inde "module not found" hatası veriyordu.
import Portfoliom from './pages/Portfoliom';
import AdminUserList from './pages/AdminUserList';
import RoadMap from './pages/RoadMap';
import ProjectDetailPage from './pages/ProjectDetailPage';

function App() {
  const { token } = useToken();
  const { auth } = useSelector((state) => state.auth);

  // `auth?.user.isAdmin` yazılırsa auth dolu ama user boş olduğunda
  // (ör. localStorage'da eski/bozuk kayıt) tüm uygulama beyaz ekrana düşüyordu.
  const isAdmin = Boolean(auth?.user?.isAdmin);

  // Giriş gerektiren sayfalar için tek noktadan koruma
  const requireAuth = (element) => (token ? element : <Navigate to="/auth" replace />);

  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* Genel sayfalar */}
          <Route path="/" element={<Home />} />
          <Route path="/user/:username" element={<UserCourses />} />
          <Route path="/portfolio" element={<Portfoliom />} />
          <Route path="/projects/:projectName" element={<ProjectDetailPage />} />
          <Route path="/a" element={<Love />} />
          <Route path="/roadMap" element={<RoadMap />} />

          {/* Auth işlemleri */}
          <Route path="/auth" element={!token ? <Auth /> : <Navigate to="/" replace />} />
          <Route path="/login" element={<Navigate to="/auth" replace state={{ initialMode: false }} />} />
          <Route path="/register" element={<Navigate to="/auth" replace state={{ initialMode: true }} />} />

          {/* Giriş gerektiren sayfalar */}
          <Route path="/video/:id" element={requireAuth(<VideoPage />)} />
          <Route path="/courses" element={requireAuth(<CoursesPage />)} />
          <Route path="/course/:id" element={requireAuth(<CourseDetail />)} />
          <Route path="/mycourse/:id" element={requireAuth(<MyCourseDetail />)} />
          <Route path="/cart" element={requireAuth(<CartPage />)} />
          <Route path="/myCourses" element={requireAuth(<MyCoursesPage />)} />
          <Route path="/course-upload" element={requireAuth(<CourseUploadPage />)} />
          <Route path="/myCreatedCourses" element={requireAuth(<MyCreatedCourses />)} />
          <Route path="/myCreatedCourses/edit/:id" element={requireAuth(<CourseEditPage />)} />
          <Route path="/payment" element={requireAuth(<FakePaymentPage />)} />
          <Route path="/profile" element={requireAuth(<ProfileSettings />)} />

          {/* Admin sayfaları */}
          <Route path="/admin/courses" element={isAdmin ? <AdminCourseList /> : <Navigate to="/" replace />} />
          <Route path="/admin/users" element={isAdmin ? <AdminUserList /> : <Navigate to="/" replace />} />

          {/* Tanımlanmayan yollar */}
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </BrowserRouter>
      <ToastContainer />
    </div>
  );
}

export default App;
