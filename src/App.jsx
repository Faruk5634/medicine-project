import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import ResultPage from './pages/ResultPage';

function App() {
  return (
    // min-h-screen: Sayfa içeriği az olsa bile arka plan tüm ekranı kaplasın
    <div className="min-h-screen bg-gray-50 text-gray-800">

      {/* Header Routes dışında, yani sayfa değişse de o hep sabit kalacak */}
      <Header />

      <main className="container mx-auto px-4 py-8">
        <Routes>
          {/* Ana Sayfa: Kullanıcı siteye ilk girdiğinde (/) burası açılır */}
          <Route path="/" element={<Home />} />

          {/* Sonuç Sayfası: Sonuçlar gelince (/sonuc) burası açılır */}
          <Route path="/sonuc" element={<ResultPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;