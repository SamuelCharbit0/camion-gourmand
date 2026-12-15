import { menu, NOM, SLOGAN } from './data/menu.js';
import { CATEGORIES } from './utils/menu.js';
import Entete from './components/Entete.jsx';
import SectionMenu from './components/SectionMenu.jsx';
import { useState } from 'react';

function App() {
	const [vegeSeulement, setVegeSeulement] = useState(false);
	const [masquerEpuises, setMasquerEpuises] = useState(false);

  const [vegeSeulement, setVegeSeulement] = useState(false);

  const platsVisibles = vegeSeulement
    ? menu.filter((p) => p.vegetarien)
    : menu;
  return (
    <main>
      <Entete nom={NOM} slogan={SLOGAN} />
        <div className="filtres">
        <button
          className={vegeSeulement ? "actif" : ""}
          onClick={() => setVegeSeulement(!vegeSeulement)}
        >
          {vegeSeulement ? "Végétarien uniquement" : "Voir tout le menu"}
        </button>
      </div>
       {CATEGORIES.map(({ id, titre }) => (
        <SectionMenu
          key={id}
          titre={titre}
          plats={platsVisibles.filter((p) => p.categorie === id)}
        />
      ))}
    </main>
  );
	const platsAffiches = menu.filter((plat) => {
		return (
			(!vegeSeulement || plat.vegetarien) &&
			(!masquerEpuises || !plat.epuise)
		);
	});

	return (
		<main>
			<Entete nom={NOM} slogan={SLOGAN} />

			<div className='filtres'>
				<button
					className={vegeSeulement ? 'actif' : ''}
					onClick={() => setVegeSeulement(!vegeSeulement)}
				>
					{vegeSeulement
						? 'Voir tout le menu'
						: 'Végétarien uniquement'}
				</button>

				<button
					className={masquerEpuises ? 'actif' : ''}
					onClick={() => setMasquerEpuises(!masquerEpuises)}
				>
					{masquerEpuises
						? 'Afficher les plats épuisés'
						: 'Masquer les plats épuisés'}
				</button>
			</div>

			{CATEGORIES.map(({ id, titre }) => (
				<SectionMenu
					key={id}
					titre={titre}
					plats={platsAffiches.filter((p) => p.categorie === id)}
				/>
			))}
		</main>
	);
}

export default App;