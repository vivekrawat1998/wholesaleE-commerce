import React, { useRef, useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Zoom, Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/zoom";
import "swiper/css/navigation";

const images = [
  { img: "/best-kurti-brands.jpg" },
  { img: "/Jaipur_Kurti.jpg" },
  { img: "/sharifa-brand-kurtis.jpeg" },
  { img: "/sharifa-brand-kurtis.jpeg" },
];

const repeatImages = (arr, times) => {
  let output = [];
  for (let i = 0; i < times; i++) {
    output = output.concat(arr);
  }
  return output;
};

const Herocarousal = () => {
  const shownImages = repeatImages(images, 3);

  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [navReady, setNavReady] = useState(false);

  // Wait until refs are set to re-render with navigation enabled
  useEffect(() => {
    setNavReady(true);
  }, []);

  return (
    <div className="relative w-full h-[90vh]">
      <Swiper
        modules={[Pagination, Zoom, Autoplay, Navigation]}
        spaceBetween={20}
        loop={true}
        // pagination={{ clickable: true }}
        zoom={true}
        speed={800}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        slidesPerView={1}
        centeredSlides={true}
        navigation={{
          prevEl: navReady ? prevRef.current : null,
          nextEl: navReady ? nextRef.current : null,
        }}
        onSwiper={(swiper) => {
          // When navigation is updated dynamically, update swiper navigation xxx
          if (navReady) {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
            swiper.navigation.destroy();
            swiper.navigation.init();
            swiper.navigation.update();
          }
        }}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 1 },
          1024: { slidesPerView: 1 },
        }}
        className="w-full h-full"
      >
        {shownImages.map((img, idx) => (
          <SwiperSlide key={idx} className="h-full w-full">
            <div className=" h-full w-full">
              <img
                src={img.img}
                alt={`poster-${idx}`}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom navigation buttons */}
      <button
        ref={prevRef}
        aria-label="Previous slide"
        className="absolute top-1/2 left-2 -translate-y-1/2 z-10 bg-primary bg-opacity-50 text-white rounded-full w-10 h-10 flex justify-center items-center cursor-pointer hover:bg-opacity-75 transition"
      >
        &#10094;
      </button>

      <button
        ref={nextRef}
        aria-label="Next slide"
        className="absolute top-1/2 right-2 -translate-y-1/2 z-10 bg-primary bg-opacity-50 text-white rounded-full w-10 h-10 flex justify-center items-center cursor-pointer hover:bg-opacity-75 transition"
      >
        &#10095;
      </button>
    </div>
  );
};

export default Herocarousal;
