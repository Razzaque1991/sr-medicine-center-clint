# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


# 💊 SR Medicine Center (Client Side)

এই ওয়েবসাইটটি একটি মাল্টি-ভেন্ডর মেডিসিন বিক্রয় ই-কমার্স প্ল্যাটফর্মের ক্লায়েন্ট অংশ। এখানে গ্রাহক, বিক্রেতা এবং অ্যাডমিনদের জন্য আলাদা ড্যাশবোর্ড এবং ফিচার রয়েছে।

## 🛠️ ব্যবহৃত টেকনোলজি

- React.js
- Tailwind CSS + DaisyUI
- React Router
- Firebase Authentication
- React Hook Form
- React Toastify
- Axios + Secure Axios (JWT সহ)
- Swiper.js (Slider)
- Lottie + AOS Animation
- Context API (ভাষা স্যুইচার)

---

## 📂 প্রজেক্ট ফোল্ডার স্ট্রাকচার

```bash
/src
  ├── assets
  ├── components
  ├── context
  ├── hooks
  ├── layout
  ├── middleware
  ├── pages
  │   ├── Home
  │   ├── Auth (Login, Register)
  │   ├── Dashboard (User, Seller, Admin)
  ├── routes
  ├── App.jsx
  └── main.jsx
  
Stripe টেস্ট কার্ড নম্বর (Testing Purpose):
Card Number: 4242 4242 4242 4242

Expiry Date: যেকোনো ভবিষ্যতের তারিখ (যেমন 12/32)

CVC: যেকোনো ৩ বা ৪ সংখ্যার কোড (যেমন 123)

ZIP/Postal code: যেকোনো (যেমন 12345)