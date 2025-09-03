import React, { useContext, useState,useEffect } from "react";
import InputValue from "./InputValue";
import { AppContext } from "../../App";
import { toast } from "react-toastify";

function AddCart() {
  const { data, SetData } = useContext(AppContext);
  const [cardNumber, SetCardNumber] = useState("");
  const [name, SetName] = useState("");
  const [ccv2, SetCcv2] = useState("");
  const [balance, SetBalance] = useState("");
  const [banke, setBank] = useState();
  
  useEffect(() => {
  const bin = cardNumber.slice(0, 4);
  const bankNames = {
    "6037": "بانک ملی",
    "5892": "بانک سپه",
    "6362": "بانک آینده",
    "6104": "بانک ملت",
    "5859": "بانک تجارت",
    "6221": "بانک پارسیان",
    "6219": "بانک سامان",
    "6280": "بانک مسکن",
    "5041": "بانک رسالت",
  };

  const bankName = bankNames[bin] || ""; 
  setBank(bankName);
}, [cardNumber]);
  

  function clickHandler() {
    if (!cardNumber || !name || !ccv2 || !balance) {
      return toast.error("تمام فیلد هارو کامل کنید");
    };
    if (cardNumber.length !== 16) {
    return toast.error("شماره کارت  باید ۱۶ رقمی باشد.");
  }
    const newData = {
      cardNumber: cardNumber,
      name: name,
      ccv2: ccv2,
      balance:balance
    }
    SetData(p => [...p, newData]);
  
    SetCardNumber("")
    SetName("")
    SetCcv2("")
    SetBalance("")
    // console.log(data)
  }
  
  return (
    <div className="flex items-center justify-center mt-5 transition-all ">
      <div className="w-full max-w-md p-6 bg-white rounded-2xl shadow-2xl space-y-6">
        <div className="bg-blue-100 p-4 rounded-xl text-end">
          <p className="text-blue-600 font-semibold">
            اطلاعات کارت خود را وارد کنید
          </p>
        </div>

        <div className="space-y-4">
          <InputValue
            label="شماره کارت"
            type="number"
            id="cardNumber"
            placeholder="**** **** **** ****"
            pattern="^\d{16}$"
            value={cardNumber}
            onChange={(e) => SetCardNumber(e.target.value)}
             disabled={false}
          />
          <p className=" text-blue-300 font-bold bg-blue">{banke}</p>
          <InputValue
            label="نام و نام خانوادگی"
            type="text"
            id="fullName"
            placeholder="نام کامل"
            pattern=""
            value={name}
            onChange={(e) => SetName(e.target.value)}
          />
          <InputValue
            label="CCV2"
            type="number"
            id="ccv2"
            placeholder="مثلاً 123"
            pattern=""
            value={ccv2}
            onChange={(e) => SetCcv2(e.target.value)}
             disabled={false}
          />
          <InputValue
            label="موجودی"
            type="number"
            id="amount"
            placeholder="به تومان"
            pattern=""
            value={balance}
            onChange={(e) => SetBalance(e.target.value)}
             disabled={false}
          />
        </div>

        <div className="flex justify-center">
          <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-xl transition-all "
          onClick={clickHandler}>
            ثبت کارت
          </button>
        
        </div>
      </div>
    </div>
  );
}

export default AddCart;
