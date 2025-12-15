'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [trackId, setTrackId] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  // Валідація: 2 літери, 9 цифр, 2 літери
  const regex = /^[A-Z]{2}\d{9}[A-Z]{2}$/;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regex.test(trackId)) {
      setError('Невірний формат (приклад: AA123456789BB)');
      return;
    }
    router.push(`/tracking/${trackId}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      {/* --- HEADER (Жовта шапка) --- */}
      <header className="bg-[#FFCC00] w-full">
        {/* Верхній рядок навігації */}
        <div className="max-w-7xl mx-auto px-4 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Логотип та Навігація */}
          <div className="flex items-center gap-12">
            {/* Логотип DHL - Використовуємо офіційний SVG */}
            <div className="w-28 sm:w-32 cursor-pointer pt-2" onClick={() => window.location.href = '/'}>
               <img 
                 src="https://www.dhl.com/content/dam/dhl/global/core/images/logos/dhl-logo.svg" 
                 alt="DHL" 
                 className="w-full h-auto"
               />
            </div>
            
            {/* Меню для десктопу */}
            <nav className="hidden lg:flex gap-6 text-[#D40511] font-bold text-sm uppercase tracking-wide">
              <a href="#" className="hover:underline">Відстеження</a>
              <a href="#" className="hover:underline">Відправити</a>
              <a href="#" className="hover:underline">Служба підтримки</a>
            </nav>
          </div>

          {/* Права частина хедера */}
          <div className="flex items-center gap-4 text-[#D40511] font-medium text-sm">
             <span className="hidden sm:block cursor-pointer hover:underline">Знайти відділення</span>
             <span className="hidden sm:block">|</span>
             <span className="cursor-pointer font-bold">Увійти</span>
             {/* Burger menu icon for mobile */}
             <button className="lg:hidden">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
             </button>
          </div>
        </div>
      </header>

      {/* --- HERO SECTION (Фото + Пошук) --- */}
      <section className="relative w-full h-[550px] bg-gray-800">
         {/* Фонове зображення (логістика) */}
         <img 
           src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop" 
           alt="Logistics Background" 
           className="absolute inset-0 w-full h-full object-cover opacity-60"
         />
         
         {/* Контент поверх фото */}
         <div className="absolute inset-0 flex flex-col items-center justify-center px-4 z-10">
            
            <div className="w-full max-w-3xl bg-white/95 backdrop-blur-sm rounded shadow-2xl overflow-hidden">
               <div className="p-8 md:p-10">
                 <h1 className="text-3xl md:text-4xl font-black text-gray-800 mb-6 text-center">
                   Відстежте своє відправлення
                 </h1>
                 
                 <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-0 shadow-sm border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-[#D40511] transition-all">
                   <div className="flex-grow relative">
                     <input
                       type="text"
                       placeholder="Введіть номер(и) відстеження"
                       value={trackId}
                       onChange={(e) => {
                         setTrackId(e.target.value.toUpperCase());
                         setError('');
                       }}
                       className="w-full h-14 px-6 text-lg text-gray-800 outline-none placeholder-gray-500"
                     />
                     {error && (
                       <span className="absolute -bottom-6 left-0 text-red-600 text-xs font-bold bg-white px-2 py-1">
                         {error}
                       </span>
                     )}
                   </div>
                   
                   <button
                     type="submit"
                     disabled={trackId.length === 0}
                     className="bg-[#D40511] text-white font-bold px-8 py-4 text-lg hover:bg-[#b0040e] transition-colors uppercase tracking-wider flex items-center justify-center gap-2"
                   >
                     <span>Відстежити</span>
                     <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
                   </button>
                 </form>

                 <p className="mt-4 text-sm text-gray-500 text-center">
                   Приклад треку для тесту: <span className="font-mono font-bold text-gray-800 bg-gray-100 px-2 py-1 rounded cursor-pointer hover:bg-yellow-200" onClick={() => setTrackId("AA123456789BB")}>AA123456789BB</span>
                 </p>
               </div>
            </div>

         </div>
      </section>

      {/* --- SERVICES CARDS (Картки внизу) --- */}
      <section className="max-w-7xl mx-auto px-4 -mt-16 relative z-20 pb-20">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Картка 1: Відправити */}
            <div className="bg-white p-8 rounded shadow-lg border-l-4 border-[#D40511] hover:-translate-y-1 transition-transform duration-300 cursor-pointer group">
               <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-red-50 rounded-full group-hover:bg-red-100 transition-colors">
                    <svg className="w-8 h-8 text-[#D40511]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                    </svg>
                  </div>
                  <svg className="w-6 h-6 text-gray-300 group-hover:text-[#D40511]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
               </div>
               <h3 className="text-xl font-bold text-gray-800 mb-2">Відправити зараз</h3>
               <p className="text-gray-600 text-sm">Знайдіть потрібну послугу відповідно до розміру вашого відправлення.</p>
            </div>

            {/* Картка 2: Бізнес */}
            <div className="bg-white p-8 rounded shadow-lg border-l-4 border-[#FFCC00] hover:-translate-y-1 transition-transform duration-300 cursor-pointer group">
               <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-yellow-50 rounded-full group-hover:bg-yellow-100 transition-colors">
                     <svg className="w-8 h-8 text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                     </svg>
                  </div>
                  <svg className="w-6 h-6 text-gray-300 group-hover:text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
               </div>
               <h3 className="text-xl font-bold text-gray-800 mb-2">DHL для бізнесу</h3>
               <p className="text-gray-600 text-sm">Регулярні перевезення? Надішліть запит на отримання бізнес-рахунку.</p>
            </div>

         </div>
      </section>

      {/* --- FOOTER (Спрощений) --- */}
      <footer className="bg-gray-100 py-8 border-t border-gray-200">
         <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600 mb-6 font-medium">
               <a href="/info#fraud" className="hover:text-[#D40511] transition-colors">Про шахрайство</a>
               <a href="/info#legal" className="hover:text-[#D40511] transition-colors">Юридичне повідомлення</a>
               <a href="/info#terms" className="hover:text-[#D40511] transition-colors">Умови використання</a>
               <a href="/info#privacy" className="hover:text-[#D40511] transition-colors">Політика конфіденційності</a>
            </div>
            <p className="text-xs text-gray-400">2025 © Deutsche Post AG - All rights reserved</p>
         </div>
      </footer>
    </div>
  );
}