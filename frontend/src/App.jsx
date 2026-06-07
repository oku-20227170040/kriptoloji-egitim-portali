// src/App.jsx
import { useState } from 'react';
import Sidebar from './components/Sidebar';
import AesViewer from './components/AesViewer';
import HmacViewer from './components/HmacViewer';
import DesViewer from './components/DesViewer';
import RbgViewer from './components/RbgViewer'; // 1. BURAYI EKLEDİK

function App() {
  const [aktifSekme, setAktifSekme] = useState('AES');

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'sans-serif', backgroundColor: '#121212', color: '#fff' }}>
      
      <Sidebar aktifSekme={aktifSekme} setAktifSekme={setAktifSekme} />

      <div style={{ flex: 1, padding: '40px' }}>
        {aktifSekme === 'AES' && <AesViewer />}
        {aktifSekme === 'DES' && <DesViewer />}
        {aktifSekme === 'HMAC' && <HmacViewer />}
        
        {/* 2. BURAYI EKLEDİK */}
        {aktifSekme === 'RBG' && <RbgViewer />}
      </div>

    </div>
  );
}

export default App;