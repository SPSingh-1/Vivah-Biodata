import { BrowserRouter, Routes, Route } from 'react-router-dom';

import App from './App';
import SharedPreviewPage from './pages/SharedPreviewPage';

<BrowserRouter>
  <Routes>
    <Route path="/" element={<App />} />
    <Route path="/bio/:id" element={<SharedPreviewPage />} />
  </Routes>
</BrowserRouter>