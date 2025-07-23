import React, { useState, useEffect } from 'react';

import { sendData } from '../Redux/signSlice';
import { useDispatch } from 'react-redux';

export default function Sign() {
  const [cartNumber, SetCartNumber] = useState("");
  const [name, SetName] = useState("");
  const [monthate, SetmonthDate] = useState("");
  const [balance, SetBalance] = useState("");
  const [yeardate, Setyeardate] = useState('');
  
  const dispatch = useDispatch()


  function clickHandler(event) {
    event.preventDefault();
    if (name.trim() &&cartNumber.trim() &&monthate.trim() &&yeardate.trim() &&balance.trim()) {
      const newData = {
        name,
        cartNumber,
        date: yeardate + '/' + monthate,
        walletBalance: balance,
      };
      dispatch(sendData(newData))
      console.log('ارسال شد به ریداکس:', newData);
      
      SetName("");
      SetCartNumber("");
      SetmonthDate("");
      Setyeardate("");
      SetBalance("");
    } else {
      alert("Please complete all fields!");
    }
  }

  return (
    <div className="flex items-center justify-center ">
      <form className="border border-amber-500 p-6 rounded-lg flex flex-col gap-5 w-[370px]">
        {/* Card Number */}
        <div className="flex items-center gap-4">
          <label className="w-32 ">Card Number:</label>
          <input
            type="text"
            value={cartNumber}
            onChange={(e) => SetCartNumber(e.target.value)}
            className="flex-1 border border-gray-400 px-2 py-1 rounded"
          />
        </div>

        {/* Name */}
        <div className="flex items-center gap-4">
          <label className="w-32">Your Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => SetName(e.target.value)}
            className="flex-1 border border-gray-400 px-2 py-1 rounded"
          />
        </div>

        {/* Date */}
        <div className="flex items-center gap-4">
          <label className="w-32">Date:</label>
          <div className="flex gap-2 flex-1">
            <input
              type="text"
              placeholder="Y"
              value={yeardate}
              onChange={(e) => Setyeardate(e.target.value)}
              className="border border-gray-400 px-2 py-1 rounded w-1/2"
            />
            <input
              type="text"
              placeholder="M"
              value={monthate}
              onChange={(e) => SetmonthDate(e.target.value)}
              className="border border-gray-400 px-2 py-1 rounded w-1/2"
            />
          </div>
        </div>

        {/* Wallet Balance */}
        <div className="flex items-center gap-4">
          <label className="w-32">Balance:</label>
          <input
            type="text"
            value={balance}
            onChange={(e) => SetBalance(e.target.value)}
            className="flex-1 border border-gray-400 px-2 py-1 rounded"
          />
        </div>

        {/* Button */}
        <div className="flex justify-center">
          <button
            className="bg-amber-400 text-white font-semibold p-4 w-25 py-1 rounded-xl hover:bg-amber-500 transition"
            onClick={clickHandler}
          >
            Add
          </button>
        </div>
      </form>
    </div>
  );
}
