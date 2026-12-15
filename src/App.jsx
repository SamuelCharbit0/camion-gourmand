import { menu, NOM, SLOGAN } from "./data/menu.js";
import { CATEGORIES } from "./utils/menu.js";
import Entete from "./components/Entete.jsx";
import SectionMenu from "./components/SectionMenu.jsx";
import { useState } from "react";

function App() {

  const [vegeSeulement, setVegeSeulement] = useState(false);
  return (
    <main>
      <Entete nom={NOM} slogan={SLOGAN} />
        <div className="filtres">
        <button className={vegeSeulement ? "actif" : ""}
                onClick={() => setVegeSeulement(!vegeSeulement)}>
          {vegeSeulement ? "Voir tout le menu" : "Végétarien uniquement"}
        </button>
      </div>
      {CATEGORIES.map(({ id, titre }) => (
        <SectionMenu key={id} titre={titre} plats={menu.filter((p) => p.categorie === id)} />
      ))}
    </main>
  );
}

export default App;