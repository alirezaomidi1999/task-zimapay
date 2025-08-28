"use client";
import Image from "next/image";
import React, { useState } from "react";
import icons from "@/app/shared/components/icons";
import dynamic from "next/dynamic";
import NodataLogo from "@/assets/NodataLogo.png";
import ModalSkeleton from "@/app/shared/components/modal/ModalSkeleton";
import { Currency } from "./ClientCurrencyPrice";
const Modal = dynamic(() => import("@/app/shared/components/modal/Modal"));
interface CurrencyPriceHistory {
  buy_average_price?: number;
  sell_average_price?: number;
  buy_max_price?: number;
  sell_max_price?: number;
  buy_min_price?: number;
  sell_min_price?: number;
}

interface CurrencyPricesTableProps {
  data: Currency[];
}

const CurrencyPricesTable: React.FC<CurrencyPricesTableProps> = ({ data }) => {
  const [open, setOpen] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [currencyPriceHistory, setCurrencyPriceHistory] =
    useState<CurrencyPriceHistory | null>(null);
  const [selectedCurrency, setSelectedCurrency] = useState<Currency | null>(
    null
  );

  const getCurrentPriceHistory = async (currency: Currency) => {
    setIsLoading(true);
    try {
      const res = await fetch(
        `/api/proxy/currencies/${currency.iso_code}/price-history`,
        {
          credentials: "include",
        }
      );

      if (!res.ok) throw new Error("Failed to fetch");

      const json = await res.json();
      setCurrencyPriceHistory(json.data);
      setSelectedCurrency(currency);
    } catch (error) {
      console.error(error);
      setCurrencyPriceHistory(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {data?.length ? (
        <div className="pt-8 px-2">
          <table className="w-full">
            <thead>
              <tr>
                <td>نوع</td>
                <td>خرید شما (ریال)</td>
                <td>فروش شما (ریال)</td>
                <td>تغییرات (24 ساعت)</td>
                <td>آخرین به روزرسانی</td>
              </tr>
            </thead>
            <tbody>
              {data.map((currency) => (
                <tr className="hover:bg-secondary-blue" key={currency.iso_code}>
                  <td>
                    <div className="flex items-center gap-2">
                      <Image
                        src={currency.flag}
                        width={16}
                        height={10}
                        alt="flag"
                      />
                      <p className="m-0">{currency.name}</p>
                    </div>
                  </td>
                  <td>{currency.buy_price ?? "—"}</td>
                  <td>{currency.sell_price ?? "—"}</td>
                  <td>{currency.change_percent ?? "—"}</td>
                  <td>{currency.date ?? "—"}</td>
                  <td
                    className="cursor-pointer"
                    onClick={() => {
                      getCurrentPriceHistory(currency);
                      setOpen(true);
                    }}
                  >
                    <icons.LeftArrow />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex justify-center items-center w-full h-[calc(100%-72px)]">
          <Image src={NodataLogo} width={140} height={169} alt="nodata-logo" />
        </div>
      )}

      {open && (
        <Modal onClose={() => setOpen(false)}>
          {isLoading ? (
            <ModalSkeleton />
          ) : (
            <>
              <div>{selectedCurrency?.name}</div>
              <table className="w-full">
                <thead>
                  <tr className="text-right">
                    <th></th>
                    <th>خرید شما (ریال)</th>
                    <th>فروش شما (ریال)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>میانگین</td>
                    <td>{currencyPriceHistory?.buy_average_price ?? "—"}</td>
                    <td>{currencyPriceHistory?.sell_average_price ?? "—"}</td>
                  </tr>
                  <tr>
                    <td>بیشترین</td>
                    <td>{currencyPriceHistory?.buy_max_price ?? "—"}</td>
                    <td>{currencyPriceHistory?.sell_max_price ?? "—"}</td>
                  </tr>
                  <tr>
                    <td>کمترین</td>
                    <td>{currencyPriceHistory?.buy_min_price ?? "—"}</td>
                    <td>{currencyPriceHistory?.sell_min_price ?? "—"}</td>
                  </tr>
                </tbody>
              </table>
            </>
          )}
        </Modal>
      )}
    </>
  );
};

export default CurrencyPricesTable;
