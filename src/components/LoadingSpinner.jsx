// src/components/LoadingSpinner.jsx
import React from 'react';

const LoadingSpinner = () => {
    return (
        <div className="flex flex-col items-center justify-center py-20">
            {/* Dönen Daire (Tailwind'in animate-spin özelliği) */}
            <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>

            <h3 className="text-xl font-semibold text-gray-700">Yapay Zeka Analiz Ediyor...</h3>
            <p className="text-gray-500 text-sm mt-2">İlaç ve besin etkileşimleri taranıyor</p>
        </div>
    );
};

export default LoadingSpinner;