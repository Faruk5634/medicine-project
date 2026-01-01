// src/components/SearchBar.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ILAC_LISTESI = [
    "Aspirin", "Antibiyotik", "Arveles", "Benical", "Coumadin",
    "Coraspin", "Dolorex", "Derman", "Majezik", "Parol",
    "Panadol", "Tylolhot"
];

const SearchBar = () => {
    const [query, setQuery] = useState('');
    const [oneriler, setOneriler] = useState([]);
    const navigate = useNavigate();

    const handleInputChange = (e) => {
        const girilenDeger = e.target.value;
        setQuery(girilenDeger);

        if (girilenDeger.length < 3) {
            setOneriler([]);
            return;
        }
        const eslesenler = ILAC_LISTESI.filter((ilac) =>
            ilac.toLowerCase().includes(girilenDeger.toLowerCase())
        );
        setOneriler(eslesenler);
    };

    const handleOneriSec = (ilacAdi) => {
        setQuery(ilacAdi);
        setOneriler([]);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (!query.trim()) return;
        navigate('/sonuc', { state: { ilacAdi: query } });
        setOneriler([]);
    };

    return (
        // z-50 verdik ki açılan liste diğer her şeyin (butonun, alttaki yazıların) üstünde dursun.
        <div className="w-full max-w-lg relative z-50">
            <form onSubmit={handleSearch} className="flex flex-col">

                {/* --- INPUT ALANI --- */}
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                        <span className="text-gray-400 text-xl">🔍</span>
                    </div>
                    <input
                        type="text"
                        placeholder="İlaç adını yazın (Örn: Parol)..."
                        className="w-full pl-14 pr-5 py-4 text-lg rounded-2xl border-2 border-gray-200 bg-white shadow-sm focus:border-blue-500 focus:outline-none transition-colors duration-300"
                        value={query}
                        onChange={handleInputChange}
                    />

                    {/* --- ÖNERİ LİSTESİ (DROPDOWN) --- */}
                    {oneriler.length > 0 && (
                        // absolute top-full: Inputun tam altına yapışır
                        // z-50: Butonun üzerinde görünmesini sağlar
                        <ul className="absolute top-full left-0 right-0 bg-white border border-gray-100 rounded-xl shadow-2xl mt-2 overflow-hidden z-50 max-h-60 overflow-y-auto">
                            {oneriler.map((ilac, index) => (
                                <li
                                    key={index}
                                    onClick={() => handleOneriSec(ilac)}
                                    className="px-5 py-3 cursor-pointer hover:bg-blue-50 text-gray-700 transition-colors border-b border-gray-50 last:border-0 font-medium flex items-center gap-2"
                                >
                                    <span className="text-blue-400 text-sm">💊</span>
                                    {ilac}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* --- BUTON (ResultPage'deki Stil ile Birebir Aynı) --- */}
                <div className="mt-6">
                    <button
                        type="submit"
                        className="w-full group flex items-center justify-center gap-3 bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:bg-blue-600 hover:text-white transition-all duration-300 active:scale-95"
                    >
                        ANALİZ ET
                        {/* Roket ikonu hover olunca sağa kayar */}
                        <span className="text-xl group-hover:translate-x-1 transition-transform">🚀</span>
                    </button>
                </div>
            </form>
        </div>
    );
};

export default SearchBar;