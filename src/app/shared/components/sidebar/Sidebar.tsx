
import Image from "next/image";
import React from "react";
import Logo from "@/assets/ZimaLogo.png";
import icons from "../icons";
const Sidebar =  async () => {
    await new Promise((r) => setTimeout(r, 1000));

  const sidebarItems = [
    { key: "dashboard", label: "داشبورد", icon: icons.Home },
    { key: "wallet", label: "کیف پول", icon: icons.Wallet },
    { key: "services", label: "سرویس ها", icon: icons.Services },
    { key: "orders", label: "پیگیری سفارش ها", icon: icons.Orders },
    { key: "ticket", label: "تیکت", icon: icons.Ticket },
    { key: "currency", label: "نرخ ارز", icon: icons.Currency },
    { key: "profile", label: "حساب کاربری", icon: icons.Profile },
  ];

  return (
    <div className="bg-white h-full pt-10 w-[265px]">
      <Image className="pr-8" src={Logo} width={166} height={33} alt="logo" />

      <div className="flex flex-col gap-8 pt-16 w-full">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          //   const isActive = active === item.key;

          return (
            <div
              key={item.key}
              className={`w-full flex items-center  ${
                item.key === "currency"
                  ? " py-3 right-0 bg-secondary-blue relative"
                  : ""
              }`}
            >
              <div
                className={` ${
                  item.key === "currency"
                    ? "absolute right-0 content-['']  border-r-10 border-primary-blue border-bl- border-lt-2 border-b-transparent border-lb-2 h-0 w-0"
                    : ""
                }`}
              ></div>
              <div className="flex gap-4 cursor-pointer  pr-8 ">
                <Icon />
                <h6
                  className={`${
                    item.key === "currency"
                      ? "text-primary-blue"
                      : "text-secondary-black"
                  }`}
                >
                  {item.label}
                </h6>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Sidebar;
