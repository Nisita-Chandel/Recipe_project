 import { createContext,useContext,useState } from 'react'

const MyContext = createContext()

export const MyContextProvider = ({children}) => {
    const [Recipe,setRecipe] = useState([])

    
     
    return(
        <MyContext.Provider value={{Recipe,setRecipe}}>
            {children}
        </MyContext.Provider>
    )
}

export const useMyContext = () => useContext(MyContext)

