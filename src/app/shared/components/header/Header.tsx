import Image from "next/image";
import React from "react";
import icons from "../icons";
import Profile from "@/assets/Profile.png";
const Header = async () => {
  await new Promise((r) => setTimeout(r, 1000));

  return (
    <div className="flex justify-between items-center pt-8">
      <h6 className=" font-semibold text-secondary-black">مهرناز عادلخانی</h6>
      <div className="flex gap-6 items-center ">
        <icons.Bell />
        <icons.Question />
        <icons.Search />
        <Image src={Profile} width={48} height={48} alt="profile" />
      </div>
    </div>
  );
};

export default Header;
