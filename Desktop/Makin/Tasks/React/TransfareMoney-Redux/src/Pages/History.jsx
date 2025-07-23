import React from 'react'
import { useSelector } from 'react-redux'

export default function History() {
  const items = useSelector(state => state.sign.data)
  function mmdhand() {
    console.log(items)
    
  }
  return (
    <div className='flex items-center justify-center'>
       <div className="mt-8 w-[370px]">
          <h2 className="font-bold text-lg mb-2">Transaction History:</h2>
          {items.map((item, index) => (
            <div key={index} className="border mt-2 p-3 rounded shadow-sm bg-white">
              <p>To cart: {item.numberDestony}</p>
              <p>Cost: {item.moneyDes}</p>
              <p>Cost Right Now: {item.newBalance}</p>
              <span>&times;</span>
            </div>
          ))}
        </div>
      {/* <button onClick={mmdhand}>addd</button> */}
    </div>
  )
}
