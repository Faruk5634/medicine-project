// src/pages/ResultPage.jsx
import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';

const ResultPage = () => {
    const location = useLocation();
    const arananIlac = location.state?.ilacAdi || "Bilinmeyen";
    const [loading, setLoading] = useState(true);

    // Hangi kartın açık olduğunu tutan State (yesil, kirmizi, mavi, sari)
    const [acikModal, setAcikModal] = useState(null);

    const sahteVeriTabani = {
        "aspirin": {
            genelOzet: "Ağrı kesici ve kan sulandırıcı bir ilaçtır.",
            // YEŞİL (BESİN)
            tuketilebilirOzet: "Su ve asitsiz meyveler güvenlidir.",
            tuketilebilirDetay: ["Bol Su (Günde 2.5L)", "Süt ve Süt Ürünleri", "Muz ve Elma", "Tam Tahıllı Ekmek", "Peynir", "Yumurta"],
            // KIRMIZI (BESİN)
            yasakliOzet: "Kanı sulandıran besinlerden kaçının.",
            yasakliDetay: ["Alkol (Mide kanaması riski)", "Ginkgo Biloba", "Sarımsak (Yüksek Doz)", "Zencefil", "Acı Baharatlar", "Kiraz (Yüksek miktar)"],
            // SARI (İLAÇ ETKİLEŞİMİ) - YENİ
            ilacEtkilesimOzet: "Diğer kan sulandırıcılarla risklidir.",
            ilacEtkilesimDetay: ["Coumadin (Warfarin)", "Heparin", "Ibuprofen (Advil, Nurofen)", "Naproksen (Apranax)", "Kortizonlu İlaçlar"],
            // MAVİ (AI)
            aiOzet: "Mide hassasiyetine dikkat edilmeli.",
            aiDetay: "Aspirin asidik bir yapıya sahiptir. Mide duvarına zarar vermemesi için asla aç karnına almayınız. C vitamini takviyesi ile birlikte alındığında emilimi artabilir ancak mide yanması yapabilir."
        },
        "parol": {
            genelOzet: "Hafif ağrı kesici ve ateş düşürücüdür.",
            // YEŞİL
            tuketilebilirOzet: "Neredeyse tüm besinlerle etkileşimsizdir.",
            tuketilebilirDetay: ["Mevsim Sebzeleri", "Tavuk ve Et Suyu Çorbalar", "Narenciye (C Vitamini)", "Bitki Çayları", "Yoğurt", "Ayran"],
            // KIRMIZI
            yasakliOzet: "Alkol ile karıştırılması tehlikelidir.",
            yasakliDetay: ["Alkol (Karaciğer yetmezliği riski)", "Aşırı Kafein (Çarpıntı yapabilir)"],
            // SARI - YENİ
            ilacEtkilesimOzet: "Diğer parasetamol içeren ilaçlar.",
            ilacEtkilesimDetay: ["Tylolhot (İçinde zaten Parol maddesi var, doz aşımı olur!)", "Theraflu", "Bazı Antibiyotikler (İzoniazid)", "Sara İlaçları"],
            // MAVİ
            aiOzet: "En güvenli ağrı kesicilerden biridir.",
            aiDetay: "Parol (Parasetamol), karaciğerden atıldığı için karaciğerinizi yoracak detoks sularından veya ağır diyetlerden ilacı kullandığınız süre boyunca kaçınmanız önerilir. Günde 4000mg (8 tablet) dozu kesinlikle aşılmamalıdır."
        },
        "coumadin": {
            genelOzet: "Güçlü bir kan sulandırıcıdır.",
            // YEŞİL
            tuketilebilirOzet: "K vitamini düşük besinler seçilmelidir.",
            tuketilebilirDetay: ["Kök sebzeler (Havuç, Patates)", "Kırmızı Meyveler", "Peynir ve Yoğurt", "Beyaz Et", "Ekmek", "Pirinç"],
            // KIRMIZI
            yasakliOzet: "Yeşil yapraklı sebzeler tehlikelidir!",
            yasakliDetay: ["Ispanak, Brokoli, Lahana (K Vitamini içerir)", "Greyfurt (Etkisini değiştirir)", "Kızılcık Suyu", "Yeşil Çay", "Maydanoz"],
            // SARI - YENİ
            ilacEtkilesimOzet: "Aspirin ve Antibiyotiklere dikkat!",
            ilacEtkilesimDetay: ["Aspirin (Kanama riskini çok artırır)", "Birçok Antibiyotik Grubu", "Mantar İlaçları", "Ağrı Kesiciler (NSAID grubu)"],
            // MAVİ
            aiOzet: "Diyet istikrarı hayati önem taşır.",
            aiDetay: "Coumadin kullanırken 'Bugün çok yeşillik yedim, yarın yemem' mantığı yanlıştır. Her gün alınan K vitamini miktarının sabit olması gerekir. Greyfurt suyu ilacın kandaki seviyesini zehirli sınıra taşıyabilir."
        }
    };

    const sonuc = sahteVeriTabani[arananIlac.toLowerCase()];

    useEffect(() => {
        const zamanlayici = setTimeout(() => {
            setLoading(false);
        }, 1500);
        return () => clearTimeout(zamanlayici);
    }, []);

    const modaliKapat = () => setAcikModal(null);

    return (
        <div className="max-w-6xl mx-auto mt-4 p-4 min-h-[80vh] flex flex-col relative">
            {loading ? (
                <LoadingSpinner />
            ) : (
                <>
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-gray-800">
                            Analiz Sonuçları: <span className="text-blue-600 capitalize">{arananIlac}</span>
                        </h2>
                        <p className="text-gray-600 mt-2 italic text-sm">
                            {sonuc ? sonuc.genelOzet : "Kayıt bulunamadı."}
                        </p>
                    </div>

                    {sonuc ? (
                        <div className="flex flex-col gap-6 flex-grow">

                            {/* --- ÜST KISIM: 3'LÜ KART YAPISI (YEŞİL - SARI - KIRMIZI) --- */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                                {/* YEŞİL KART (BESİN) */}
                                <div
                                    onClick={() => setAcikModal('yesil')}
                                    className="cursor-pointer bg-white border-2 border-green-100 p-6 rounded-2xl shadow-sm hover:shadow-lg hover:border-green-400 transition-all group h-full"
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center gap-2">
                                            <div className="bg-green-100 p-2 rounded-full">✅</div>
                                            <h3 className="text-lg font-bold text-green-800">Tüketilebilir</h3>
                                        </div>
                                        <span className="text-green-600 text-xs group-hover:underline">Detay &rarr;</span>
                                    </div>
                                    <p className="text-green-700 text-sm">{sonuc.tuketilebilirOzet}</p>
                                </div>

                                {/* SARI KART (İLAÇ ETKİLEŞİMİ) - YENİ */}
                                <div
                                    onClick={() => setAcikModal('sari')}
                                    className="cursor-pointer bg-white border-2 border-yellow-100 p-6 rounded-2xl shadow-sm hover:shadow-lg hover:border-yellow-400 transition-all group h-full"
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center gap-2">
                                            <div className="bg-yellow-100 p-2 rounded-full">⚠️</div>
                                            <h3 className="text-lg font-bold text-yellow-800">İlaç Etkileşimi</h3>
                                        </div>
                                        <span className="text-yellow-600 text-xs group-hover:underline">Detay &rarr;</span>
                                    </div>
                                    <p className="text-yellow-700 text-sm">{sonuc.ilacEtkilesimOzet}</p>
                                </div>

                                {/* KIRMIZI KART (BESİN) */}
                                <div
                                    onClick={() => setAcikModal('kirmizi')}
                                    className="cursor-pointer bg-white border-2 border-red-100 p-6 rounded-2xl shadow-sm hover:shadow-lg hover:border-red-400 transition-all group h-full"
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center gap-2">
                                            <div className="bg-red-100 p-2 rounded-full">❌</div>
                                            <h3 className="text-lg font-bold text-red-800">Yasaklı Besin</h3>
                                        </div>
                                        <span className="text-red-600 text-xs group-hover:underline">Detay &rarr;</span>
                                    </div>
                                    <p className="text-red-700 text-sm">{sonuc.yasakliOzet}</p>
                                </div>
                            </div>

                            {/* --- ALT KISIM: MAVİ AI KART (Boydan Boya) --- */}
                            <div
                                onClick={() => setAcikModal('mavi')}
                                className="cursor-pointer bg-white border-2 border-blue-100 p-6 rounded-2xl shadow-sm hover:shadow-lg hover:border-blue-400 transition-all group"
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <div className="bg-blue-100 p-2 rounded-full">🤖</div>
                                        <h3 className="text-xl font-bold text-blue-800">Yapay Zeka Önerisi</h3>
                                    </div>
                                    <span className="text-blue-600 text-sm group-hover:underline">Detaylar &rarr;</span>
                                </div>
                                <p className="text-blue-800">{sonuc.aiOzet}</p>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg">
                            <p className="text-yellow-700">Aradığınız ilaç sistemimizde bulunamadı.</p>
                        </div>
                    )}

                    <div className="mt-12 mb-8 flex justify-center">
                        <Link
                            to="/"
                            className="group flex items-center gap-3 bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:bg-blue-600 hover:text-white transition-all duration-300 active:scale-95"
                        >
                            <span className="text-2xl group-hover:-translate-x-1 transition-transform">↺</span>
                            YENİ ARAMA YAP
                        </Link>
                    </div>

                    {/* ================= MODAL YAPISI ================= */}
                    {acikModal && (
                        <div
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
                            onClick={modaliKapat}
                        >
                            <div
                                className={`
                                    relative w-full max-w-lg p-8 rounded-2xl shadow-2xl transform transition-all scale-100
                                    ${acikModal === 'yesil' ? 'bg-green-50 border-2 border-green-200' : ''}
                                    ${acikModal === 'kirmizi' ? 'bg-red-50 border-2 border-red-200' : ''}
                                    ${acikModal === 'sari' ? 'bg-yellow-50 border-2 border-yellow-200' : ''}
                                    ${acikModal === 'mavi' ? 'bg-blue-50 border-2 border-blue-200' : ''}
                                `}
                                onClick={(e) => e.stopPropagation()}
                            >
                                <button
                                    onClick={modaliKapat}
                                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 bg-white/50 hover:bg-white p-2 rounded-full transition-colors"
                                >
                                    ✕
                                </button>

                                {/* YEŞİL İÇERİK */}
                                {acikModal === 'yesil' && (
                                    <>
                                        <div className="flex flex-col items-center mb-6">
                                            <div className="bg-green-200 p-4 rounded-full text-3xl mb-3">✅</div>
                                            <h3 className="text-2xl font-bold text-green-800 text-center">Tüketilebilir Besinler</h3>
                                            <p className="text-green-700 text-center mt-2">{sonuc.tuketilebilirOzet}</p>
                                        </div>
                                        <div className="bg-white/60 p-4 rounded-xl max-h-60 overflow-y-auto">
                                            <ul className="space-y-3">
                                                {sonuc.tuketilebilirDetay.map((besin, index) => (
                                                    <li key={index} className="flex items-center gap-3 text-green-900 font-medium border-b border-green-100 pb-2 last:border-0">
                                                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                                        {besin}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </>
                                )}

                                {/* SARI İÇERİK (YENİ) */}
                                {acikModal === 'sari' && (
                                    <>
                                        <div className="flex flex-col items-center mb-6">
                                            <div className="bg-yellow-200 p-4 rounded-full text-3xl mb-3">⚠️</div>
                                            <h3 className="text-2xl font-bold text-yellow-800 text-center">İlaç Etkileşimleri</h3>
                                            <p className="text-yellow-700 text-center mt-2">Bu ilacı kullanırken aşağıdaki ilaçlara dikkat ediniz.</p>
                                        </div>
                                        <div className="bg-white/60 p-4 rounded-xl max-h-60 overflow-y-auto">
                                            <ul className="space-y-3">
                                                {sonuc.ilacEtkilesimDetay.map((ilac, index) => (
                                                    <li key={index} className="flex items-center gap-3 text-yellow-900 font-medium border-b border-yellow-100 pb-2 last:border-0">
                                                        <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                                                        {ilac}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div className="mt-4 bg-yellow-100 p-3 rounded-lg text-xs text-yellow-800 text-center">
                                            Bu liste tam kapsamlı olmayabilir. Lütfen doktorunuza danışınız.
                                        </div>
                                    </>
                                )}

                                {/* KIRMIZI İÇERİK */}
                                {acikModal === 'kirmizi' && (
                                    <>
                                        <div className="flex flex-col items-center mb-6">
                                            <div className="bg-red-200 p-4 rounded-full text-3xl mb-3">❌</div>
                                            <h3 className="text-2xl font-bold text-red-800 text-center">Yasaklı Besinler</h3>
                                            <p className="text-red-700 text-center mt-2">{sonuc.yasakliOzet}</p>
                                        </div>
                                        <div className="bg-white/60 p-4 rounded-xl max-h-60 overflow-y-auto">
                                            <ul className="space-y-3">
                                                {sonuc.yasakliDetay.map((besin, index) => (
                                                    <li key={index} className="flex items-center gap-3 text-red-900 font-medium border-b border-red-100 pb-2 last:border-0">
                                                        <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                                                        {besin}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </>
                                )}

                                {/* MAVİ İÇERİK */}
                                {acikModal === 'mavi' && (
                                    <>
                                        <div className="flex flex-col items-center mb-6">
                                            <div className="bg-blue-200 p-4 rounded-full text-3xl mb-3">🤖</div>
                                            <h3 className="text-2xl font-bold text-blue-800 text-center">Yapay Zeka Analizi</h3>
                                        </div>
                                        <div className="bg-white/60 p-6 rounded-xl">
                                            <p className="text-blue-900 leading-relaxed text-lg text-center">
                                                "{sonuc.aiDetay}"
                                            </p>
                                        </div>
                                        <div className="mt-4 text-center">
                                            <span className="text-xs text-blue-400 font-semibold tracking-wider">AI POWERED ANALYSIS</span>
                                        </div>
                                    </>
                                )}

                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default ResultPage;