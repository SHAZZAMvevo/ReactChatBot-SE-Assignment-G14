import { Routes, Route, Link, NavLink } from "react-router-dom";

import Splash from "./pages/splash";
import Chatbot from "./pages/chatbot";
import RecipeCoverPage from "./pages/recipecoverpage";
import CookbookSpread from "./pages/cookbookspread";
import Recipes from "./pages/recipes";

/* style for active links */
const navLinkStyles = ({isActive})  => ({
  colour: isActive? '#007bff' : '#333',
  textDecoration: isActive? 'none' : 'underline',
  fontWeight: isActive ? 'bold' : 'normal',
  padding: '5px 10px'
});


function App() {
  return (
  <>
    {/* navigation with nav link styling*/}
    <nav style={{marginBottom: '20px' }}>
      <NavLink to="/" style={navLinkStyles}> Homepage </NavLink> |{""}
      <NavLink to="/" style={navLinkStyles}> Chatbot </NavLink> |{""}
      <NavLink to="/" style={navLinkStyles}> Cookbook </NavLink> |{""}
      <NavLink to="/" style={navLinkStyles}> Recipes </NavLink> |{""}
    </nav>

    {/*routes*/}
    <Routes>
      <Route path="/" element={<Splash />} />
      <Route path="/chatbot" element={<Chatbot />} />
      <Route path="/recipe-cover" element={<RecipeCoverPage />} />
      <Route path="/cookbook" element={<CookbookSpread />} />
      <Route path="/recipes" element={<Recipes />} />
    </Routes>
  </>
  );
}

export default App;