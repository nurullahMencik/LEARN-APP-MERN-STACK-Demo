import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import "./index.css"
import 'react-toastify/dist/ReactToastify.css'
import { Provider } from "react-redux"
import { store } from './redux/store';
// Axios interceptor'larını (token ekleme, 401 yönetimi) kurar.
import './utils/api';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
