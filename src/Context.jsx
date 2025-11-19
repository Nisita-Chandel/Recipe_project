import { createContext, useContext, useState, useEffect } from "react";

const MyContext = createContext();

export function MyProvider({ children }) {

  // Load from localStorage once
  const [Recipe, setRecipe] = useState(() => {
    const saved = localStorage.getItem("recipes");
    return saved ? JSON.parse(saved) : [];
  });

  // Save to localStorage whenever updated
  useEffect(() => {
    localStorage.setItem("recipes", JSON.stringify(Recipe));
  }, [Recipe]);

  return (
    <MyContext.Provider value={{ Recipe, setRecipe }}>
      {children}
    </MyContext.Provider>
  );
}

export const useMyContext = () => useContext(MyContext);
