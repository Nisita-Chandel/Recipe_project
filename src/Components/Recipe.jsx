import React, { useState } from "react";
import { useMyContext } from "./Context";
import { useNavigate } from "react-router-dom";

export default function Recipe() {
  const { Recipe = [], setRecipe } = useMyContext();
  const navigate = useNavigate();
   

  
  const [formData, setFormData] = useState({
    title: "",
    dishName: "",
    imgUrl: "",
    ingredients: "",
    description: "",
    chefName: "",
  });

  // simple fallback image
  const FALLBACK =
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=0f8f4b6c0e3f1c3c7a0a2b4d6f0d5e6a";

  const handleChange = (e) =>
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();

    const newRecipe = {
      id: Date.now(),
      favourite: false,
      title: formData.title.trim(),
      dishName: formData.dishName.trim(),
      imgUrl: formData.imgUrl.trim(),
      ingredients: formData.ingredients
        .split(",")
        .map((i) => i.trim())
        .filter(Boolean),
      description: formData.description.trim(),
      chefName: formData.chefName.trim(),
      createdAt: new Date().toISOString(),
    };

    setRecipe([...Recipe, newRecipe]);

    // subtle success UX
    try {
      // if browser supports toast or similar you can integrate; for now simple alert
      alert("Recipe Added Successfully!");
    } catch (err) {}

    setFormData({
      title: "",
      dishName: "",
      imgUrl: "",
      ingredients: "",
      description: "",
      chefName: "",
    });
  };

  // toggle favourite for a given id
  const toggleFavourite = (id) => {
    const updated = Recipe.map((r) =>
      r.id === id ? { ...r, favourite: !r.favourite } : r
    );
    setRecipe(updated);
  };

  const goToFavourites = () => navigate("/favourite");
  const goToUpdate = (id) => navigate(`/update/${id}`);

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-indigo-50 to-purple-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header / Top actions */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-4xl font-extrabold text-gray-900 drop-shadow-sm">
            🍽️ Create a Recipe
          </h1>

          <div className="flex items-center gap-3">
            <button
              onClick={goToFavourites}
              className="inline-flex items-center gap-2 bg-white/90 text-red-600 px-4 py-2 rounded-2xl border border-red-200 shadow-sm hover:shadow-md transition-all duration-200"
            >
              <span className="text-xl">❤️</span>
              <span className="font-semibold">Favourites</span>
            </button>
          </div>
        </div>

        {/* Form + Preview area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Card */}
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/40 transition-transform duration-300 hover:-translate-y-1">
            <form onSubmit={handleSubmit} className="space-y-5">

              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Dish Name
                </label>
                <input
                  name="dishName"
                  value={formData.dishName}
                  onChange={handleChange}
                  placeholder="e.g. French Toast"
                  className="w-full p-3 rounded-xl border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 transition-all duration-200"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Meal
                </label>
                <input
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Sunday Brunch Special"
                  className="w-full p-3 rounded-xl border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 transition-all duration-200"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Image URL
                </label>
                <input
                  name="imgUrl"
                  value={formData.imgUrl}
                  onChange={handleChange}
                  placeholder="Paste image URL (optional)"
                  className="w-full p-3 rounded-xl border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 transition-all duration-200"
                />
                <p className="text-xs text-gray-400 mt-1">
                  If blank, a tasty fallback image will be used.
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Ingredients (comma separated)
                </label>
                <input
                  name="ingredients"
                  value={formData.ingredients}
                  onChange={handleChange}
                  placeholder="Eggs, Milk, Sugar, Butter"
                  className="w-full p-3 rounded-xl border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 transition-all duration-200"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Describe your recipe, tips, serving suggestions..."
                  className="w-full p-3 rounded-xl border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 transition-all duration-200"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Chef Name
                </label>
                <input
                  name="chefName"
                  value={formData.chefName}
                  onChange={handleChange}
                  placeholder="Chef Alex"
                  className="w-full p-3 rounded-xl border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 transition-all duration-200"
                  required
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 rounded-2xl text-lg font-semibold shadow-lg transform transition-all duration-200 hover:scale-[1.03] hover:shadow-2xl active:scale-95"
                >
                   Create Recipe
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setFormData({
                      title: "Quick Berry Parfait",
                      dishName: "Berry Parfait",
                      imgUrl: "",
                      ingredients: "Yogurt,Berries,Granola,Honey",
                      description: "Layered parfait — quick, healthy, delicious.",
                      chefName: "Test Chef",
                    })
                  }
                  className="px-5 py-3 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all duration-150"
                >
                  ✨ Fill Example
                </button>
              </div>
            </form>
          </div>

          {/* Live Preview Card */}
          <div className="rounded-3xl p-6 bg-white/80 backdrop-blur-sm border border-white/40 shadow-lg transition-transform duration-300 hover:-translate-y-1">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">
              Live Preview
            </h2>

            <div className="flex flex-col gap-4">
              {/* show preview of current form (not saved) */}
              <div className="flex gap-4 items-start">
                <img
                  src={formData.imgUrl || FALLBACK}
                  alt="preview"
                  className="w-28 h-20 object-cover rounded-lg shadow-sm border"
                />
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="text-lg font-bold">
                      {formData.dishName || "Dish name"}
                    </h3>
                    <span className="text-sm text-gray-500">
                      {formData.chefName || "Chef name"}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-2 line-clamp-3">
                    {formData.description || "Short description preview..."}
                  </p>
                  <div className="mt-3 text-xs text-gray-500">
                    Ingredients:{" "}
                    {(formData.ingredients || "—")
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean)
                      .slice(0, 5)
                      .join(", ")}
                  </div>
                </div>
              </div>

              <p className="text-sm text-gray-500">
                Recipes you create will appear below — you can favourite or update
                them there.
              </p>
            </div>
          </div>
        </div>

        {/* Created recipes list */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-4 text-gray-900">
            Created Recipes
          </h2>

          {Recipe.length === 0 ? (
            <div className="p-8 rounded-xl bg-white/70 border border-dashed border-gray-200 text-center text-gray-600">
              No recipes yet — create one above!
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Recipe.map((r) => (
                <article
                  key={r.id}
                  className="relative rounded-2xl bg-white/90 border border-gray-100 shadow-md overflow-hidden transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="h-44 w-full overflow-hidden">
                    <img
                      src={r.imgUrl || FALLBACK}
                      alt={r.dishName}
                      className="w-full h-full object-cover transform transition-transform duration-400 hover:scale-105"
                    />
                  </div>

                  <div className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {r.dishName}
                        </h3>
                        <div className="text-sm text-gray-500">
                          {r.chefName} ·{" "}
                          <span className="text-xs text-gray-400">
                            {new Date(r.createdAt).toLocaleString()}
                          </span>
                        </div>
                      </div>

                      {/* heart */}
                      <button
                        onClick={() => toggleFavourite(r.id)}
                        aria-label={
                          r.favourite ? "Remove from favourites" : "Add to favourites"
                        }
                        className={`ml-auto p-2 rounded-xl text-xl transition-all duration-200 transform hover:scale-110 ${
                          r.favourite
                            ? "shadow-md"
                            : "text-red-500 bg-white/70 border border-red-100"
                        }`}
                        title={r.favourite ? "Favorited" : "Add to favourites"}
                      >
                        {r.favourite ? "❤️" : "🤍"}
                      </button>
                    </div>

                    <p className="mt-3 text-sm text-gray-700 line-clamp-3">
                      {r.description}
                    </p>

                    <div className="mt-3 text-sm text-gray-600">
                      <strong className="text-gray-800">Ingredients:</strong>{" "}
                      {r.ingredients?.slice(0, 6).join(", ")}
                    </div>

                    <div className="mt-4 flex gap-3">
                      <button
                        onClick={() => goToUpdate(r.id)}
                        className="flex-1 text-sm py-2 px-3 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-100 hover:bg-indigo-100 hover:shadow-sm transition-all duration-150"
                      >
                        Update
                      </button>

                      <button
                        onClick={() =>
                          setRecipe(Recipe.filter((item) => item.id !== r.id))
                        }
                        className="text-sm py-2 px-3 rounded-xl bg-white border border-gray-200 hover:shadow-sm transition-all duration-150"
                      >
                        🗑 Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
