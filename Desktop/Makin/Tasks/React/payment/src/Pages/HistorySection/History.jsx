import React, { useContext } from 'react';
import { AppContext } from '../../App';

export default function History() {
  const { history, SetHistory } = useContext(AppContext);

  function deleteHistory(index) {
    let deleing = history.filter((_, i) => i !== index);
    SetHistory(deleing);
  }

  if (!history || history.length === 0) {
    return (
      <div className="flex items-center justify-center mt-10 text-gray-500 text-xl">
        هیچ سابقه تراکنشی موجود نیست.
      </div>
    );
  }

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {history.map((item, index) => (
        <div
          key={index}
          className="bg-white rounded-xl cursor-pointer p-4 border border-gray-200 text-right hover:shadow-xl hover:scale-105 hover:transition-all"
        >
          <div className='flex justify-between'>
            <span
              className='text-2xl text-red-400'
              onClick={() => deleteHistory(index)}
            >
              &times;
            </span>
            <div>
              <p><span className='font-bold text-right'>نام:</span> {item.name}</p>
              <p><span className='font-bold'>شماره کارت مبدا:</span> {item.cardNumber}</p>
              <p><span className='font-bold'>شماره کارت مقصد:</span> {item.destonyNumber}</p>
              <p><span className='font-bold'>مبلغ انتقال:</span> {item.transfareMoney} تومان</p>
              <p><span className='font-bold'>موجودی فعلی کیف پول:</span> {item.waaletNow} تومان</p>
              <p><span className='font-bold'> تاریخ انقال:</span> {item.date}</p>
              <p><span className='font-bold'> کد رهگیری :</span> {item.id}</p>

            </div>
          </div>
        </div>
      ))}
    </div>
  );
}