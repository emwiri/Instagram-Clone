import React, { useContext } from 'react';
import { AppContext } from '../../App';

export default function MyCards() {
  const { data, SetData,deleteCard,selectedItem,SetSelectedItem } = useContext(AppContext);



  return (
    <div className="bg-gray-100 p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">کارت‌های من 👇</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-right">
        {data.map((item, index) => (
          <div
            key={index}
                className="bg-white shadow-lg rounded-xl p-4 border border-gray-200 transition-all hover:scale-105 hover:shadow-xl relative"
                onClick={()=>SetSelectedItem(item)}
          >
            <button
              onClick={() => deleteCard(index)}
              className="absolute top-9 left-8 text-4xl text-gray-400 hover:text-red-500 "
              title="حذف کارت"
            >
              &times;
            </button>

            <p className="text-gray-700 font-semibold">
              شماره کارت: <span className="text-blue-600">{item.cardNumber}</span>
            </p>
            <p className="text-gray-700 font-semibold mt-2">
              نام و نام خانوادگی: <span className="text-blue-600">{item.name}</span>
            </p>
            <p className="text-gray-700 font-semibold mt-2">
              موجودی: <span className="text-green-600">{item.balance} تومان</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
