/* ========================================
        recipe cookbook spread page
======================================== */

import { useNavigate} from 'react-router-dom';
import { recipes } from '../recipesData';
import '../App.css';

  function CookbookSpread() {
    const navigate = useNavigate();

    /*const [num, setNum] = useState([]);
    const last = useRef(null);
    useEffect(() => {
    last.current.scrollIntoView({ behavior: 'smooth' });
    }, [num]);
*/
    return (
       <main className="recipe-book-page">

          <div className="recipe-navigation-top">

            <button onClick={() => navigate("/")}>
              ← Back to Home
            </button>

            <button onClick={() => navigate("/cookbook")}>
              ← Back to Cover
            </button>

          </div>

          <div className="recipe-book-title">
            <h1>Anthony Bourdain's Recipe Book</h1>
            <h2>A collection of flavours from around the world.</h2>
            <h5></h5>
          </div>

          <div className="book-spread">

            <div className="book-page">

              <p className="book-page-label">ANTHONY BOURDAIN</p>

              <h3>Contents</h3>

              <p className="book-introduction">
                A journey through food, culture and the flavours
                of the places that make the world interesting.
              </p>

              <div className="contents-decoration">
                FOOD | TRAVEL | CULTURE
              </div>

              <span className="book-page-number">01</span>

            </div>












            <div className="recipe-page">

              <p className="recipe-page-label">RECIPES FROM AROUND THE WORLD</p>

              <div className="recipe-page-list">

                {recipes.map((recipe, index) => (
                  <button
                    className="recipe-card"
                    key={recipe.title}
                    onClick={() => navigate(`/recipes/${index}`)}
                  >
                    <img
                      src={recipe.image}
                      alt={recipe.title}
                    />

                    <div>
                      <small>{recipe.category}</small>
                      <h4>{recipe.title}</h4>
                      <p>{recipe.description}</p>

                      <div className="recipe-card-footer">
                        <span>View Recipe →</span>
                      </div>
                    </div>
                  </button>
                ))}

              </div>

              <span className="book-page-number">02</span>

            </div>

          </div>

        </main>
    )}

export default CookbookSpread;