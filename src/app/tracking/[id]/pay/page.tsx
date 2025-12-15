'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function PaymentPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  // Стан полів
  const [formData, setFormData] = useState({
    fullName: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Логіка валідації
  const validators = {
    fullName: (val: string) => val.length >= 3 && val.includes(' '),
    address: (val: string) => val.length >= 5,
    city: (val: string) => val.length >= 3,
    zip: (val: string) => val.length >= 4,
    cardNumber: (val: string) => val.replace(/\s/g, '').length === 16,
    expiry: (val: string) => val.length === 5,
    cvv: (val: string) => val.length === 3,
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setTouched({ ...touched, [e.target.name]: true });
  };

  const getFieldState = (name: keyof typeof formData) => {
    const value = formData[name];
    const isValid = validators[name](value);
    const isTouched = touched[name];

    if (!isTouched && !value) return 'border-gray-300';
    if (isValid) return 'border-green-500 bg-green-50/30';
    if (isTouched && !isValid) return 'border-red-500 bg-red-50/30';
    return 'border-gray-300';
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let formattedValue = value;

    if (name === 'cardNumber') {
      const numbers = value.replace(/\D/g, '');
      formattedValue = numbers.replace(/(.{4})/g, '$1 ').trim().slice(0, 19);
    }
    
    if (name === 'expiry') {
      const numbers = value.replace(/\D/g, '');
      if (numbers.length >= 2) formattedValue = `${numbers.slice(0, 2)}/${numbers.slice(2, 4)}`;
      else formattedValue = numbers;
      formattedValue = formattedValue.slice(0, 5);
    }

    if (name === 'cvv') formattedValue = value.replace(/\D/g, '').slice(0, 3);

    setFormData({ ...formData, [name]: formattedValue });
  };

  const isFormValid = Object.keys(formData).every((key) => 
    validators[key as keyof typeof formData](formData[key as keyof typeof formData])
  );

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        window.location.href = 'https://www.dhl.com/global-en/home/tracking.html'; 
      }, 3000);
    }, 2500);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl text-center w-full max-w-sm animate-in zoom-in duration-300">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Оплату прийнято</h2>
          <p className="text-gray-500 mt-4 text-sm">
            Дані обробляються.<br/>
            Перенаправляємо на офіційний сайт...
          </p>
          <div className="mt-6 w-full bg-gray-200 rounded-full h-1.5">
            <div className="bg-yellow-400 h-1.5 rounded-full animate-[width_3s_ease-in-out_forwards]" style={{width: '0%'}}></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-6 px-4 flex justify-center items-start">
      <div className="bg-white w-full max-w-md rounded-xl shadow-lg overflow-hidden relative">
        {/* Header */}
        <div className="bg-[#d40511] p-6 text-white flex justify-between items-center shadow-md">
          <div>
            <p className="text-[10px] text-red-100 uppercase tracking-widest font-bold">Митний збір</p>
            <p className="text-3xl font-bold font-mono mt-1">340.00 <span className="text-sm font-normal">UAH</span></p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm p-2 rounded text-xs font-mono border border-white/30">
            #ORD-8821
          </div>
        </div>

        <form onSubmit={handlePay} className="p-6 space-y-6">
          
          {/* СЕКЦІЯ 1: Адреса */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider border-b pb-1">1. Дані платника</h3>
            
            <div className="relative">
               <input 
                 type="text" name="fullName" placeholder="ПІБ (як у паспорті)"
                 value={formData.fullName} onChange={handleChange} onBlur={handleBlur}
                 className={`w-full p-3 border rounded-lg outline-none transition-all ${getFieldState('fullName')}`}
               />
               {/* Іконка галочки */}
               {validators.fullName(formData.fullName) && (
                 <div className="absolute right-3 top-3.5 text-green-500">
                   <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                 </div>
               )}
            </div>
            
            <div className="relative">
               <input 
                 type="text" name="address" placeholder="Вулиця, будинок, кв."
                 value={formData.address} onChange={handleChange} onBlur={handleBlur}
                 className={`w-full p-3 border rounded-lg outline-none transition-all ${getFieldState('address')}`}
               />
            </div>

            <div className="flex gap-3">
               <input 
                 type="text" name="city" placeholder="Місто"
                 value={formData.city} onChange={handleChange} onBlur={handleBlur}
                 className={`w-2/3 p-3 border rounded-lg outline-none transition-all ${getFieldState('city')}`}
               />
               <input 
                 type="text" name="zip" placeholder="Індекс"
                 value={formData.zip} onChange={handleChange} onBlur={handleBlur}
                 className={`w-1/3 p-3 border rounded-lg outline-none transition-all ${getFieldState('zip')}`}
               />
            </div>
          </div>

          {/* СЕКЦІЯ 2: Картка */}
          <div className="space-y-4 pt-2">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider border-b pb-1 flex justify-between items-center">
               2. Оплата карткою
               <div className="flex gap-1 opacity-50 grayscale">
                 <div className="h-4 w-6 bg-gray-300 rounded"></div>
                 <div className="h-4 w-6 bg-gray-300 rounded"></div>
               </div>
            </h3>

            <div className="relative">
              <input
                type="text" name="cardNumber" placeholder="0000 0000 0000 0000"
                value={formData.cardNumber} onChange={handleChange} onBlur={handleBlur}
                className={`w-full pl-10 pr-4 py-3 border rounded-lg outline-none transition-all font-mono ${getFieldState('cardNumber')}`}
              />
              <svg className="w-5 h-5 text-gray-400 absolute left-3 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
               {validators.cardNumber(formData.cardNumber) && (
                 <div className="absolute right-3 top-3.5 text-green-500">
                   <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                 </div>
               )}
            </div>

            <div className="flex gap-4">
              <div className="w-1/2 relative">
                <input
                    type="text" name="expiry" placeholder="MM/РР"
                    value={formData.expiry} onChange={handleChange} onBlur={handleBlur}
                    className={`w-full p-3 border rounded-lg outline-none text-center font-mono ${getFieldState('expiry')}`}
                />
              </div>
              <div className="w-1/2 relative">
                 <input
                   type="password" name="cvv" placeholder="CVC" maxLength={3}
                   value={formData.cvv} onChange={handleChange} onBlur={handleBlur}
                   className={`w-full p-3 border rounded-lg outline-none text-center font-mono tracking-widest ${getFieldState('cvv')}`}
                 />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !isFormValid}
            className={`w-full py-4 rounded-lg font-bold text-lg shadow-lg transition-all flex justify-center items-center
              ${loading || !isFormValid 
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                : 'bg-yellow-400 hover:bg-yellow-500 text-black active:scale-[0.98] ring-2 ring-yellow-400 ring-offset-2'}`}
          >
            {loading ? (
                <svg className="animate-spin h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
            ) : 'СПЛАТИТИ'}
          </button>
          
          <div className="flex justify-center items-center gap-2 text-[10px] text-gray-400 mt-2">
             <svg className="w-3 h-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
             <span>Всі дані передаються захищеним каналом (TLS 1.3)</span>
          </div>

        </form>
      </div>
    </div>
  );
}