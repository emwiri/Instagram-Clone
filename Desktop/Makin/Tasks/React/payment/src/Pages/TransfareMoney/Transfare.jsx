import React, { useContext, useState } from "react";
import moment from "moment-jalaali";
import { AppContext } from "../../App";
import InputValue from "../AddCart/InputValue";
import { toast } from "react-toastify";

function Transfare() {
  const { selectedItem,SetSelectedItem,newestData, SetNewesData,data,SetData,history, SetHistory } = useContext(AppContext);
  const [destonyNumber, SetDestonyMumber] = useState("");
  const [balanceNumber, SetBalanceNumber] = useState("");
  //   console.log(selectedItem)
  function clickAddingNew() {
    if (!selectedItem.cardNumber) {
      return toast.error(
        "ابتدا کارت مبدا را انتخاب کنید "
      );
    }
    if (!destonyNumber || !balanceNumber ) {
      return toast.error("تمام فیلد هارو کامل کنید");
    }
    if (destonyNumber.length !== 16) {
      return toast.error("شماره کارت مقصد باید ۱۶ رقمی باشد.");
    }
    const transfareMoneyCount = Number.parseFloat(balanceNumber);
    let newBalance = Number.parseFloat(selectedItem.balance);
    
    if (newBalance < transfareMoneyCount) {
      return toast.error("موجودی کافی نیست ! ");
    }
    
    const newData = {
      ...selectedItem,
      balance: Number((newBalance - transfareMoneyCount)),
      destonyNumber: destonyNumber,
      transfareMoney: balanceNumber,
    };
    
    SetSelectedItem(newData);
    
    SetData((prevData) =>
      prevData.map((item) =>
        item.cardNumber === selectedItem.cardNumber ? newData : item
  )
);

const jalali = moment().format("jYYYY/jMM/jDD HH:mm:ss");
 const newHistoryItem = {
  id: Date.now(),
  name: selectedItem.name,
  cardNumber: selectedItem.cardNumber,
  destonyNumber: destonyNumber,
  transfareMoney: transfareMoneyCount,
  waaletNow: newData.balance,
  fistBudget:selectedItem.balance,
  date: jalali, 
};


  SetHistory(prev => [...prev, newHistoryItem]);
  toast.success("با موفقیت واریز شد");
  SetDestonyMumber("");
  SetBalanceNumber("");
}



  return (
    <>
      {selectedItem ? (
        <div className="flex items-center justify-center mt-5 transition-all ">
          <div className="w-full max-w-md p-6 bg-white rounded-2xl shadow-2xl space-y-6">
            <div className="bg-blue-100 p-4 rounded-xl text-center">
              <p className="text-blue-600 font-semibold">درگاه کارت به کارت</p>
            </div>

            <div className="space-y-4">
              <InputValue
                label="شماره کارت مبدا"
                type="number"
                id="cardNumber"
                // placeholder="**** **** **** ****"
                pattern="^\d{16}$"
                value={selectedItem.cardNumber}
                disabled={true}
              />
              <InputValue
                label="نام و نام خوانوادگی مبدا"
                type="text"
                id="fullName"
                placeholder="نام کامل"
                pattern=""
                value={selectedItem.name}
                disabled={true}
              />
              <InputValue
                label="شماره کارت مقصد"
                type="number"
                id="DestonyNumber"
                placeholder="**** **** **** ****"
                pattern="^\d{16}$"
                disabled={false}
                value={destonyNumber||""}
                onChange={(e)=>SetDestonyMumber(e.target.value)}
              />
              <InputValue
                label="موجودی"
                type="number"
                id="amount"
                placeholder="به تومان"
                pattern=""
                value={selectedItem.balance}
                 disabled={true}
              />
              <InputValue
                label="مبلغ انتقال"
                type="number"
                id="amount"
                placeholder="به تومان"
                pattern=""
                disabled={false}
                value={balanceNumber||""}
                onChange={(e)=>SetBalanceNumber(e.target.value)}

              />
            </div>

            <div className="flex justify-center">
              <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-xl transition-all "
              onClick={clickAddingNew}>
                ثبت کارت
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center mt-5">
          <p className="text-red-400 text-2xl bold">No cards selected Yet!!</p>
        </div>
      )}
    </>
  );
}

export default Transfare;
