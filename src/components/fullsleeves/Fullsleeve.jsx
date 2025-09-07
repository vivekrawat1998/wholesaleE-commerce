import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllkurtisThunk } from "../../redux/kurti/KurtiSlice";
import Cards from "../cards/Cards";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { useNavigate } from "react-router-dom";

const Halfsleeves = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { kurtis = [], isLoading = false } = useSelector((state) => state.kurti);

    const [isSmallScreen, setIsSmallScreen] = useState(false);

    useEffect(() => {
        dispatch(getAllkurtisThunk());
    }, [dispatch]);

    useEffect(() => {
        const handleResize = () => {
            setIsSmallScreen(window.innerWidth < 640);
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const bestsellerFilter = kurtis.filter((kurti) => kurti.category?.name === "full sleeve");

    if (isLoading) return <p className="text-center mt-10">Loading kurtis...</p>;
    if (!bestsellerFilter.length)
        return <p className="text-center mt-10">No bestseller kurtis found.</p>;

    const displayedKurtis = bestsellerFilter.slice(0, 4);

    return (
        <div className="mt-20 container  mx-auto px-2">
            <h2 className="text-responsive font-PlusJakarta mb-5 uppercase font-semibold text-center text-xl sm:text-2xl md:text-3xl">
                Full sleeves
            </h2>

            {isSmallScreen ? (
                <div className="w-full h-[60vh]">
                    <Swiper className=" h-full" slidesPerView={1.5} pagination={{ clickable: true }}>
                        {displayedKurtis.map((item) => (
                            <SwiperSlide key={item._id}>
                                <Cards data={[item]} />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

            ) : (
                <Cards data={displayedKurtis} />
            )}
            {bestsellerFilter.length > 4 && (
                <div className="text-center ">
                    <button
                        type="button"
                        onClick={() => navigate("/bestsellers")}
                        className="text-white bg-[#550000] cursor-pointer font-PlusJakarta uppercase tracking-widest px-20 py-3 font-thin focus:outline-none focus:ring-2 focus:ring-[#550000] rounded"
                        aria-label="View all bestsellers"
                    >
                        View All
                    </button>
                </div>
            )}
        </div>
    );
};

export default Halfsleeves;
