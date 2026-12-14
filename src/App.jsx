import { Routes, Route, NavLink } from "react-router-dom";

import Splash from "./pages/splash";
import Chatbot from "./pages/chatbot";
import RecipeCoverPage from "./pages/recipecoverpage";
import CookbookSpread from "./pages/cookbookspread";
import Recipes from "./pages/recipes";

const navLinkStyles = ({ isActive }) => ({
  color: isActive ? '#007bff' : '#333',
  textDecoration: isActive ? 'none' : 'underline',
  fontWeight: isActive ? 'bold' : 'normal',
  padding: '5px 10px'
});

function App() {
  return (
    <>
      <nav style={{ marginBottom: '20px' }}>
        <NavLink to="/" style={navLinkStyles}>Homepage</NavLink> |{" "}
        <NavLink to="/chatbot" style={navLinkStyles}>Chatbot</NavLink> |{" "}
        <NavLink to="/cookbook" style={navLinkStyles}>Cookbook</NavLink> |{" "}
        <NavLink to="/cookbookspread" style={navLinkStyles}>Cookbook Spread</NavLink> |{" "}
        <NavLink to="/recipes" style={navLinkStyles}>Recipes</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/chatbot" element={<Chatbot />} />
        <Route path="/cookbook" element={<RecipeCoverPage />} />
        <Route path="/cookbookspread" element={<CookbookSpread />} />
        <Route path="/recipes" element={<Recipes />} />
      </Routes>
    </>
  );
}

export default App;