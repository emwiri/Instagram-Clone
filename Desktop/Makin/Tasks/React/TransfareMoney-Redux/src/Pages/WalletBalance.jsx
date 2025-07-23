import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addNewData } from '../Redux/signSlice';


export default function WalletBalance() {
  const data = useSelector(state => state.sign.data);
  const latestData = data.length > 0 ? data[data.length - 1] : null;
  const dispatch = useDispatch()

  const name = latestData?.name || "";
  const cartNumber = latestData?.cartNumber || "";
  const balance = latestData?.walletBalance || "";

  const [moneyDestony, SetMoneyDestony] = useState("");
  const [numberDestony, SetNumberDestony] = useState("");
  const [newData, SetNewData] = useState([]);

  function clickHandler(e) {
    e.preventDefault();

    const newBalance = parseFloat(balance) - parseFloat(moneyDestony);

    if (moneyDestony && numberDestony) {
      const newArry = {
        name,
        cartNumber,
        balance: parseFloat(balance),
        moneyDes: parseFloat(moneyDestony),
        numberDestony,
        newBalance: newBalance
      };

      dispatch(addNewData(newArry));
      // console.log("تراکنش جدید:", newArry);
      SetNewData(prev => [...prev, newArry]);
      SetNumberDestony("")
      SetMoneyDestony("")
    }
  }

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <form className="border border-amber-500 p-6 rounded-lg flex flex-col gap-5 w-[370px]">
        {/* Card Number */}
        <div className='flex justify-between items-center gap-5'>
          <p>Cart Number :</p>
          <p className='border p-2 w-49 rounded-xl'>{cartNumber || 'No Cart Number'}</p>
        </div>

        {/* Name */}
        <div className='flex justify-between items-center gap-5'>
          <p>Name :</p>
          <p className='border p-2 w-49 rounded-xl'>{name || 'No Name'}</p>
        </div>

        {/* Balance */}
        <div className='flex justify-between items-center gap-5'>
          <p>Balance :</p>
          <p className='border p-2 w-49 rounded-xl'>{balance || 'No Balance'}</p>
        </div>

        {/* Dest Card Number */}
        <div className="flex items-center gap-4">
          <label className="w-32">Destiny:</label>
          <input
            type="text"
            value={numberDestony}
            onChange={(e) => SetNumberDestony(e.target.value)}
            className="flex-1 border border-gray-400 px-2 py-1 rounded"
          />
        </div>

        {/*Money */}
        <div className="flex items-center gap-4">
          <label className="w-32">How much:</label>
          <input
            type="text"
            value={moneyDestony}
            onChange={(e) => SetMoneyDestony(e.target.value)}
            className="flex-1 border border-gray-400 px-2 py-1 rounded"
          />
        </div>

        {/* Send Button */}
        <div className="flex justify-center">
          <button
            className="bg-amber-400 text-white font-semibold p-4 w-25 py-1 rounded-xl hover:bg-amber-500 transition"
            onClick={clickHandler}
          >
            Send
          </button>
        </div>
      </form>

    
    </div>
  );
}
