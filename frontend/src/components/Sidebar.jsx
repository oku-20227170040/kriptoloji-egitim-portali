// src/components/Sidebar.jsx
export default function Sidebar({ aktifSekme, setAktifSekme }) {
  return (
    <div style={{ width: '250px', backgroundColor: '#1a1a1a', borderRight: '1px solid #333', padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <h2 style={{ fontSize: '18px', color: '#00ff00', borderBottom: '1px solid #333', paddingBottom: '10px', marginBottom: '10px' }}>
        🛡️ CryptoPlatform
      </h2>
      
      {/* BURAYA 'RBG' EKLENDİ */}
      {['AES', 'DES', 'HMAC', 'RBG'].map((menu) => (
        <button 
          key={menu}
          onClick={() => setAktifSekme(menu)}
          style={{ 
            padding: '12px', textAlign: 'left', cursor: 'pointer', borderRadius: '6px', border: 'none',
            backgroundColor: aktifSekme === menu ? '#007bff' : 'transparent',
            color: aktifSekme === menu ? '#fff' : '#aaa',
            fontWeight: aktifSekme === menu ? 'bold' : 'normal',
            transition: 'all 0.2s'
          }}
        >
          {/* BURAYA RBG YAZISI EKLENDİ */}
          {menu === 'AES' ? '🔒 AES-128' : menu === 'DES' ? '🔐 DES / 3-DES' : menu === 'HMAC' ? '🔑 Hash & HMAC' : '🎲 Rastgele Bit (RBG)'}
        </button>
      ))}
    </div>
  );
}