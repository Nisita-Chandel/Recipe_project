import React, { useEffect, useState } from "react";
import { useMyContext } from "./Context";
import { useNavigate, useParams } from "react-router-dom";

export default function UpdateRecipe() {
  const { Recipe = [], setRecipe } = useMyContext();
  const { id } = useParams();
  const navigate = useNavigate();

  const recipeId = id; // id is a string; your stored id may be number — coerce when matching

  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    dishName: "",
    imgUrl: "",
    ingredients: "",
    description: "",
    chefName: "",
  });

  useEffect(() => {
    // find recipe by id (handle number/string mismatch)
    const found = Recipe.find((r) => String(r.id) === String(recipeId));
    if (!found) {
      setNotFound(true);
      setLoading(false);
      return;
    }

    // populate form (ingredients join)
    setFormData({
      title: found.title || "",
      dishName: found.dishName || "",
      imgUrl: found.imgUrl || "",
      ingredients: (found.ingredients || []).join(", "),
      description: found.description || "",
      chefName: found.chefName || "",
    });

    setLoading(false);
  }, [Recipe, recipeId]);

  const handleChange = (e) =>
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSave = (e) => {
    e.preventDefault();

    // Reconstruct recipe object, preserving other fields (createdAt, favourite)
    const updatedRecipe = {
      ...Recipe.find((r) => String(r.id) === String(recipeId)),
      title: formData.title.trim(),
      dishName: formData.dishName.trim(),
      imgUrl: formData.imgUrl.trim(),
      ingredients: formData.ingredients
        .split(",")
        .map((i) => i.trim())
        .filter(Boolean),
      description: formData.description.trim(),
      chefName: formData.chefName.trim(),
      updatedAt: new Date().toISOString(),
    };

    const updatedList = Recipe.map((r) =>
      String(r.id) === String(recipeId) ? updatedRecipe : r
    );

    setRecipe(updatedList);

    // feedback + go back
    alert("Recipe updated successfully!");
    navigate(-1); // go back to previous page; change to navigate("/"), navigate("/recipes") etc if you prefer
  };

  const handleCancel = () => {
    navigate(-1);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="text-gray-600">Loading recipe...</div>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="max-w-xl w-full bg-white/80 p-8 rounded-2xl shadow-lg border border-gray-100 text-center">
          <h2 className="text-2xl font-semibold mb-3">Recipe not found</h2>
          <p className="text-sm text-gray-600 mb-6">
            We couldn't find a recipe with id <strong>{id}</strong>.
          </p>
          <div className="flex justify-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="px-4 py-2 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-100 hover:shadow-sm transition"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-indigo-50 to-purple-100 p-6">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white/85 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-white/40">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-extrabold text-gray-900">
              ✏️ Update Recipe
            </h1>

            <div className="flex gap-2">
              <button
                onClick={() => navigate(-1)}
                className="px-4 py-2 rounded-2xl bg-white border border-gray-200 hover:shadow-sm transition"
              >
                Cancel
              </button>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Title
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
                Leave blank to keep or use fallback image.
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

            <div className="flex gap-3 mt-4">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 rounded-2xl text-lg font-semibold shadow-lg transform transition-all duration-200 hover:scale-[1.02] hover:shadow-2xl active:scale-95"
              >
                Save Changes
              </button>

              <button
                type="button"
                onClick={handleCancel}
                className="px-5 py-3 rounded-2xl bg-white border border-gray-200 hover:shadow-sm transition-all duration-150"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
