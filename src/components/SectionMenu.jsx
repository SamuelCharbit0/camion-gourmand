import CartePlat from './CartePlat.jsx';

function SectionMenu({ titre, plats, quantites, onChangerQuantite }) {
	return (
		<section>
			<h2>
				{titre} ({plats.length})
			</h2>

			<div className='grille'>
				{plats.map((p) => (
					<CartePlat
						key={p.id}
						plat={p}
						quantite={quantites[p.id] || 0}
						onChangerQuantite={(nouvelleQuantite) =>
							onChangerQuantite(p.id, nouvelleQuantite)
						}
					/>
				))}
			</div>
		</section>
	);
}

export default SectionMenu;