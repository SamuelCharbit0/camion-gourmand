import { useState } from 'react';
import { formaterPrix } from '../utils/menu.js';

function CartePlat({ plat }) {
	const { nom, description, prix, vegetarien, epuise } = plat;

	const [quantite, setQuantite] = useState(0);

	function ajouter() {
		setQuantite(quantite + 1);
	}

	function retirer() {
		if (quantite > 0) {
			setQuantite(quantite - 1);
		}
	}

	return (
		<article className={epuise ? 'carte epuise' : 'carte'}>
			<div>
				{vegetarien && (
					<span className='badge-vegetarien'>Végétarien</span>
				)}

				{epuise && <span className='badge-epuise'>Épuisé</span>}
			</div>

			<h3>{nom}</h3>

			<p>{description}</p>

			<p>{formaterPrix(prix)}</p>

			<div className='quantite'>
				<button onClick={retirer} disabled={quantite === 0}>
					-
				</button>

				<span className='nombre'>{quantite}</span>

				<button onClick={ajouter} disabled={epuise}>
					+
				</button>
			</div>
		</article>
	);
}

export default CartePlat;