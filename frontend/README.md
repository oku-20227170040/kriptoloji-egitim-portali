# Kriptoloji Eğitim Portalı - Arayüz (Frontend)

Bu proje, AES Blok Şifreleme algoritmasının adımlarını görsel olarak simüle eden bir eğitim arayüzüdür. **React + Vite** altyapısı kullanılarak geliştirilmiştir.

Kurulum ve Çalıştırma

Projenin arayüzünü kendi yerel bilgisayarınızda çalıştırmak için aşağıdaki adımları sırayla uygulayınız:

1. Bağımlılıkları Yükleyin:
   Proje dizininde terminali açarak gerekli node paketlerini indirin:
   ```bash
   npm install
   
2. Geliştirici Sunucusunu Başlatın:
Arayüzü canlıya almak için geliştirme motorunu ateşleyin:
    npm run dev
    
3. Tarayıcıda Açın:
Terminalin size sağladığı yerel adrese (Örn: http://localhost:5173) tarayıcınız üzerinden giriş yapın.

Backend Entegrasyonu
Arayüzün şifreleme işlemlerini canlı olarak hesaplayabilmesi için backend klasöründeki FastAPI sunucusunun (http://127.0.0.1:8000) arkada aktif olarak çalışıyor olması gerekmektedir. Arayüz, verileri bu API üzerinden asenkron olarak çeker.

Kullanılan Teknolojiler
    React 19 - Bileşen tabanlı kullanıcı arayüzü mimarisi

    Vite 8 - Hızlı ve modern frontend derleme aracı

    ESLint - Kod standartları ve kalite kontrolü