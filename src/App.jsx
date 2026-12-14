import { Routes, Route, NavLink } from "react-router-dom";

import Splash from "./pages/splash";
import Chatbot from "./pages/chatbot";
import RecipeCoverPage from "./pages/recipecoverpage";
import CookbookSpread from "./pages/cookbookspread";
import Recipes from "./pages/recipes";


/* ========================================
   navigation link styling
======================================== */

// changes the appearance of links depending on which page is active
const navLinkStyles = ({ isActive }) => ({
  color: isActive ? '#007bff' : '#333',
  textDecoration: isActive ? 'none' : 'underline',
  fontWeight: isActive ? 'bold' : 'normal',
  padding: '5px 10px'
});


/* ========================================
   main app component
======================================== */

function App() {
  return (
    <>
      {/* ========================================
          navigation bar
      ======================================== */}

      <nav className="nav-bar">

        <NavLink to="/" className={({ isActive }) =>
          isActive ? "nav-link active" : "nav-link"
        }>
          Home
        </NavLink>

        <NavLink to="/chatbot" className={({ isActive }) =>
          isActive ? "nav-link active" : "nav-link"
        }>
          Chatbot
        </NavLink>

        <NavLink to="/cookbook" className={({ isActive }) =>
          isActive ? "nav-link active" : "nav-link"
        }>
          Cookbook
        </NavLink>

        <NavLink to="/cookbookspread" className={({ isActive }) =>
          isActive ? "nav-link active" : "nav-link"
        }>
          Recipes
        </NavLink>

      </nav>


      {/* ========================================
          application routes
      ======================================== */}

      <Routes>

        {/* homepage route */}
        <Route path="/" element={<Splash />} />

        {/* anthony bourdain chatbot route */}
        <Route path="/chatbot" element={<Chatbot />} />

        {/* cookbook cover route */}
        <Route path="/cookbook" element={<RecipeCoverPage />} />

        {/* cookbook spread and recipe selection route */}
        <Route path="/cookbookspread" element={<CookbookSpread />} />

        {/* individual recipe route using a dynamic url parameter */}
        <Route path="/recipes/:recipeId" element={<Recipes />} />

      </Routes>

    </>
  );
}

export default App;