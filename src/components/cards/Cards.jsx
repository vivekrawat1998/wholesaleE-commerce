import React from "react";
import { CgShoppingBag } from "react-icons/cg";
import { useNavigate } from "react-router-dom";

const Cards = ({ data = [] }) => {
  const navigate = useNavigate();

  return (
    <div className="grid md:grid-cols-4 grid-cols-1 place-items-center gap-2 px-2">
      {data.map((product) => (
        <div
          key={product._id}
          onClick={() => navigate(`/kurti/${product._id}`)}
          className="w-full max-w-[500px] font-Plusjakarta uppercase  
                     h-full rounded overflow-hidden transition hover:scale-105 cursor-pointer"
        >
          {/* Product Image */}
          <div className="w-full flex relative items-center justify-center">
            <img
              src={product.images?.[0]?.url}
              alt={product.name}
              className="w-full h-auto object-cover"
            />

            <div className="absolute bottom-5 z-20 right-5 bg-white p-2 rounded-full text-red-900">
              <CgShoppingBag className="text-2xl" />
            </div>
          </div>
          {/* Product Details */}
          <div className=" py-3">
            <h3 className="font-semibold text-[#550000] text-lg mb-1 tracking-widest">
              {product.name}
            </h3>
            <p className="text-gray-800 tracking-wide text-base font-bold mb-1">
              ₹{product.price}
            </p>
            {/* <button
              disabled={product.stock === 0}
              className={`w-full border border-red-900 mt-2 text-red-900 font-semibold rounded-md px-6 py-2 transition ${product.stock === 0
                ? "opacity-60 cursor-not-allowed"
                : "hover:bg-violet-600"
                }`}
            >
              {product.stock === 0 ? "Sold Out" : "Add +"}
            </button> */}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cards;
