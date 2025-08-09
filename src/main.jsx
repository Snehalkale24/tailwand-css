import { createRoot } from 'react-dom/client';
import './index.css';

const rootElement = createRoot(document.getElementById("root"));

rootElement.render(
 

    <div className="bg-gray-100 min-h-screen flex flex-col items-center p-6">

      <header className="bg-blue-600 text-white py-6 px-10 rounded-lg shadow-lg w-full text-center">
        <h1 className="text-4xl font-bold">My Profile</h1>
        <p className="text-lg mt-2">Welcome to my personal page</p>
      </header>

      <section className="mt-10 bg-white p-6 rounded-xl shadow-xl w-full max-w-lg text-center">
        <img
          src="https://wallpapercave.com/wp/wp4892382.jpg"
          alt="Profile"
          className="rounded-full h-40 w-40 mx-auto border-4 border-blue-500"
        />
        <h2 className="text-2xl font-bold mt-4">Snehal Kale</h2>
        <p className="text-gray-700 mt-2">
          A passionate web developer who loves working with React and TailwindCSS.
        </p>
      </section>

    
      <section className="mt-8 bg-blue-50 p-6 rounded-xl shadow-lg w-full max-w-lg">
        <h3 className="text-xl font-semibold text-blue-700">About Me</h3>
        <p className="text-gray-600 mt-3">
          I enjoy creating beautiful, responsive, and user-friendly websites.
          TailwindCSS helps me style faster and keep designs consistent.
        </p>
      </section>

    
      <footer className="mt-10 text-gray-500">
        © 2025 Snehal Kale. All Rights Reserved.
      </footer>
    </div>
  );






