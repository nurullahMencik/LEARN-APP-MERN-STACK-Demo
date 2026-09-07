import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { getStoredToken } from '../utils/api';

/**
 * Oturum token'ını döndürür.
 *
 * İki sorun çözülüyor:
 *
 * 1) Token daha önce yalnızca useEffect içinde okunuyordu; bu yüzden ilk
 *    render'da her zaman null oluyordu. App.jsx korumalı route'ları
 *    `token ? ... : <Navigate to="/auth" />` ile kontrol ettiğinden, giriş
 *    yapmış bir kullanıcı sayfayı yenilediğinde /auth'a atılıyordu.
 *    Çözüm: localStorage'ı useState başlangıç değerinde senkron okumak.
 *
 * 2) Giriş yapıldığında hook'un değeri güncellenmiyordu; bu yüzden authSlice
 *    içinde `window.location.href` ile tam sayfa yenilemek zorunda kalınmıştı.
 *    Çözüm: Redux'taki oturumu da dinlemek.
 */
const useToken = () => {
  const authState = useSelector((state) => state.auth.auth);
  const [token, setToken] = useState(() => getStoredToken());

  useEffect(() => {
    setToken(authState?.token || getStoredToken());
  }, [authState]);

  useEffect(() => {
    // Başka bir sekmede giriş/çıkış yapıldığında bu sekmeyi de güncelle
    const sync = () => setToken(getStoredToken());
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  return { token, setToken };
};

export default useToken;
