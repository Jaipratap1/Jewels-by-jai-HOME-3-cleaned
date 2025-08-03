import React, { useState } from 'react';

function App() {
  const [bgImage, setBgImage] = useState('/emerald.webp');

  const handleHover = (image) => setBgImage(image);
  const resetBg = () => setBgImage('/emerald.webp');

  return (
    <main
      className="text-white font-serif"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
      }}
    >
      <div className="flex flex-col items-center justify-center h-full bg-black bg-opacity-60 text-center px-6">
        <header className="absolute top-0 w-full text-center py-6">
          <h1 className="text-5xl font-bold tracking-widest mb-2">JEWELS BY JAI</h1>
          <nav className="text-lg space-x-6">
            <a href="#" className="hover:text-gray-300">About Us</a>
            <a href="#" className="hover:text-gray-300">Contact Us</a>
          </nav>
        </header>
        <p className="text-xl mb-6 mt-32">Timeless Luxury in Ruby, Emerald & Sapphire</p>
        <div className="space-x-6 text-lg font-medium">
          <button
            className="hover-btn hover-ruby px-4 py-2"
            onMouseEnter={() => handleHover('/ruby.jpeg')}
            onMouseLeave={resetBg}
          >
            Explore Ruby
          </button>
          <button
            className="hover-btn hover-emerald px-4 py-2"
            onMouseEnter={() => handleHover('/emerald.webp')}
            onMouseLeave={resetBg}
          >
            Explore Emerald
          </button>
          <button
            className="hover-btn hover-sapphire px-4 py-2"
            onMouseEnter={() => handleHover('/sapphire.jpeg')}
            onMouseLeave={resetBg}
          >
            Explore Sapphire
          </button>
        </div>
      </div>
    </main>
  );
}

export default App;
