"use client";
import React, { useState } from "react";
import icons from "@/app/shared/components/icons";
const SearchBoxCurrency = ({ onFilter }) => {
  const [input, setInputValue] = useState("");
  const changeHandler = (e) => {
    const value = e.target.value;
    setInputValue(value);
    onFilter(value); 
  };
  return (
    <div className="flex items-center gap-2 bg-gray4 w-80 h-12 px-2 rounded-xl">
      <icons.Search />
      <input
        className="placeholder:text-gray3 bg-transparent outline-none w-full"
        type="search"
        placeholder="جست و جو"
        value={input}
        onChange={changeHandler}
      />
    </div>
  );
};

export default SearchBoxCurrency;
