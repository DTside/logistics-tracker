'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams, useSearchParams } from 'next/navigation';

// Типи даних
type Status = 'sent' | 'transit' | 'customs' | 'delivered';

interface ShipmentData {
  id: string;
  status: Status;
  sender: string;
  origin: string;
  destination: string;
  weight: string;
  service: string;
  pieces: number;
  history: { date: string; event: string; location: string }[];
  requiresPayment: boolean;
  feeAmount?: number;
  currency?: string;
}

// Імітація бази даних (Mock Data) - Українською
const MOCK_DB: Record<string, ShipmentData> = {
  'AA123456789BB': {
    id: 'AA123456789BB',
    status: 'customs',
    sender: 'Zalando SE',
    origin: 'Berlin, DE',
    destination: 'Kyiv, UA',
    weight: '2.45 kg',
    service: 'Express Worldwide',
    pieces: 1,
    requiresPayment: true, 
    feeAmount: 340,
    currency: 'UAH',
    history: [
      { date: '15.12.2025 10:05', event: 'Нараховано митний платіж', location: 'Київська митниця' },
      { date: '15.12.2025 10:00', event: 'Прибуло на митницю', location: 'Київ' },
      { date: '14.12.2025 18:30', event: 'Покинуло сортувальний центр', location: 'Варшава' },
      { date: '12.12.2025 09:00', event: 'Вантаж прийнято у відправника', location: 'Берлін' },
    ],
  },
};

export default function TrackingPage() {
  const params = useParams();
  const id = params.id as string;
  const [data, setData] = useState<ShipmentData | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  
  const router = useRouter();
  const searchParams = useSearchParams();
  const isPaid = searchParams.get('paid') === 'true';

  useEffect(() => {
    const timer = setTimeout(() => {
      const result = MOCK_DB[id] || MOCK_DB['AA123456789BB'];
      setData(result);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [id]);

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <div className="w-8 h-8 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-gray-500 text-sm">Пошук відправлення...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-between">
      <div className="p-4 pb-20">
        <div className="max-w-lg mx-auto bg-white rounded-xl shadow-lg overflow-hidden mb-6">
          
          {/* Хедер статусу */}
          <div className={`p-6 border-b ${data?.requiresPayment && !isPaid ? 'bg-red-50 border-red-100' : 'bg-green-50'}`}>
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Трек-номер</p>
                <h1 className="text-2xl font-black text-gray-800 tracking-wide font-mono">{id}</h1>
              </div>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${data?.requiresPayment && !isPaid ? 'bg-red-100 text-red-600' : 'bg-green-100'}`}>
                 {data?.requiresPayment && !isPaid ? (
                   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                     <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                   </svg>
                 ) : (
                   <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                 )}
              </div>
            </div>

            <div className="mt-6">
              <h2 className={`text-lg font-bold ${data?.requiresPayment && !isPaid ? 'text-red-700' : 'text-green-700'}`}>
                  {data?.requiresPayment && !isPaid ? 'Очікує сплати мита' : 'В дорозі / Сплачено'}
              </h2>
              {data?.requiresPayment && !isPaid && (
                 <p className="text-sm text-red-600/80 mt-1 leading-snug">
                   Вантаж затримано на митниці. Потрібна сплата митного збору для відновлення доставки.
                 </p>
              )}
               {isPaid && (
                <p className="text-sm text-green-700 mt-1 leading-snug">
                    Митне оформлення завершено. Очікуйте оновлення статусу.
                </p>
            )}
            </div>
          </div>

          {/* СПОЙЛЕР: Деталі відправлення */}
          <div className="border-b border-gray-100">
             <button 
                onClick={() => setIsDetailsOpen(!isDetailsOpen)}
                className="w-full flex justify-between items-center p-4 bg-gray-50 hover:bg-gray-100 transition-colors text-left"
             >
                <span className="font-bold text-gray-700 text-sm">Деталі відправлення</span>
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" 
                  className={`w-4 h-4 text-gray-500 transition-transform ${isDetailsOpen ? 'rotate-180' : ''}`}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
             </button>
             
             {isDetailsOpen && data && (
                <div className="p-4 bg-white grid grid-cols-2 gap-4 text-sm animate-in fade-in slide-in-from-top-2">
                   <div>
                      <p className="text-xs text-gray-400">Відправник</p>
                      <p className="font-medium text-gray-800">{data.sender}</p>
                   </div>
                   <div>
                      <p className="text-xs text-gray-400">Місць</p>
                      <p className="font-medium text-gray-800">{data.pieces}</p>
                   </div>
                   <div>
                      <p className="text-xs text-gray-400">Звідки</p>
                      <p className="font-medium text-gray-800">{data.origin}</p>
                   </div>
                   <div>
                      <p className="text-xs text-gray-400">Куди</p>
                      <p className="font-medium text-gray-800">{data.destination}</p>
                   </div>
                   <div>
                      <p className="text-xs text-gray-400">Вага</p>
                      <p className="font-medium text-gray-800">{data.weight}</p>
                   </div>
                   <div>
                      <p className="text-xs text-gray-400">Сервіс</p>
                      <p className="font-medium text-gray-800">{data.service}</p>
                   </div>
                </div>
             )}
          </div>

          {/* Таймлайн */}
          <div className="p-6 bg-white">
            <h3 className="text-gray-400 uppercase text-xs font-bold tracking-wider mb-6">Історія подій</h3>
            <div className="border-l-2 border-gray-100 ml-2 space-y-8 pb-2">
              {data?.history.map((item, index) => (
                <div key={index} className="relative pl-8 group">
                  <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-4 border-white shadow-sm transition-colors
                      ${index === 0 && data.requiresPayment && !isPaid ? 'bg-red-500 ring-2 ring-red-100' : 'bg-gray-300 group-hover:bg-yellow-400'}
                      ${isPaid && index === 0 ? '!bg-green-500' : ''}
                  `}>
                  </div>
                  
                  <div className="flex flex-col">
                    <span className={`text-sm font-bold ${index === 0 ? 'text-gray-900' : 'text-gray-500'}`}>{item.event}</span>
                    <span className="text-xs text-gray-400">{item.location}</span>
                    <span className="text-[10px] text-gray-300 mt-1 font-mono">{item.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Блок оплати */}
          {data?.requiresPayment && (
            <div className="p-6 bg-gray-50 border-t border-gray-200 sticky bottom-0 z-10 safe-area-pb shadow-[0_-5px_15px_rgba(0,0,0,0.05)]">
              {isPaid ? (
                 <div className="bg-green-100 border border-green-200 rounded-lg p-4 flex items-center gap-3 animate-pulse">
                    <div className="bg-green-500 rounded-full p-1 flex-shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-4 h-4 text-white">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-green-800 text-sm">Мито сплачено</h4>
                      <p className="text-xs text-green-700 leading-tight">Платіж оброблено. Вантаж буде випущено митницею протягом 24 годин.</p>
                    </div>
                 </div>
              ) : (
                 <>
                  <div className="flex justify-between items-center mb-4">
                      <span className="text-gray-600 font-medium">До сплати:</span>
                      <span className="text-2xl font-bold text-gray-900">{data.feeAmount} <span className="text-lg text-gray-500 font-normal">{data.currency}</span></span>
                  </div>
                  
                  <button 
                    onClick={() => router.push(`/tracking/${id}/pay`)} 
                    className="w-full bg-yellow-400 hover:bg-yellow-500 active:bg-yellow-600 text-black font-bold py-4 rounded-lg shadow-md transition-all flex justify-center items-center gap-2"
                  >
                    <span>Сплатити мито</span>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </button>
                  
                  <div className="flex justify-center items-center gap-2 mt-3 opacity-50">
                     <svg className="h-4 w-auto grayscale" viewBox="0 0 38 24" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mastercard"><path d="M22.5 12c0-3.314-1.724-6.26-4.385-8.086C20.158 2.21 22.784 1 25.667 1 31.93 1 37 6.07 37 12.333S31.93 23.667 25.667 23.667c-2.883 0-5.51-1.21-7.552-3.153C20.776 18.71 22.5 15.564 22.5 12z" fill="#EB001B"></path><path d="M15.5 12c0 3.564 1.724 6.71 4.385 8.514C17.842 22.457 15.216 23.667 12.333 23.667 6.07 23.667 1 18.597 1 12.333S6.07 1 12.333 1c2.883 0 5.51 1.21 7.552 3.153C17.224 5.99 15.5 9.136 15.5 12z" fill="#F79E1B"></path></svg>
                     <svg className="h-4 w-auto grayscale" viewBox="0 0 38 24" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Visa"><path d="M14.774 3.395L9.623 15.68H7.136L11.332 3.395h3.442zm6.65 0l-3.23 15.68h-2.38l3.23-15.68h2.38zm7.15 0l-1.928 9.383-0.817-4.22c-0.142-0.492-0.485-0.817-0.906-1.03l-3.328-1.734c0.07 0.312 0.81 1.637 0.81 1.637l2.455 9.15h2.52l3.75-9.186h-2.556zM6.023 10.38c0.198-0.543 1.543-2.618 1.543-2.618C7.16 7.425 5.55 7.487 4.904 7.514L4.25 10.597c0.852 0.17 2.373 0.443 2.373 0.443s-0.092 0.288-0.17 0.61c-0.298 1.433-2.28 5.16-2.905 6.64H1L3.924 3.395h4.155c0.686 0 1.956 0.04 2.454 1.22 0.015 0.035 0.36 1.673 0.495 2.193l0.42 1.986c0.04 0.197 0.086 0.384 0.126 0.548 0.142 0.54 0.264 0.94 0.264 0.94l0.148 0.53s-1.897-0.347-1.96-0.347c-0.05 0-0.084 0.01-0.113 0.036L6.023 10.38z" fill="#1434CB"></path></svg>
                     <span className="text-[10px] text-gray-400 ml-1">SSL Secured</span>
                  </div>
                 </>
              )}
            </div>
          )}
        </div>

        {/* ФУТЕР (Українською) */}
        <footer className="max-w-lg mx-auto text-center space-y-4 pt-4">
           <div className="flex justify-center gap-4 text-xs text-gray-500 font-medium">
              <a href="#" className="hover:underline">Політика конфіденційності</a>
              <span>•</span>
              <a href="#" className="hover:underline">Умови використання</a>
              <span>•</span>
              <a href="#" className="hover:underline">Допомога</a>
           </div>
           <div className="text-[10px] text-gray-400">
              © 2025 Logistics Service. All rights reserved.<br/>
              Deutsche Post DHL Group
           </div>
        </footer>

      </div>
    </div>
  );
}