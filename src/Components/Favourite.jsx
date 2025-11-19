// import React from "react";
// import { useMyContext } from "./Context";

// export default function FavouritePage() {
//   const { Recipe, setRecipe } = useMyContext();
//   const fallback = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='520' viewBox='0 0 800 520'%3E%3Crect width='100%25' height='100%25' fill='%23f8fafc'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial, Helvetica, sans-serif' font-size='20' fill='%23cbd5e1'%3ENo Image Available%3C/text%3E%3C/svg%3E";

//   const favs = (Recipe || []).filter(r => r.favourite);

//   // allow unfavouriting from this page
//   const toggleFavourite = (id) => {
//     setRecipe((prev = []) => prev.map(item => item.id === id ? { ...item, favourite: !item.favourite } : item));
//   };

//   // Default add navigation: change '/' to your create page route if needed.
//   const handleAddRecipe = () => {
//     // If you use react-router, replace with navigate('/create') using useNavigate.
//     window.location.href = "/";
//   };

//   return (
//     <div className="p-6 max-w-7xl mx-auto">
//       <div className="flex items-center justify-between mb-6">
//         <div>
//           <h2 className="text-2xl font-semibold">Favourite Recipes</h2>
//           <p className="text-sm text-gray-500 mt-1">All recipes you've marked as favourite appear here.</p>
//         </div>

//         <div className="flex items-center gap-3">
//           <button
//             onClick={handleAddRecipe}
//             className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold shadow-lg transform transition duration-300 ease-in-out hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-amber-300"
//             title="Add a new recipe"
//           >
//             {/* simple plus icon */}
//             <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
//               <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
//             </svg>
//             Add Recipe
//           </button>
//         </div>
//       </div>

//       {(!favs || favs.length === 0) ? (
//         <div className="p-8 bg-white rounded-lg shadow text-gray-600">
//           No favourites yet. Click <span className="font-semibold">Favourite</span> on any recipe to add it here.
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {favs.map(item => (
//             <article key={item.id} className="bg-white rounded-2xl shadow p-4 flex flex-col">
//               <div className="w-full rounded-lg overflow-hidden mb-3">
//                 <img
//                   src={item.imageURL || fallback}
//                   alt={item.title}
//                   onError={(e) => (e.currentTarget.src = fallback)}
//                   className="w-full h-64 object-cover rounded-md"
//                 />
//               </div>

//               <div className="flex-1">
//                 <h3 className="font-semibold text-lg text-gray-800">{item.title}</h3>
//                 <p className="text-xs text-gray-500 mt-1">By {item.chef || "Unknown"}</p>
//                 <p className="text-sm text-gray-600 mt-2 line-clamp-3">{item.recipeInstructions}</p>
//               </div>

//               <div className="mt-4 flex items-center justify-between">
//                 <button
//                   onClick={() => toggleFavourite(item.id)}
//                   className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-red-50 text-black-800 text-sm font-medium shadow-sm border border-red-100 transform transition duration-250 ease-in-out hover:scale-105 hover:bg-red-200 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-red-300"
//                   aria-pressed={!!item.favourite}
//                 >
//                   {/* heart icon */}
//                   <svg xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 ${item.favourite ? 'text-red-700' : 'text-yellow-600'}`} viewBox="0 0 24 24" fill={item.favourite ? "currentColor" : "none"} stroke="currentColor">
//                     <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
//                   </svg>

//                   <span className="transition-colors duration-200">
//                     {item.favourite ? "Unfavourite" : "Unfavourite"}
//                   </span>
//                 </button>

//                 {/* Optional: a subtle 'View' link */}
//                 <button
//                   onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} // placeholder behavior
//                   className="text-sm text-gray-600 underline underline-offset-2 transition-colors duration-200 hover:text-gray-800"
//                 >
//                   View
//                 </button>
//               </div>
//             </article>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }




import React from "react";
import { useMyContext } from "./Context";
import { useNavigate } from "react-router-dom";

export default function FavouritePage() {
  const { Recipe = [], setRecipe } = useMyContext();
  const fallback = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='520' viewBox='0 0 800 520'%3E%3Crect width='100%25' height='100%25' fill='%23f8fafc'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial, Helvetica, sans-serif' font-size='20' fill='%23cbd5e1'%3ENo Image Available%3C/text%3E%3C/svg%3E";

  const favs = (Recipe || []).filter(r => !!r.favourite);

  const toggleFavourite = (id) => {
    setRecipe((prev = []) =>
      prev.map(item =>
        // tolerate number/string id mismatch
        String(item.id) === String(id) ? { ...item, favourite: !item.favourite } : item
      )
    );
  };

  const navigate = useNavigate();
  const handleAddRecipe = () => navigate("/recipe"); // update route as needed

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold">Favourite Recipes</h2>
          <p className="text-sm text-gray-500 mt-1">All recipes you've marked as favourite appear here.</p>
        </div>

        <div className="p-6 max-w-7xl mx-auto">
      {/* ... */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleAddRecipe}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold shadow-lg transform transition duration-300 ease-in-out hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-amber-300"
          title="Add a new recipe"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
          </svg>
          Add Recipe
        </button>
      </div>
      {/* ... */}
    </div>
      </div>

      {(!favs || favs.length === 0) ? (
        <div className="p-8 bg-white rounded-lg shadow text-gray-600">
          No favourites yet. Click <span className="font-semibold">Favourite</span> on any recipe to add it here.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favs.map(item => {
            // accept multiple common field names
            const imgSrc = item.imgUrl || item.imageURL || item.image || item.imageUrl || item.url || fallback;
            const title = item.title || item.dishName || "Untitled";
            const chef = item.chefName || item.chef || "Unknown";
            const instructions = item.description || item.recipeInstructions || "";

            return (
              <article key={item.id} className="bg-white rounded-2xl shadow p-4 flex flex-col">
                <div className="w-full rounded-lg overflow-hidden mb-3">
                  <img
                    src={imgSrc}
                    alt={title}
                    onError={(e) => { e.currentTarget.src = fallback; }}
                    className="w-full h-64 object-cover rounded-md"
                  />
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-gray-800">{title}</h3>
                  <p className="text-xs text-gray-500 mt-1">By {chef}</p>
                  <p className="text-sm text-gray-600 mt-2 line-clamp-3">{instructions}</p>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <button
                    onClick={() => toggleFavourite(item.id)}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-red-50 text-black-800 text-sm font-medium shadow-sm border border-red-100 transform transition duration-250 ease-in-out hover:scale-105 hover:bg-red-200 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-red-300"
                    aria-pressed={!!item.favourite}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 ${item.favourite ? 'text-red-700' : 'text-gray-500'}`} viewBox="0 0 24 24" fill={item.favourite ? "currentColor" : "none"} stroke="currentColor">
                      <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                    <span>{item.favourite ? "Unfavourite" : "Favourite"}</span>
                  </button>

                  <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-sm text-gray-600 underline underline-offset-2 transition-colors duration-200 hover:text-gray-800">View</button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}


