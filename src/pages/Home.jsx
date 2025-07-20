import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import SwiperCore, { Navigation, Pagination } from 'swiper';
import useAxiosSecure from '../hooks/useAxiosSecure';

SwiperCore.use([Navigation, Pagination]);

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const categories = [
  { id: 1, name: 'Tablet', img: '/images/tablet.png', count: 120 },
  { id: 2, name: 'Syrup', img: '/images/syrup.png', count: 80 },
  { id: 3, name: 'Capsule', img: '/images/capsule.png', count: 95 },
  { id: 4, name: 'Injection', img: '/images/injection.png', count: 50 },
  { id: 5, name: 'Ointment', img: '/images/ointment.png', count: 30 },
  { id: 6, name: 'Others', img: '/images/others.png', count: 40 },
];

const discountProducts = [
  { id: 1, name: 'Ibuprofen', price: 100, discount: 20, img: '/images/ibuprofen.jpg' },
  { id: 2, name: 'Antacid', price: 50, discount: 10, img: '/images/antacid.jpg' },
  { id: 3, name: 'Pain Relief Gel', price: 150, discount: 15, img: '/images/painrelief.jpg' },
  { id: 4, name: 'Nasal Spray', price: 80, discount: 5, img: '/images/nasalspray.jpg' },
];

const HomePage = () => {
  const axiosSecure = useAxiosSecure();
  const [advertisedMedicines, setAdvertisedMedicines] = useState([]);

  useEffect(() => {
    fetchAdvertisedMedicines();
  }, []);

  const fetchAdvertisedMedicines = async () => {
    try {
      const res = await axiosSecure.get('/advertisements?status=approved');
      setAdvertisedMedicines(res.data);
    } catch (error) {
      console.error('Failed to fetch advertised medicines', error);
    }
  };

  return (
    <div className="w-full flex-grow">

      {/* 🔥 Slider: Approved Advertisements */}
      <section className="mt-6 max-w-6xl mx-auto px-4">
        <Swiper
          navigation
          pagination={{ clickable: true }}
          spaceBetween={30}
          slidesPerView={1}
          loop
          className="rounded-lg"
        >
          {advertisedMedicines.length > 0 ? (
            advertisedMedicines.map((medicine) => (
              <SwiperSlide key={medicine._id}>
                <img
                  src={medicine.image}
                  alt={medicine.itemName}
                  className="w-full h-64 object-cover rounded-lg"
                />
                <h3 className="text-center text-xl mt-2 font-semibold">{medicine.itemName}</h3>
                <p className="text-center text-gray-600">{medicine.description}</p>
              </SwiperSlide>
            ))
          ) : (
            <SwiperSlide>
              <p className="text-center py-20">No advertised medicines available.</p>
            </SwiperSlide>
          )}
        </Swiper>
      </section>

      {/* 🗂️ Categories */}
      <section className="mt-10 max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-semibold mb-4">Medicine Categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {categories.map(cat => (
            <Link to={`/category/${cat.id}`} key={cat.id} className="border rounded shadow hover:shadow-lg p-4 flex flex-col items-center">
              <img src={cat.img} alt={cat.name} className="w-20 h-20 mb-2 object-contain" />
              <h3 className="font-medium">{cat.name}</h3>
              <p className="text-sm text-gray-600">{cat.count} medicines</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 🔥 Discount Products */}
      <section className="mt-10 max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-semibold mb-4">Discounted Products</h2>
        <Swiper
          navigation
          spaceBetween={20}
          grabCursor
          className="pb-8"
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {discountProducts.map(product => (
            <SwiperSlide key={product.id} className="border rounded p-4 shadow hover:shadow-lg">
              <img src={product.img} alt={product.name} className="w-full h-40 object-cover rounded mb-2" />
              <h3 className="font-semibold">{product.name}</h3>
              <p>
                <span className="line-through text-red-500 mr-2">${product.price}</span>
                <span className="font-bold">${((product.price * (100 - product.discount)) / 100).toFixed(2)}</span>
                <span className="ml-2 text-green-600 font-semibold">{product.discount}% Off</span>
              </p>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* 👥 Testimonials */}
      <section className="mt-10 max-w-4xl mx-auto px-4 mb-10">
        <h2 className="text-2xl font-semibold mb-4 text-center">What Our Customers Say</h2>
        <div className="space-y-6">
          <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-700">
            "I love the easy shopping experience here. Medicines arrived on time and customer service was fantastic!"
            <footer className="mt-2 text-sm font-semibold">- John Doe</footer>
          </blockquote>
          <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-700">
            "Highly recommend this site for all healthcare needs. The discounts are great too."
            <footer className="mt-2 text-sm font-semibold">- Sarah Khan</footer>
          </blockquote>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
