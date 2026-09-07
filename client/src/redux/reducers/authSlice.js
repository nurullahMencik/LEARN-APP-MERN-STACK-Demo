import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { toast } from 'react-toastify';
import { API_URL, getApiErrorMessage } from '../../utils/api';

// localStorage'da bozuk bir kayıt varsa uygulama açılışta çökmesin
const loadAuth = () => {
  try {
    const raw = localStorage.getItem('auth');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    // Sadece geçerli bir oturum nesnesini kabul et
    return parsed?.token && parsed?.user ? parsed : null;
  } catch {
    localStorage.removeItem('auth');
    return null;
  }
};

const initialState = {
  auth: loadAuth(),
  loading: false,
  error: null,
};

const persistSession = (payload) => {
  localStorage.setItem('auth', JSON.stringify(payload));
  if (payload?.token) localStorage.setItem('token', payload.token);
};

// Kullanıcı kayıt işlemi
export const register = createAsyncThunk(
  'auth/register',
  async (formData, { rejectWithValue }) => {
    try {
      const { data } = await axios.post(`${API_URL}/api/auth/register`, formData);
      return data; // { status, user, token }
    } catch (error) {
      // Ağ hatasında error.response yoktur; eski kod burada patlıyordu.
      const message = getApiErrorMessage(error, 'Kayıt başarısız!');
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

// Kullanıcı giriş işlemi
export const login = createAsyncThunk(
  'auth/login',
  async (authData, { rejectWithValue }) => {
    try {
      const { data } = await axios.post(`${API_URL}/api/auth/login`, authData);
      return data;
    } catch (error) {
      const message = getApiErrorMessage(error, 'Giriş başarısız!');
      toast.error(message, { position: 'top-right', autoClose: 5000 });
      return rejectWithValue(message);
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.auth = null;
      state.error = null;
      localStorage.removeItem('auth');
      localStorage.removeItem('token');
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // Kayıt sonrası kullanıcı da doğrudan giriş yapmış sayılır.
      // Eski kod state.auth'u doldurmuyor ve loading'i false yapmıyordu:
      // kayıt "başarılı" görünüyor ama oturum açılmıyordu.
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false;
        state.auth = action.payload;
        persistSession(action.payload);
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // Yönlendirme reducer içinde `window.location.href` ile yapılıyordu.
      // Reducer'lar saf olmalı; yönlendirmeyi Auth sayfasına taşıdık.
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.auth = action.payload;
        persistSession(action.payload);
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
