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

      <nav style={{ marginBottom: '20px' }}>

        {/* link to the homepage */}
        <NavLink to="/" style={navLinkStyles}>
          Homepage
        </NavLink> |{" "}

        {/* link to the chatbot page */}
        <NavLink to="/chatbot" style={navLinkStyles}>
          Chatbot
        </NavLink> |{" "}

        {/* link to the cookbook cover */}
        <NavLink to="/cookbook" style={navLinkStyles}>
          Cookbook
        </NavLink> |{" "}

        {/* link to the cookbook contents and recipe selection */}
        <NavLink to="/cookbookspread" style={navLinkStyles}>
          Cookbook Spread
        </NavLink> |{" "}

        {/* opens the cookbook spread where users can select recipes */}
        <NavLink to="/cookbookspread" style={navLinkStyles}>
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