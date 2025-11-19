import React from "react";

// Single-file React component for a dark, premium hero similar to the provided design.
// - Tailwind CSS is required in the project for classes to work.
// - The hero uses the image at '/mnt/data/h page.jpg' (uploaded to the canvas assets).
// - Drop this component into a React app (e.g., src/components/SteakHero.jsx) and import it in App.jsx.

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="w-full  relative overflow-hidden shadow-2xl">
        {/* Top navigation */}
        <div className="absolute top-6 left-0 right-0 z-20 px-8">
          <div className="flex items-center justify-between text-gray-200">
            <div className="flex items-center gap-4 ml-10">
              <div className="text-2xl font-serif text-amber-400">Steakhouse</div>
              <nav className="hidden lg:flex items-center gap-6 text-sm text-gray-300">
                <a href="#" className="border-b-2 border-transparent hover:border-amber-400 py-1">Home</a>
                <a href="#" className="hover:text-white">About Us</a>
                <a href="#" className="hover:text-white">Menu</a>
                <a href="#" className="hover:text-white">Events</a>
                <a href="#" className="hover:text-white">Contact</a>
                <a href="#" className="hover:text-white">Reservations</a>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <button className="hidden md:inline-block px-4 py-2 text-sm border border-gray-600 rounded-md text-gray-200 hover:bg-gray-800">EN</button>
              <button className="px-4 py-2 text-sm border border-amber-400 rounded-md text-amber-400 hover:bg-amber-700/10">Book A Table</button>
            </div>
          </div>
        </div>

        {/* Hero area */}
        <div className="relative bg-black ">
          {/* right-side image */}
          {/* <div
            className="absolute inset-y-0 right-0 w-1/2 bg-cover bg-center"
            style={{ backgroundImage: "url('https://static.vecteezy.com/system/resources/thumbnails/023/809/530/small_2x/a-flying-burger-with-all-the-layers-ai-generative-free-photo.jpg')" }}
            aria-hidden
          /> */}
        <div
  className="absolute inset-y-0 right-0 w-1/2 bg-cover bg-center rounded-xl shadow-2xl overflow-hidden"
  style={{
    backgroundImage:
      "url('https://static.vecteezy.com/system/resources/thumbnails/023/809/530/small_2x/a-flying-burger-with-all-the-layers-ai-generative-free-photo.jpg')"
  }}
  aria-hidden
/>





          {/* dark overlay to blend image edge with black background */}
          <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-transparent via-black/40 to-black" aria-hidden />

          {/* content */}
          <div className="relative z-10 px-8 py-28 md:py-40 lg:py-44 ml-8">
            <div className="max-w-2xl">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-white leading-tight drop-shadow-xl">A Premium<br />And Authentic<br />Steakhouse</h1>

              <p className="mt-6 text-gray-300 text-lg max-w-xl">Savour the finest cuts, carefully prepared over open flame, paired with curated sides and wines — an experience made for true food lovers.</p>

              <div className="mt-8 flex items-center gap-4">
                <button className="px-6 py-3 rounded-md bg-transparent border border-gray-400 text-gray-200 hover:bg-gray-800/60">Book A Table</button>
                <a href="#menu" className="px-6 py-3 rounded-md bg-amber-500 text-black font-medium hover:brightness-95">Explore Menu</a>
              </div>

              <div className="mt-10 text-sm text-gray-500">Open daily • 12:00 PM — 11:00 PM</div>
            </div>
          </div>

          {/* footer-like bottom bar that sits above the image */}
          <div className="absolute bottom-6 left-8 z-20 text-gray-400 text-sm ml-10">123 Flavor Street, Food City</div>
        </div>
      </div>
    </div>
  );
}
