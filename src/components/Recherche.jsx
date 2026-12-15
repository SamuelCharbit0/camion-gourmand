function Recherche({ valeur, onChangerValeur }) {
  return (
    <input className="recherche"
      type="search"
      placeholder="Rechercher un plat…"
      aria-label="Rechercher un plat"
      value={valeur}
      onChange={(e) => onChangerValeur(e.target.value)}
    />
  );
}

export default Recherche;