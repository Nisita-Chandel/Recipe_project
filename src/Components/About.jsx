import React from "react";

// About page for a recipe site styled with Tailwind CSS.
// - Save images in your project (e.g., src/assets/) and replace the placeholder paths below.
// - Or import images at the top and use them in the style/backgroundImage or <img> tags.
// - Drop this file into your React app (e.g., src/components/RecipeAbout.jsx) and import it in App.jsx.

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top nav (simple) */}
      

      {/* Hero */}
      <section
        className="relative bg-cover bg-center" 
        style={{ backgroundImage: "url('https://culinarydelightsandbeyond.com/wp-content/uploads/2023/03/dosa-5oF7d_hPJG4-scaled.jpg')" }}
      >
        <div className="bg-black/55">
          <div className="max-w-6xl mx-auto px-6 py-28 text-center">
            <h2 className="text-5xl md:text-6xl font-serif text-white leading-tight mb-15">About RecipeHub</h2>
            <p className="mt-4 text-lg text-gray-200 max-w-2xl mx-auto">We share tested, simple recipes to help you cook delicious food every day. From quick breakfasts to decadent desserts — discover recipes, tips and the stories behind our dishes.</p>
          </div>
        </div>
      </section>

      {/* Mission + Vision */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h3 className="text-3xl font-semibold text-gray-800">Our Mission</h3>
          <p className="mt-4 text-gray-600 leading-relaxed">To make home cooking approachable and joyful. We create clear recipes, useful how-tos and inspiration so cooks of all skill levels can cook confidently.</p>

          <h3 className="mt-8 text-3xl font-semibold text-gray-800">Our Vision</h3>
          <p className="mt-4 text-gray-600 leading-relaxed">A world where people connect over simple, delicious food — and where every home cook has the confidence to try new flavors.</p>
        </div>

        <div className="rounded-xl overflow-hidden shadow-lg">
          <img src="https://static.vecteezy.com/system/resources/previews/015/933/115/non_2x/chole-bhature-is-a-north-indian-food-dish-a-combination-of-chana-masala-and-bhatura-or-puri-free-photo.jpg" alt="Our team cooking" className="w-full h-80 object-cover" />
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-t border-b py-12">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-amber-500">12k+</div>
            <div className="mt-2 text-sm text-gray-500">Recipes</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-amber-500">400k+</div>
            <div className="mt-2 text-sm text-gray-500">Monthly Readers</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-amber-500">35</div>
            <div className="mt-2 text-sm text-gray-500">Cooking Awards</div>
          </div>
        </div>
      </section>

      {/* Team grid */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-semibold text-gray-800 text-center">Meet the Team</h3>
        <p className="text-center text-gray-500 mt-3">A few people who make the magic in our kitchen and site.</p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
            { name: 'Aisha Khan', role: 'Head Chef', photo: 'https://chicagoent.com/wp-content/uploads/Aisha-Khan-791x1024.jpg' },
            { name: 'Rohit Patel', role: 'Recipe Developer', photo: 'https://i.pinimg.com/originals/d2/35/47/d2354797cfb995122e8bf0248cb1fd76.png' },
            { name: 'Maya Singh', role: 'Content & Styling', photo: 'https://reviewit.pk/wp-content/uploads/2020/08/Here-Is-Why-Aisha-Khan-Hides-Her-Babys-Face-57.jpg' }
          ].map((member) => (
            <div key={member.name} className="bg-white rounded-xl shadow p-5 flex flex-col items-center text-center">
              <img src={member.photo} alt={member.name} className="w-28 h-28 rounded-full object-cover" />
              <h4 className="mt-4 font-semibold text-gray-800">{member.name}</h4>
              <p className="text-sm text-gray-500 mt-1">{member.role}</p>
              <p className="mt-4 text-gray-600 text-sm">Loves seasonal produce and experimenting with simple flavour combos to make weeknight cooking exciting.</p>
              <div className="mt-4 flex gap-3">
                <a href="#" className="text-gray-400 hover:text-amber-500">Instagram</a>
                <a href="#" className="text-gray-400 hover:text-amber-500">Twitter</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-amber-50 py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-2xl font-semibold">Want recipes in your inbox?</h4>
            <p className="text-gray-600 mt-2">Join our weekly newsletter for the best recipes and tips.</p>
          </div>
          <form className="flex w-full md:w-auto gap-3">
            <input aria-label="Email" type="email" placeholder="Your email" className="px-4 py-2 rounded-md border border-gray-300 w-full md:w-72" />
            <button className="px-4 py-2 rounded-md bg-amber-500 text-black font-semibold">Subscribe</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t py-6 mt-10">
        <div className="max-w-6xl mx-auto px-6 text-sm text-gray-600 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>© RecipeHub • 2025</div>
          <div>Made with ❤️ • Recipes & styling</div>
        </div>
      </footer>
    </div>
  );
}
