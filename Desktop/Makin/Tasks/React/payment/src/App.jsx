import React, { createContext, useContext, useState } from "react";
import { Route, Routes } from "react-router";
import AddCart from "./Pages/AddCart/AddCart";
import Navbar from "./Pages/Navbar/Navbar";
import MyCards from "./Pages/MyCards/MyCards";
import Transfare from "./Pages/TransfareMoney/Transfare";
import History from "./Pages/HistorySection/History";
import { ToastContainer } from "react-toastify";
export const AppContext = createContext("");

export default function App() {
  const deleteCard = (deleteItem) => {
    const newData = data.filter((_, index) => index !== deleteItem);
    SetData(newData);
  };
  const [data, SetData] = useState([]);
  const [selectedItem, SetSelectedItem] = useState([]);
  const [newestData, SetNewesData] = useState([]);
  const [history, SetHistory] = useState([]);


 

  return (
    <AppContext.Provider
      value={{ data, SetData, deleteCard, selectedItem, SetSelectedItem,newestData, SetNewesData,history, SetHistory }}
    >
      <Navbar />
      <MyCards />
      <Routes>
        <Route path="/" element={<AddCart />} />
        <Route path="/transferMoney" element={<Transfare />} />
        <Route path="/history" element={<History />} />
      </Routes>
      <ToastContainer/>
    </AppContext.Provider>
  );
}
