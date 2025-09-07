import React from "react";
import { CgShoppingBag } from "react-icons/cg";
import { FaUser } from "react-icons/fa";


const AccountIcons = () => (
  <div className="flex items-center  space-x-3">
    {/* User Icon */}
    <button className="text-gray-700 hover:text-black">
      <FaUser className="w-6 cursor-pointer h-6 font-bold" />
    </button>

    {/* Cart Icon */}
    <button className="text-gray-700 hover:text-black">
      <CgShoppingBag className="w-6 cursor-pointer h-6" />
    </button>
  </div>
);

export default AccountIcons;
