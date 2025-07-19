import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import SwiperCore, { Autoplay } from "swiper";

SwiperCore.use([Autoplay]);

const AdvertiseBanner = () => {
  const [medicines, setMedicines] = useState([]);

  useEffect(() => {
    const fetchAdvertised = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/advertise`);
        const data = await res.json();
        setMedicines(data);
      } catch (error) {
        console.error("Failed to load advertised medicines", error);
      }
    };

    fetchAdvertised();
  }, []);

  if (!medicines.length) return null;

  return (
    <div className="my-8">
      <h2 className="text-2xl font-bold text-center mb-4">🔥 Advertised Medicines 🔥</h2>
      <Swiper
        spaceBetween={30}
        loop={true}
        autoplay={{ delay: 3000 }}
        className="max-w-4xl mx-auto rounded-xl"
      >
        {medicines.map((med) => (
          <SwiperSlide key={med._id}>
            <div className="flex flex-col items-center bg-white shadow-md rounded-xl p-6">
              <img src={med.image} alt={med.name} className="h-40 w-40 object-cover rounded mb-4" />
              <h3 className="text-xl font-semibold">{med.name}</h3>
              <p className="text-gray-600">${med.price?.toFixed(2)}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default AdvertiseBanner;
