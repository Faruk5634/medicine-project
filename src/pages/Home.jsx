// src/pages/Home.jsx
import React from 'react';
import SearchBar from '../components/SearchBar';

const Home = () => {
    return (
        <div className="flex flex-col items-center justify-center mt-10 px-4">

            {/* Hero (Karşılama) Alanı */}
            <div className="text-center mb-10 max-w-2xl">
                <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-700 text-xs font-bold tracking-wider mb-4">
                    YAPAY ZEKA DESTEKLİ
                </span>
                <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
                    Sağlığınız İçin <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                        Doğru Analiz
                    </span>
                </h2>
                <p className="text-gray-500 text-lg md:text-xl">
                    Kullandığınız ilaçları besinlerle etkileşimini saniyeler içinde kontrol edin, riskleri en aza indirin.
                </p>
            </div>

            {/* Arama Motoru */}
            <SearchBar />

            {/* Özellik Kartları (Sayfayı Doldurmak İçin) */}
            <div className="grid md:grid-cols-3 gap-6 mt-20 w-full max-w-5xl">
                {/* Kart 1 */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-center">
                    <div className="text-4xl mb-4">⚡</div>
                    <h3 className="font-bold text-gray-800 text-lg mb-2">Hızlı Sonuç</h3>
                    <p className="text-gray-500 text-sm">Saniyeler içinde ilacınızın analizini görüntüleyin.</p>
                </div>

                {/* Kart 2 */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-center">
                    <div className="text-4xl mb-4">🛡️</div>
                    <h3 className="font-bold text-gray-800 text-lg mb-2">Güvenilir Veri</h3>
                    <p className="text-gray-500 text-sm">Tıbbi kaynaklardan derlenmiş güncel etkileşim bilgileri.</p>
                </div>

                {/* Kart 3 */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-center">
                    <div className="text-4xl mb-4">🧠</div>
                    <h3 className="font-bold text-gray-800 text-lg mb-2">AI Asistan</h3>
                    <p className="text-gray-500 text-sm">Yapay zeka önerileri ile beslenme düzeninizi koruyun.</p>
                </div>
            </div>

            {/* Alt Bilgi (Footer benzeri hafif yazı) */}
            <div className="mt-16 text-center text-gray-400 text-sm pb-8">
                © 2025 Medicine-Food Guide. Tüm hakları saklıdır.
            </div>
        </div>
    );
};

export default Home;