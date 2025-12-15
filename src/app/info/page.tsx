'use client';

import { useRouter } from 'next/navigation';

export default function InfoPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      {/* --- HEADER (Той самий, для цілісності) --- */}
      <header className="bg-[#FFCC00] w-full shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-8 cursor-pointer" onClick={() => router.push('/')}>
            <div className="w-32">
               <svg viewBox="0 0 200 50" className="w-full h-auto fill-[#D40511]">
                 <path d="M22.5 28.5h-5.8l-1.3 6.3h-7.8l6.9-33.6H29l-1.6 7.6h17.1l-1.6 7.6H25.8l-2.4 12.1H48L46.4 34.8H22.5zM63.4 1.2h7.8l-6.9 33.6h-7.8l6.9-33.6zM96.7 1.2H82l-3.9 19.1-1.3-6.6-2.6-12.5h-8l6.9 33.6h7.8l3.6-17.6 1.4 6.6 2.3 11H105l-8.3-33.6zM140 34.8h-18l1.6-7.6h10.9l1.2-5.9h-10.9l1.3-6.4h11.9l1.6-7.6h-19.7l-6.9 33.6h27.9l-1.9-6.1zM158.4 18.2c-1.3-1.6-3.4-2.4-6.3-2.4h-5.9l-4 19h7.7l.8-4.2h1.6c4.6 0 7.8-1.5 9.1-4.7.7-1.6.8-3.4.3-5.3-.4-1.2-1.4-2.1-3.3-2.4m-10.7 2.4h1.7c1.3 0 2.1.6 2.4 1.8.2 1-.2 2.1-1.2 2.1h-2l-.9-3.9z" />
                 <path d="M192.8 13.7h-7.8l-3.3 16h-7.9l3.3-16h-7.8l-4.4 21.1h24.4l3.5-21.1zM5 23.8h175v2.4H5zM5 13.8h175v2.4H5zM5 33.8h175v2.4H5z" fill="#D40511"/>
               </svg>
            </div>
          </div>
          <div className="text-[#D40511] font-bold text-sm cursor-pointer hover:underline" onClick={() => router.push('/')}>
             ← На головну
          </div>
        </div>
      </header>

      {/* --- CONTENT --- */}
      <main className="max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row gap-12">
        
        {/* Sidebar (Меню зліва) */}
        <aside className="w-full md:w-1/4 space-y-2">
            <h3 className="font-bold text-lg mb-4 text-[#D40511]">Юридична інформація</h3>
            <a href="#fraud" className="block p-3 bg-white rounded shadow-sm hover:bg-gray-100 border-l-4 border-transparent hover:border-[#D40511] transition-all">Про шахрайство</a>
            <a href="#terms" className="block p-3 bg-white rounded shadow-sm hover:bg-gray-100 border-l-4 border-transparent hover:border-[#D40511] transition-all">Умови використання</a>
            <a href="#privacy" className="block p-3 bg-white rounded shadow-sm hover:bg-gray-100 border-l-4 border-transparent hover:border-[#D40511] transition-all">Політика конфіденційності</a>
            <a href="#legal" className="block p-3 bg-white rounded shadow-sm hover:bg-gray-100 border-l-4 border-transparent hover:border-[#D40511] transition-all">Юридичне повідомлення</a>
        </aside>

        {/* Text Content */}
        <div className="w-full md:w-3/4 bg-white p-8 rounded shadow-lg">
            
            <section id="fraud" className="mb-12 border-b pb-8">
                <h1 className="text-3xl font-black mb-6 text-gray-900">Боротьба з шахрайством</h1>
                <p className="mb-4">Компанія DHL докладає значних зусиль, щоб захистити своїх клієнтів від шахрайства. Якщо ви отримали підозріле повідомлення про доставку, будь ласка, зверніть увагу на наступне:</p>
                <ul className="list-disc pl-5 space-y-2 mb-4">
                    <li>Офіційні листи DHL завжди відправляються з доменів @dhl.com, @dpdhl.com або @dhl.de.</li>
                    <li>Ми ніколи не просимо надсилати паролі або конфіденційні дані через електронну пошту.</li>
                    <li>Якщо ви сумніваєтесь у статусі вантажу, перевіряйте його тільки на офіційному сайті.</li>
                </ul>
                <div className="bg-red-50 border-l-4 border-[#D40511] p-4 text-sm">
                    <strong>Увага:</strong> Шахраї часто використовують графіку та логотипи DHL для створення підроблених листів (фішинг).
                </div>
            </section>

            <section id="terms" className="mb-12 border-b pb-8">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">Умови використання</h2>
                <p className="mb-4 text-sm text-gray-600">Останнє оновлення: 15 грудня 2025</p>
                <p className="mb-4">Використовуючи цей веб-сайт, ви погоджуєтесь з умовами, викладеними нижче. DHL залишає за собою право змінювати ці умови в будь-який час без попереднього повідомлення.</p>
                <p className="mb-4">Всі послуги з доставки регулюються "Генеральними умовами перевезення та митного оформлення", які доступні в офісах компанії.</p>
            </section>

            <section id="privacy" className="mb-12 border-b pb-8">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">Політика конфіденційності</h2>
                <p className="mb-4">Ми серйозно ставимося до захисту ваших персональних даних. Обробка даних здійснюється відповідно до Регламенту (GDPR) та законодавства України.</p>
                <p className="mb-4">Ми збираємо таку інформацію:</p>
                <ul className="list-disc pl-5 space-y-2 mb-4 text-sm">
                    <li>Контактні дані (ім'я, адреса, телефон) для виконання доставки.</li>
                    <li>Платіжні дані для обробки митних платежів (через захищені шлюзи).</li>
                    <li>Технічні дані (IP-адреса, файли cookie) для покращення роботи сайту.</li>
                </ul>
            </section>

            <section id="legal">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">Юридичне повідомлення</h2>
                <p className="text-sm text-gray-500">
                    Deutsche Post AG<br/>
                    Charles-de-Gaulle-Straße 20<br/>
                    53113 Bonn<br/>
                    Germany
                    Тел. +49 (0) 228-18 20<br/>
                </p>
                <p className="mt-4 text-sm">
                    DHL Express Україна<br/>
                    вул. Лугова 9<br/>
                    04074, Київ
                </p>
            </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 py-8 border-t border-gray-200 text-center text-xs text-gray-400">
        2025 © Deutsche Post AG - All rights reserved
      </footer>
    </div>
  );
}