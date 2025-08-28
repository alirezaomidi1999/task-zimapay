"use client";
import React, { useState } from "react";

const ActiveCurrency = () => {
  const [activeCurrency, setActiveCurrency] = useState("ارز");

  return (
    <div className="flex justify-between bg-surface w-44.5 p-1 h-9.5 rounded-lg">
      <button
        className={`${
          activeCurrency === "ارز" ? "bg-white text-primary-blue" : "text-gray1"
        } rounded-lg w-full`}
      >
        ارز
      </button>
      <button
        className={`${
          activeCurrency === "رمز ارز" ? "bg-white text-primary-blue" : "text-gray1"
        } rounded-lg w-full`}
      >
        رمز ارز
      </button>
    </div>
  );
};

export default ActiveCurrency;
