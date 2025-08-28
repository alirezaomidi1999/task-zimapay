"use client";
import React, { useState } from "react";
import ActiveCurrency from "./ToggleCurrency";
import SearchBoxCurrency from "./SearchBoxCurrency";
import CurrencyPricesTable from "./CurrencyPricesTable";

export interface Currency {
  iso_code: string;
  name: string;
  flag: string;
  buy_price?: string | number;
  sell_price?: string | number;
  change_percent?: string | number;
  date?: string;
}

interface ClientCurrencyPriceProps {
  data: Currency[];
}

const ClientCurrencyPrice: React.FC<ClientCurrencyPriceProps> = ({ data }) => {
  const [filteredPrices, setFilteredPrices] = useState<Currency[]>(data);

  const onFilter = (query: string) => {
    if (!query.trim()) {
      setFilteredPrices(data);
      return;
    }

    const result = data.filter((currency) =>
      currency.name.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredPrices(result);
  };

  return (
    <>
      <h6 className="font-semibold text-secondary-black pt-4 pb-4">نرخ ارز</h6>
      <div className="bg-white w-full h-full mb-7 shadow-sm rounded-2xl px-6">
        <div className="flex justify-between pt-6">
          <ActiveCurrency data={filteredPrices} />
          <SearchBoxCurrency onFilter={onFilter} />
        </div>
        <CurrencyPricesTable data={filteredPrices} />
      </div>
    </>
  );
};

export default ClientCurrencyPrice;
