import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { getSinglekurtiThunk } from "../redux/kurti/KurtiSlice";

const Detailpage = () => {
    const { id } = useParams();
    const dispatch = useDispatch();

    const { singlekurti, isLoading, isError, message } = useSelector(
        (state) => state.kurti
    );
    const [selectedImg, setSelectedImg] = useState(0);
    const [selectedSize, setSelectedSize] = useState(null);
    const [quantity, setQuantity] = useState(1);
    useEffect(() => {
        if (id) {
            dispatch(getSinglekurtiThunk(id));
        }
    }, [id, dispatch]);

    const product = singlekurti?.product || null;
    if (isLoading) return <div className="mt-20 text-center">Loading...</div>;
    if (isError) return <div className="mt-20 text-center text-red-500">{message}</div>;
    if (!product) return <div className="mt-20 text-center">No product found.</div>;
    
    const images = Array.isArray(product.images) ? product.images : [];
    const sizes = Array.isArray(product.sizes) ? product.sizes : [];
    return (
        <div className="max-w-7xl font-PlusJakarta uppercase  mx-auto px-6 py-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="flex gap-4">
                    <div className="flex flex-col gap-3">
                        {images.map((img, index) => (
                            <img
                                key={index}
                                src={img.url}
                                alt={product.name}
                                className={`w-20 h-28 object-cover rounded border cursor-pointer
                ${selectedImg === index ? "border-black" : "border-gray-300"}`}
                                onClick={() => setSelectedImg(index)}
                            />
                        ))}
                    </div>
                    {/* Main Image */}
                    <div className="flex-1">
                        <img
                            src={images[selectedImg]?.url}
                            alt={product.name}
                            className="w-full max-h-[600px] object-cover rounded-lg shadow"
                        />
                    </div>
                </div>
                {/* Right Side: Product Details */}
                <div>
                    <h1 className="text-2xl font-lg tracking-widest mb-2">
                        {product.name}
                    </h1>
                    <p className="text-lg text-gray-800 font-medium mb-4">
                        Rs. {product.price?.toLocaleString()}
                    </p>

                    {/* Size Chart link */}
                    <p className="text-sm text-blue-600 underline cursor-pointer mb-3">
                        Size Chart
                    </p>

                    {/* Sizes */}
                    <div className="mb-4">
                        <span className="block mb-2 font-medium">Size:</span>
                        <div className="flex gap-2 flex-wrap">
                            {sizes.length === 0 ? (
                                <span className="text-gray-400">No sizes</span>
                            ) : (
                                sizes.map((size, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedSize(size)}
                                        className={`px-4 py-2 border rounded-md text-sm
                      ${selectedSize === size ? "bg-black text-white" : "bg-white"}`}
                                    >
                                        {size}
                                    </button>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Quantity */}
                    <div className="flex items-center gap-4 mb-6">
                        <button
                            onClick={() => setQuantity(q => Math.max(1, q - 1))}
                            className="px-3 py-1 border rounded"
                        >
                            –
                        </button>
                        <span className="text-lg font-medium">{quantity}</span>
                        <button
                            onClick={() => setQuantity(q => q + 1)}
                            className="px-3 py-1 border rounded"
                        >
                            +
                        </button>
                    </div>

                    {/* Offers */}
                    <div className="bg-[#4a2c2a] text-white p-4 rounded mb-6">
                        <ul className="space-y-2 text-sm">
                            <li>
                                • SHOP FOR ₹2500 & MORE GET ₹250 OFF - <span className="font-bold">YAYY250</span>
                            </li>
                            <li>
                                • SHOP FOR ₹5000 & MORE GET ₹500 OFF - <span className="font-bold">YAYY500</span>
                            </li>
                        </ul>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col gap-3 mb-6">
                        <button className="w-full border py-3 rounded text-center font-medium hover:bg-gray-100">
                            ADD TO CART
                        </button>
                        <button className="w-full bg-[#4a2c2a] text-white py-3 rounded font-medium hover:bg-[#3b2321]">
                            BUY IT NOW
                        </button>
                    </div>

                    {/* Extra Info */}
                    <div className="mt-6 space-y-2 text-sm text-gray-700">
                        <p>
                            <span className="font-semibold">Composition:</span> 100% Pure cotton
                        </p>
                        <p>
                            <span className="font-semibold">Fit:</span> tight-fitting / sleeveless
                        </p>
                        <p>
                            <span className="font-semibold">Print:</span> Polka Dots
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Detailpage;
