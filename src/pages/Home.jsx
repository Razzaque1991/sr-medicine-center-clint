// frontend/src/pages/HomePage.jsx
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Swiper, SwiperSlide } from 'swiper/react';
import SwiperCore, { Navigation, Pagination } from 'swiper';
import useAxiosSecure from '../hooks/useAxiosSecure';

SwiperCore.use([Navigation, Pagination]);
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const HomePage = () => {
  const axiosSecure = useAxiosSecure();
  
useEffect(() => {
  // Code to run after component mounts or updates
  console.log("Component mounted or updated");
const fetchCategories = async () => {
      try {
        const response = await fetch("https://sr-medicine-server-side.vercel.app/api/medicines");
        console.log("Raw response:", response);

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        console.log("Fetched categories:", data);

      } catch (error) {
        console.log(error);
      }
    }
    fetchCategories()
   
}, []);
    // Fetch categories from API
    
  const { data: advertised = [], isLoading: loadingAdvertised } = useQuery({
    queryKey: ['advertisedMedicines'],
    queryFn: async () => {
      const res = await axiosSecure.get('/advertisements/approved');
      return Array.isArray(res.data) ? res.data : [];
    },
  });

  const { data: medicinesResponse = {}, isLoading: loadingMedicines } = useQuery({
    queryKey: ['allMedicines'],
    queryFn: async () => {
      const res = await axiosSecure.get('/medicines');
      return res.data;
    },
  });

  const medicines = Array.isArray(medicinesResponse)
    ? medicinesResponse
    : medicinesResponse.data || [];

  if (loadingAdvertised || loadingMedicines)
    return <div className="text-center py-20 text-gray-600 font-semibold text-lg">Loading...</div>;

  // Category images
  const categoryImageMap = {
    tablet: "https://i.ibb.co/Lh59Sd5g/istockphoto-1778918997-612x612.jpg",
    syrup: "https://i.ibb.co/Ykb6p0h/syrup.png",
    capsule: "https://i.ibb.co/z8x7Csw/capsule.png",
    lapachhe: "https://i.ibb.co/SJzHDZG/lapachhe.png",
    ointment: "https://i.ibb.co/ZTr5htV/ointment.png",
    injection: "https://i.ibb.co/2jYStZt/injection.png",
    drops: "https://i.ibb.co/Ykb6p0h/drops.png",
    default: "https://i.ibb.co/qB8mZ7D/default.png",
  };

  // Count categories
  const categoryCounts = medicines.reduce((acc, med) => {
    const cat = med.category?.toLowerCase() || 'uncategorized';
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});

  const categories = Object.entries(categoryCounts).map(([key, count]) => ({
    _id: key,
    count,
  }));

  const discountMedicines = medicines.filter(med => med.discount > 0);

  return (
    <div className="w-full flex-grow">
      <section className="mt-6 max-w-6xl mx-auto px-4">
        <Swiper navigation pagination={{ clickable: true }} spaceBetween={30} slidesPerView={1} loop className="rounded-lg">
          {advertised.length > 0 ? (
            advertised.map(med => (
              <SwiperSlide key={med._id}>
                <img src={med.image} alt={med.itemName} className="w-full h-64 object-cover rounded-lg" />
                <h3 className="text-center text-xl mt-2 font-semibold">{med.itemName}</h3>
                <p className="text-center text-gray-600">{med.description}</p>
              </SwiperSlide>
            ))
          ) : (
            <SwiperSlide><p className="text-center py-20">No advertised medicines available.</p></SwiperSlide>
          )}
        </Swiper>
      </section>

      <section className="mt-10 max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-semibold mb-4">Medicine Categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {categories.length > 0 ? (
            categories.map(cat => (
              <Link
                to={`/category/${cat._id}`}
                key={cat._id}
                className="border rounded shadow hover:shadow-lg p-4 flex flex-col items-center"
              >
                <img
                  src={categoryImageMap[cat._id] || categoryImageMap.default}
                  alt={cat._id}
                  className="w-20 h-20 mb-2 object-contain"
                  onError={e => (e.currentTarget.src = categoryImageMap.default)}
                />
                <h3 className="font-medium capitalize">{cat._id}</h3>
                <p className="text-sm text-gray-600">{cat.count} medicines</p>
              </Link>
            ))
          ) : (
            <p className="text-center text-gray-500 col-span-full">No categories found.</p>
          )}
        </div>
      </section>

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
          {discountMedicines.length > 0 ? (
            discountMedicines.map(product => {
              const price = typeof product.price === 'object' && product.price?.$numberDouble
                ? Number(product.price.$numberDouble)
                : product.price;

              const discount = typeof product.discount === 'object' && product.discount?.$numberDouble
                ? Number(product.discount.$numberDouble)
                : product.discount;

              const discountedPrice = ((price * (100 - discount)) / 100).toFixed(2);

              return (
                <SwiperSlide key={product._id} className="border rounded p-4 shadow hover:shadow-lg">
                  <img src={product.image} alt={product.itemName} className="w-full h-40 object-cover rounded mb-2" />
                  <h3 className="font-semibold">{product.itemName}</h3>
                  <p>
                    <span className="line-through text-red-500 mr-2">${price}</span>
                    <span className="font-bold">${discountedPrice}</span>
                    <span className="ml-2 text-green-600 font-semibold">{discount}% Off</span>
                  </p>
                </SwiperSlide>
              );
            })
          ) : (
            <p className="text-center text-gray-500 col-span-full">No discounted products found.</p>
          )}
        </Swiper>
      </section>
    </div>
  );
};

export default HomePage;
