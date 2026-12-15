import { useState } from "react";
import { menu, NOM, SLOGAN } from "./data/menu.js";
import { CATEGORIES } from "./utils/menu.js";
import Entete from "./components/Entete.jsx";
import Recherche from "./components/Recherche.jsx";
import SectionMenu from "./components/SectionMenu.jsx";

function App() {
  const [vegeSeulement, setVegeSeulement] = useState(false);
  const [masquerEpuises, setMasquerEpuises] = useState(false);
  const [recherche, setRecherche] = useState("");

  const terme = recherche.trim().toLowerCase();

  const platsVisibles = menu.filter(
    (p) =>
      (!vegeSeulement || p.vegetarien) &&
      (!masquerEpuises || !p.epuise) &&
      (terme === "" ||
        p.nom.toLowerCase().includes(terme) ||
        p.description.toLowerCase().includes(terme))
  );

  return (
    <main>
      <Entete nom={NOM} slogan={SLOGAN} />

      <div className="filtres">
        <button
          className={vegeSeulement ? "actif" : ""}
          onClick={() => setVegeSeulement(!vegeSeulement)}
        >
          {vegeSeulement ? "Voir tout le menu" : "Végétarien uniquement"}
        </button>

        <button
          className={masquerEpuises ? "actif" : ""}
          onClick={() => setMasquerEpuises(!masquerEpuises)}
        >
          {masquerEpuises ? "Afficher les plats épuisés" : "Masquer les plats épuisés"}
        </button>
      </div>

      <Recherche valeur={recherche} onChangerValeur={setRecherche} />

      {platsVisibles.length === 0 && <p>Aucun plat ne correspond à votre recherche.</p>}

      {CATEGORIES.map(({ id, titre }) => {
        const platsCategorie = platsVisibles.filter((p) => p.categorie === id);
        if (platsCategorie.length === 0) return null;
        return <SectionMenu key={id} titre={titre} plats={platsCategorie} />;
      })}
    </main>
  );
import { menu, NOM, SLOGAN } from './data/menu.js';
import { CATEGORIES, formaterPrix } from './utils/menu.js';
import Entete from './components/Entete.jsx';
import SectionMenu from './components/SectionMenu.jsx';
import { useState } from 'react';

function App() {
	const [vegeSeulement, setVegeSeulement] = useState(false);
	const [masquerEpuises, setMasquerEpuises] = useState(false);

	const [quantites, setQuantites] = useState({});

	function changerQuantite(id, nouvelleQuantite) {
		setQuantites({
			...quantites,
			[id]: nouvelleQuantite,
		});
	}

	const platsAffiches = menu.filter((plat) => {
		return (
			(!vegeSeulement || plat.vegetarien) &&
			(!masquerEpuises || !plat.epuise)
		);
	});

	const commande = menu.filter((plat) => quantites[plat.id] > 0);

	const total = commande.reduce((somme, plat) => {
		return somme + plat.prix * quantites[plat.id];
	}, 0);

	function viderCommande() {
		setQuantites({});
	}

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
					quantites={quantites}
					onChangerQuantite={changerQuantite}
				/>
			))}

			<section className='commande'>
				<h2>Ma commande</h2>

				{commande.length === 0 ? (
					<p>Aucun plat sélectionné pour le moment.</p>
				) : (
					<>
						{commande.map((plat) => (
							<div className='ligne-commande' key={plat.id}>
								<span>
									{plat.nom} × {quantites[plat.id]}
								</span>

								<span>
									{formaterPrix(
										plat.prix * quantites[plat.id]
									)}
								</span>
							</div>
						))}

						<div className='total-commande'>
							<strong>Total : {formaterPrix(total)}</strong>
						</div>

						<button onClick={viderCommande}>
							Vider la commande
						</button>
					</>
				)}
			</section>
		</main>
	);
}

export default App;