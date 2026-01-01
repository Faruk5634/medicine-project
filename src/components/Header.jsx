// src/components/Header.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        // bg-gradient-to-r: Soldan sağa renk geçişi (Maviden İndigo'ya)
        <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-4 shadow-lg">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">

                {/* Logo Kısmı - Tıklanınca Ana Sayfaya döner */}
                <Link to="/" className="flex items-center gap-2 group cursor-pointer">
                    <div className="bg-white text-blue-600 p-2 rounded-lg text-2xl group-hover:rotate-12 transition-transform duration-300">
                        💊
                    </div>
                    <div className="flex flex-col">
                        <h1 className="text-2xl font-bold tracking-wide leading-tight">
                            İlaç-Besin
                        </h1>
                        <span className="text-xs text-blue-200 font-medium tracking-widest">
                            ETKİLEŞİM REHBERİ
                        </span>
                    </div>
                </Link>


            </div>
        </header>
    );
};

export default Header;